"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { AlertCircle, Check, ChevronDown, Loader2, Send } from "lucide-react";
import { ContactCountrySelect } from "@/components/contact-country-select";
import {
  CONTACT_FIELD_NAMES,
  CONTACT_SUBJECTS,
  collectContactFieldErrors,
  contactFormSchema,
  type ContactApiResponse,
  type ContactFieldErrors,
  type ContactFieldName,
} from "@/lib/contact-form";
import { DEFAULT_COUNTRY_CODE, getCountry } from "@/lib/countries";

type ContactFormProps = {
  contactEmail: string;
  contactPhone: string;
  phoneHref: string;
};

type SubmitError = {
  title: string;
  message: string;
  showContactDetails: boolean;
};

const FIELD_IDS: Record<ContactFieldName, string> = {
  fullName: "contact-full-name",
  email: "contact-email",
  country: "contact-country-trigger",
  phone: "contact-phone",
  subject: "contact-subject",
  message: "contact-message",
};

export function ContactForm({ contactEmail, contactPhone, phoneHref }: ContactFormProps) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [countryCode, setCountryCode] = useState(DEFAULT_COUNTRY_CODE);
  const [phoneDigits, setPhoneDigits] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<ContactFieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [submitError, setSubmitError] = useState<SubmitError | null>(null);

  const formOpenedAt = useRef<number | null>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  const selectedCountry = getCountry(countryCode);
  const maxNationalDigits = Math.max(4, 15 - selectedCountry.dialCode.length);
  const phoneHintId = "contact-phone-hint";
  const messageErrorId = "contact-message-error";

  useEffect(() => {
    formOpenedAt.current = Date.now();
  }, []);

  useEffect(() => {
    if (isSent) {
      successRef.current?.focus();
    }
  }, [isSent]);

  function clearFieldError(field: ContactFieldName) {
    setErrors((previous) => (previous[field] ? { ...previous, [field]: undefined } : previous));
  }

  function focusFirstInvalidField(fieldErrors: ContactFieldErrors) {
    const firstField = CONTACT_FIELD_NAMES.find((field) => fieldErrors[field]);

    if (firstField) {
      requestAnimationFrame(() => {
        document.getElementById(FIELD_IDS[firstField])?.focus();
      });
    }
  }

  function handleCountryChange(nextCountryCode: string) {
    setCountryCode(nextCountryCode);
    setPhoneDigits((digits) =>
      digits.slice(0, Math.max(4, 15 - getCountry(nextCountryCode).dialCode.length)),
    );
    clearFieldError("country");
    clearFieldError("phone");
  }

  function resetForm() {
    setFullName("");
    setEmail("");
    setCountryCode(DEFAULT_COUNTRY_CODE);
    setPhoneDigits("");
    setSubject("");
    setMessage("");
    setErrors({});
    setSubmitError(null);
    setIsSent(false);
    formOpenedAt.current = Date.now();
    requestAnimationFrame(() => nameInputRef.current?.focus());
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isSubmitting) {
      return;
    }

    setSubmitError(null);

    const formData = new FormData(event.currentTarget);
    const phone = phoneDigits ? `+${selectedCountry.dialCode}${phoneDigits}` : "";
    const payload = {
      fullName,
      email,
      country: countryCode,
      phone,
      subject,
      message,
      startedAt: formOpenedAt.current ?? Date.now(),
      website: String(formData.get("website") ?? ""),
    };

    const parsed = contactFormSchema.safeParse(payload);

    if (!parsed.success) {
      const nextErrors = collectContactFieldErrors(parsed.error.issues);
      setErrors(nextErrors);
      focusFirstInvalidField(nextErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      let body: ContactApiResponse | null = null;

      try {
        body = (await response.json()) as ContactApiResponse;
      } catch {
        body = null;
      }

      if (response.ok && body?.ok) {
        setIsSent(true);
        return;
      }

      const fieldErrors = body && !body.ok ? body.fieldErrors : undefined;
      const hasFieldErrors = Boolean(fieldErrors && Object.keys(fieldErrors).length > 0);

      if (fieldErrors && hasFieldErrors) {
        setErrors(fieldErrors);
        focusFirstInvalidField(fieldErrors);
      }

      const code = body && !body.ok ? body.code : null;

      if (code === "VALIDATION_ERROR" && hasFieldErrors) {
        return;
      }

      if (code === "DELIVERY_NOT_CONFIGURED") {
        setSubmitError({
          title: "Online messages are not connected yet",
          message:
            "Your message was not sent. Please email or call the Association using the details below, and we will be glad to help.",
          showContactDetails: true,
        });
      } else if (code === "RATE_LIMITED") {
        setSubmitError({
          title: "Too many message attempts",
          message:
            body && !body.ok
              ? body.message
              : "Please wait a few minutes before trying again, or contact the Association directly.",
          showContactDetails: true,
        });
      } else if (code === "DELIVERY_FAILED") {
        setSubmitError({
          title: "Your message could not be sent",
          message:
            "Nothing was sent. Please try again in a moment, or email or call the Association directly.",
          showContactDetails: true,
        });
      } else if (code === "FORM_REJECTED" || code === "SPAM_REJECTED") {
        setSubmitError({
          title: "Please refresh and try again",
          message:
            body && !body.ok
              ? body.message
              : "Your message was not sent. Please refresh the page and try again.",
          showContactDetails: false,
        });
      } else if (body && !body.ok) {
        setSubmitError({
          title: "Your message could not be sent",
          message: body.message,
          showContactDetails: true,
        });
      } else {
        setSubmitError({
          title: "Your message could not be sent",
          message:
            "Nothing was sent. Please check your connection and try again, or contact the Association directly.",
          showContactDetails: true,
        });
      }
    } catch {
      setSubmitError({
        title: "Your message could not be sent",
        message:
          "We could not reach the server, so nothing was sent. Please check your connection and try again, or contact the Association directly.",
        showContactDetails: true,
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  if (isSent) {
    return (
      <div className="contact-form-success" role="status" ref={successRef} tabIndex={-1}>
        <span className="contact-success-icon" aria-hidden="true">
          <Check size={26} strokeWidth={2.2} />
        </span>
        <h3 className="font-serif">Thank you for getting in touch.</h3>
        <p>
          Your message has been sent. We will review it and respond as soon as we can.
        </p>
        <button type="button" className="contact-success-reset" onClick={resetForm}>
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      className="contact-form"
      aria-labelledby="contact-form-title"
      onSubmit={handleSubmit}
      noValidate
    >
      <div className="contact-honeypot" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="contact-form-grid">
        <div className="contact-field">
          <label htmlFor={FIELD_IDS.fullName} className="contact-label">
            Full Name<span className="contact-required" aria-hidden="true"> *</span>
          </label>
          <input
            ref={nameInputRef}
            id={FIELD_IDS.fullName}
            name="fullName"
            type="text"
            className="contact-input"
            placeholder="Your full name"
            autoComplete="name"
            maxLength={100}
            required
            value={fullName}
            aria-invalid={errors.fullName ? true : undefined}
            aria-describedby={errors.fullName ? "contact-full-name-error" : undefined}
            onChange={(event) => {
              setFullName(event.target.value);
              clearFieldError("fullName");
            }}
          />
          {errors.fullName ? (
            <p id="contact-full-name-error" className="contact-field-error">
              {errors.fullName}
            </p>
          ) : null}
        </div>

        <div className="contact-field">
          <label htmlFor={FIELD_IDS.email} className="contact-label">
            Email Address<span className="contact-required" aria-hidden="true"> *</span>
          </label>
          <input
            id={FIELD_IDS.email}
            name="email"
            type="email"
            className="contact-input"
            placeholder="you@example.com"
            autoComplete="email"
            inputMode="email"
            maxLength={254}
            required
            value={email}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            onChange={(event) => {
              setEmail(event.target.value);
              clearFieldError("email");
            }}
          />
          {errors.email ? (
            <p id="contact-email-error" className="contact-field-error">
              {errors.email}
            </p>
          ) : null}
        </div>

        <ContactCountrySelect
          id={FIELD_IDS.country}
          value={countryCode}
          onChange={handleCountryChange}
          error={errors.country}
        />

        <div className="contact-field">
          <label htmlFor={FIELD_IDS.phone} className="contact-label">
            Phone Number <span className="contact-optional">Optional</span>
          </label>
          <div className={`contact-phone-shell${errors.phone ? " is-invalid" : ""}`}>
            <span className="contact-phone-prefix">+{selectedCountry.dialCode}</span>
            <input
              id={FIELD_IDS.phone}
              name="phone"
              type="tel"
              inputMode="tel"
              className="contact-phone-input"
              placeholder="Phone number"
              autoComplete="tel-national"
              maxLength={maxNationalDigits}
              value={phoneDigits}
              aria-invalid={errors.phone ? true : undefined}
              aria-describedby={
                errors.phone ? `${phoneHintId} contact-phone-error` : phoneHintId
              }
              onChange={(event) => {
                setPhoneDigits(
                  event.target.value.replace(/\D/g, "").slice(0, maxNationalDigits),
                );
                clearFieldError("phone");
              }}
            />
          </div>
          <p id={phoneHintId} className="contact-field-hint">
            Calling code +{selectedCountry.dialCode} is included automatically.
          </p>
          {errors.phone ? (
            <p id="contact-phone-error" className="contact-field-error">
              {errors.phone}
            </p>
          ) : null}
        </div>

        <div className="contact-field contact-field-full">
          <label htmlFor={FIELD_IDS.subject} className="contact-label">
            Subject<span className="contact-required" aria-hidden="true"> *</span>
          </label>
          <div className="contact-select-wrap">
            <select
              id={FIELD_IDS.subject}
              name="subject"
              className={`contact-select${subject ? "" : " is-placeholder"}`}
              required
              value={subject}
              aria-invalid={errors.subject ? true : undefined}
              aria-describedby={errors.subject ? "contact-subject-error" : undefined}
              onChange={(event) => {
                setSubject(event.target.value);
                clearFieldError("subject");
              }}
            >
              <option value="" disabled>
                Select a subject
              </option>
              {CONTACT_SUBJECTS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <ChevronDown className="contact-select-chevron" size={18} aria-hidden="true" />
          </div>
          {errors.subject ? (
            <p id="contact-subject-error" className="contact-field-error">
              {errors.subject}
            </p>
          ) : null}
        </div>

        <div className="contact-field contact-field-full">
          <label htmlFor={FIELD_IDS.message} className="contact-label">
            Message<span className="contact-required" aria-hidden="true"> *</span>
          </label>
          <textarea
            id={FIELD_IDS.message}
            name="message"
            className="contact-textarea"
            placeholder="Tell us how we can help..."
            rows={5}
            maxLength={5000}
            required
            value={message}
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={errors.message ? messageErrorId : undefined}
            onChange={(event) => {
              setMessage(event.target.value);
              clearFieldError("message");
            }}
          />
          <div className="contact-message-meta">
            {errors.message ? (
              <p id={messageErrorId} className="contact-field-error">
                {errors.message}
              </p>
            ) : (
              <span aria-hidden="true" />
            )}
            <span className="contact-character-count" aria-hidden="true">
              {message.length} / 5,000
            </span>
          </div>
        </div>
      </div>

      {submitError ? (
        <div className="contact-form-error" role="alert">
          <AlertCircle size={20} aria-hidden="true" />
          <div>
            <p className="contact-form-error-title">{submitError.title}</p>
            <p className="contact-form-error-text">{submitError.message}</p>
            {submitError.showContactDetails ? (
              <p className="contact-form-error-links">
                <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
                <span aria-hidden="true">/</span>
                <a href={`tel:${phoneHref}`}>{contactPhone}</a>
              </p>
            ) : null}
          </div>
        </div>
      ) : null}

      <div className="contact-form-actions">
        <button
          type="submit"
          className="contact-submit"
          disabled={isSubmitting}
          aria-busy={isSubmitting}
        >
          {isSubmitting ? (
            <Loader2 className="contact-spinner" size={19} aria-hidden="true" />
          ) : null}
          <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
          {isSubmitting ? null : <Send size={17} aria-hidden="true" />}
        </button>
      </div>
    </form>
  );
}
