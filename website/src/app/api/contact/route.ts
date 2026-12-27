import { NextResponse } from "next/server";
import {
  CONTACT_SUBJECTS,
  collectContactFieldErrors,
  contactFormSchema,
  type ContactApiResponse,
  type ContactFieldErrors,
  type ContactFormPayload,
} from "@/lib/contact-form";

const MAX_BODY_BYTES = 20_000;
const MIN_FILL_TIME_MS = 1_000;
const MAX_FORM_AGE_MS = 24 * 60 * 60 * 1_000;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1_000;
const RATE_LIMIT_MAX = 5;
const DEFAULT_RECIPIENT = "contact@himalayanbuddhist.org";

type DeliveryConfig = {
  apiKey: string;
  from: string;
  to: string;
};

const submissionWindows = new Map<string, { count: number; resetAt: number }>();

function failure(
  code: string,
  message: string,
  status: number,
  extra?: { fieldErrors?: ContactFieldErrors; headers?: HeadersInit },
) {
  return NextResponse.json<ContactApiResponse>(
    { ok: false, code, message, ...(extra?.fieldErrors ? { fieldErrors: extra.fieldErrors } : {}) },
    { status, headers: extra?.headers },
  );
}

function getDeliveryConfig(): DeliveryConfig | null {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.CONTACT_FROM_EMAIL?.trim();
  const to = process.env.CONTACT_TO_EMAIL?.trim() || DEFAULT_RECIPIENT;

  if (!apiKey || !from) {
    return null;
  }

  return { apiKey, from, to };
}

function getClientKey(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  return forwardedFor?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
}

function consumeSubmissionQuota(key: string) {
  const now = Date.now();
  const current = submissionWindows.get(key);

  if (!current || current.resetAt <= now) {
    submissionWindows.set(key, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });

    if (submissionWindows.size > 5000) {
      for (const [entryKey, entry] of submissionWindows) {
        if (entry.resetAt <= now) {
          submissionWindows.delete(entryKey);
        }
      }
    }

    return { allowed: true, retryAfterSeconds: 0 };
  }

  if (current.count >= RATE_LIMIT_MAX) {
    return {
      allowed: false,
      retryAfterSeconds: Math.max(1, Math.ceil((current.resetAt - now) / 1000)),
    };
  }

  current.count += 1;
  return { allowed: true, retryAfterSeconds: 0 };
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}

function buildEmail(data: ContactFormPayload) {
  const subjectLabel =
    CONTACT_SUBJECTS.find((subject) => subject.value === data.subject)?.label ?? data.subject;
  const lines = [
    "New message from the website contact form.",
    "",
    `Name: ${data.fullName}`,
    `Email: ${data.email}`,
    `Country: ${data.country.toUpperCase()}`,
    `Phone: ${data.phone || "Not provided"}`,
    `Subject: ${subjectLabel}`,
    "",
    "Message:",
    data.message,
  ];

  const html = `
    <div style="font-family:Arial,Helvetica,sans-serif;line-height:1.6;color:#29252D">
      <h2 style="margin:0 0 16px;color:#76283D">New website enquiry</h2>
      <p style="margin:0 0 12px"><strong>Name:</strong> ${escapeHtml(data.fullName)}</p>
      <p style="margin:0 0 12px"><strong>Email:</strong> ${escapeHtml(data.email)}</p>
      <p style="margin:0 0 12px"><strong>Country:</strong> ${escapeHtml(data.country.toUpperCase())}</p>
      <p style="margin:0 0 12px"><strong>Phone:</strong> ${escapeHtml(data.phone || "Not provided")}</p>
      <p style="margin:0 0 12px"><strong>Subject:</strong> ${escapeHtml(subjectLabel)}</p>
      <hr style="margin:20px 0;border:0;border-top:1px solid #E4E0D8" />
      <p style="margin:0 0 8px;white-space:pre-wrap">${escapeHtml(data.message)}</p>
    </div>
  `;

  return {
    subject: `Website enquiry: ${subjectLabel}`,
    text: lines.join("\n"),
    html,
  };
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") ?? 0);

  if (contentLength > MAX_BODY_BYTES) {
    return failure("INVALID_REQUEST", "The message is too large to send.", 413);
  }

  let rawBody: unknown;

  try {
    rawBody = await request.json();
  } catch {
    return failure("INVALID_REQUEST", "The request could not be read. Please refresh and try again.", 400);
  }

  const parsed = contactFormSchema.safeParse(rawBody);

  if (!parsed.success) {
    const fieldErrors = collectContactFieldErrors(parsed.error.issues);
    const hasFieldErrors = Object.keys(fieldErrors).length > 0;

    return failure(
      "VALIDATION_ERROR",
      hasFieldErrors ? "Please check the highlighted fields." : "Please refresh the page and try again.",
      400,
      hasFieldErrors ? { fieldErrors } : undefined,
    );
  }

  const data = parsed.data;

  if (data.website) {
    return failure("SPAM_REJECTED", "Your message could not be submitted.", 400);
  }

  const elapsed = Date.now() - data.startedAt;

  if (elapsed < MIN_FILL_TIME_MS || elapsed > MAX_FORM_AGE_MS) {
    return failure("FORM_REJECTED", "Please refresh the page before sending your message.", 400);
  }

  const delivery = getDeliveryConfig();

  if (!delivery) {
    return failure(
      "DELIVERY_NOT_CONFIGURED",
      "Online messaging is not connected yet. Please contact the Association by email or phone.",
      503,
    );
  }

  const quota = consumeSubmissionQuota(getClientKey(request));

  if (!quota.allowed) {
    return failure(
      "RATE_LIMITED",
      "Too many messages have been submitted from this connection. Please wait a few minutes and try again.",
      429,
      { headers: { "Retry-After": String(quota.retryAfterSeconds) } },
    );
  }

  const email = buildEmail(data);

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${delivery.apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: delivery.from,
        to: [delivery.to],
        reply_to: data.email,
        subject: email.subject,
        text: email.text,
        html: email.html,
      }),
      signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) {
      console.error("[contact] Email provider rejected the message with status", response.status);
      return failure(
        "DELIVERY_FAILED",
        "We could not send your message right now. Nothing was sent. Please try again or contact us by email.",
        502,
      );
    }
  } catch (error) {
    console.error("[contact] Email provider request failed", error instanceof Error ? error.name : "unknown");
    return failure(
      "DELIVERY_FAILED",
      "We could not send your message right now. Nothing was sent. Please try again or contact us by email.",
      502,
    );
  }

  return NextResponse.json<ContactApiResponse>({
    ok: true,
    message: "Your message has been sent. We will get back to you as soon as possible.",
  });
}
