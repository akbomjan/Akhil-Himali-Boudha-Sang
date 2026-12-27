import { z } from "zod";
import { isKnownCountryCode } from "@/lib/countries";

export const CONTACT_SUBJECTS = [
  { value: "general-enquiry", label: "General Enquiry" },
  { value: "partnership-collaboration", label: "Partnership & Collaboration" },
  { value: "education-buddha-academy", label: "Education & Buddha Academy" },
  { value: "buddhist-heritage", label: "Buddhist Heritage" },
  { value: "healthcare-humanitarian-support", label: "Healthcare & Humanitarian Support" },
  { value: "other", label: "Other" },
] as const;

export type ContactSubject = (typeof CONTACT_SUBJECTS)[number]["value"];

export const CONTACT_FIELD_NAMES = [
  "fullName",
  "email",
  "country",
  "phone",
  "subject",
  "message",
] as const;

export type ContactFieldName = (typeof CONTACT_FIELD_NAMES)[number];
export type ContactFieldErrors = Partial<Record<ContactFieldName, string>>;

const subjectValues = CONTACT_SUBJECTS.map((subject) => subject.value) as [
  ContactSubject,
  ...ContactSubject[],
];

export const contactFormSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(100, "Name must be 100 characters or fewer.")
    .refine(
      (value) => !/[\u0000-\u001F\u007F<>]/.test(value),
      "Please enter a valid name.",
    ),
  email: z
    .string()
    .trim()
    .max(254, "Email address is too long.")
    .pipe(z.email("Please enter a valid email address.")),
  country: z
    .string()
    .trim()
    .toLowerCase()
    .refine((code) => isKnownCountryCode(code), "Please select a country."),
  phone: z
    .string()
    .trim()
    .refine(
      (value) => value === "" || /^\+[1-9]\d{6,14}$/.test(value),
      "Enter a valid phone number with country code.",
    ),
  subject: z.enum(subjectValues, { error: "Please choose a subject." }),
  message: z
    .string()
    .trim()
    .min(10, "Please write a message of at least 10 characters.")
    .max(5000, "Message must be 5,000 characters or fewer."),
  startedAt: z.number().int().positive(),
  website: z.string().max(200).optional().default(""),
});

export type ContactFormPayload = z.infer<typeof contactFormSchema>;

export type ContactDeliveryMethod = "email" | "handoff";

export type ContactApiResponse =
  | { ok: true; delivery: ContactDeliveryMethod; message: string }
  | {
      ok: false;
      code: string;
      message: string;
      fieldErrors?: ContactFieldErrors;
    };

export function getContactSubjectLabel(subject: ContactSubject) {
  return CONTACT_SUBJECTS.find((option) => option.value === subject)?.label ?? subject;
}

export function buildContactEmail(data: ContactFormPayload) {
  const subjectLabel = getContactSubjectLabel(data.subject);
  const subject = `Website enquiry: ${subjectLabel}`;
  const text = [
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
  ].join("\n");

  return { subject, subjectLabel, text };
}

export function buildContactMailtoHref(recipient: string, subject: string, body: string) {
  return `mailto:${encodeURIComponent(recipient)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function collectContactFieldErrors(
  issues: ReadonlyArray<{ path: ReadonlyArray<PropertyKey>; message: string }>,
): ContactFieldErrors {
  const errors: ContactFieldErrors = {};

  for (const issue of issues) {
    const field = issue.path[0];

    if (
      typeof field === "string" &&
      (CONTACT_FIELD_NAMES as readonly string[]).includes(field) &&
      !errors[field as ContactFieldName]
    ) {
      errors[field as ContactFieldName] = issue.message;
    }
  }

  return errors;
}
