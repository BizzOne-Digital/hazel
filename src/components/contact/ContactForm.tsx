"use client";

import { useMemo, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import {
  contactPurposeMap,
  contactReasons,
  organization,
  pendingLinks,
} from "@/data/config";
import { ButtonLink } from "@/components/ui/ButtonLink";

type FormState = {
  fullName: string;
  phone: string;
  email: string;
  reason: string;
  message: string;
  eligibilityAck: boolean;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

function resolveInitialReason(purpose: string | null): string {
  if (!purpose) return contactPurposeMap.general.value;
  const key = purpose.toLowerCase();
  if (key in contactPurposeMap) {
    return contactPurposeMap[key].value;
  }
  return contactPurposeMap.general.value;
}

/**
 * Contact form with modular submission.
 * DEVELOPER NOTE: Set pendingLinks.formEndpoint in src/data/config.ts
 * to a verified endpoint (e.g. Formspree). Until then, submission falls
 * back to a mailto: draft so information is never silently discarded.
 */
export function ContactForm() {
  const searchParams = useSearchParams();
  const purpose = searchParams.get("purpose");

  const [form, setForm] = useState<FormState>({
    fullName: "",
    phone: "",
    email: "",
    reason: resolveInitialReason(purpose),
    message: "",
    eligibilityAck: false,
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "mailto" | "error">(
    "idle"
  );
  const [statusMessage, setStatusMessage] = useState("");

  const reasonLabel = useMemo(() => {
    return (
      contactReasons.find((r) => r.value === form.reason)?.label ??
      form.reason
    );
  }, [form.reason]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.fullName.trim()) next.fullName = "Please enter your full name.";
    if (!form.phone.trim()) next.phone = "Please enter a phone number.";
    if (!form.email.trim()) {
      next.email = "Please enter an email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = "Please enter a valid email address.";
    }
    if (!form.reason) next.reason = "Please select a reason for contact.";
    if (!form.message.trim()) next.message = "Please enter a message.";
    if (!form.eligibilityAck) {
      next.eligibilityAck =
        "Please confirm you understand eligibility and availability.";
    }
    return next;
  };

  const buildMailtoBody = () => {
    return [
      `Name: ${form.fullName}`,
      `Phone: ${form.phone}`,
      `Email: ${form.email}`,
      `Reason: ${reasonLabel}`,
      "",
      form.message,
      "",
      "---",
      "Eligibility acknowledgment: confirmed",
    ].join("\n");
  };

  const submitViaMailto = () => {
    const subject = encodeURIComponent(
      `Operation Air Ministry — ${reasonLabel}`
    );
    const body = encodeURIComponent(buildMailtoBody());
    const mailto = `mailto:${organization.email}?subject=${subject}&body=${body}`;
    const anchor = document.createElement("a");
    anchor.href = mailto;
    anchor.rel = "noopener noreferrer";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    setStatus("mailto");
    setStatusMessage(
      "No online form service is connected yet. Your email app should open with a draft so your message is not lost. You can also call or email directly."
    );
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      setStatus("error");
      setStatusMessage("Please correct the highlighted fields and try again.");
      return;
    }

    setStatus("submitting");
    setStatusMessage("");

    const endpoint = pendingLinks.formEndpoint;

    if (!endpoint) {
      // DEVELOPER NOTE: Connect pendingLinks.formEndpoint before enabling remote POST.
      submitViaMailto();
      return;
    }

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          fullName: form.fullName,
          phone: form.phone,
          email: form.email,
          reason: form.reason,
          reasonLabel,
          message: form.message,
          eligibilityAck: form.eligibilityAck,
        }),
      });

      if (!res.ok) throw new Error("Form endpoint returned an error");

      setStatus("idle");
      setStatusMessage(
        "Your message was sent. The ministry will follow up when possible."
      );
      setForm({
        fullName: "",
        phone: "",
        email: "",
        reason: resolveInitialReason(purpose),
        message: "",
        eligibilityAck: false,
      });
    } catch {
      // Never silently discard — fall back to mailto
      submitViaMailto();
      setStatus("error");
      setStatusMessage(
        "The online form could not be reached. A draft email is being prepared so your message is not lost. You may also call or email directly."
      );
    }
  };

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div>
      <form onSubmit={onSubmit} noValidate aria-describedby="form-status">
        <div className="form-field">
          <label htmlFor="fullName">Full Name</label>
          <input
            id="fullName"
            name="fullName"
            autoComplete="name"
            value={form.fullName}
            onChange={(e) => update("fullName", e.target.value)}
            aria-invalid={!!errors.fullName}
            aria-describedby={errors.fullName ? "err-fullName" : undefined}
          />
          {errors.fullName && (
            <p id="err-fullName" className="form-error" role="alert">
              {errors.fullName}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="phone">Phone Number</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "err-phone" : undefined}
          />
          {errors.phone && (
            <p id="err-phone" className="form-error" role="alert">
              {errors.phone}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "err-email" : undefined}
          />
          {errors.email && (
            <p id="err-email" className="form-error" role="alert">
              {errors.email}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="reason">Reason for Contact</label>
          <select
            id="reason"
            name="reason"
            value={form.reason}
            onChange={(e) => update("reason", e.target.value)}
            aria-invalid={!!errors.reason}
          >
            {contactReasons.map((r) => (
              <option key={r.value} value={r.value}>
                {r.label}
              </option>
            ))}
          </select>
          {errors.reason && (
            <p className="form-error" role="alert">
              {errors.reason}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            value={form.message}
            onChange={(e) => update("message", e.target.value)}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "err-message" : undefined}
          />
          {errors.message && (
            <p id="err-message" className="form-error" role="alert">
              {errors.message}
            </p>
          )}
        </div>

        <div className="form-checkbox">
          <input
            id="eligibilityAck"
            name="eligibilityAck"
            type="checkbox"
            checked={form.eligibilityAck}
            onChange={(e) => update("eligibilityAck", e.target.checked)}
            aria-invalid={!!errors.eligibilityAck}
          />
          <label htmlFor="eligibilityAck">
            I understand that assistance is subject to eligibility and
            availability.
          </label>
        </div>
        {errors.eligibilityAck && (
          <p className="form-error" role="alert">
            {errors.eligibilityAck}
          </p>
        )}

        <button
          type="submit"
          className="btn btn-primary"
          disabled={status === "submitting"}
          style={{ minWidth: "min(12rem, 100%)", width: "min(100%, 20rem)" }}
        >
          {status === "submitting" ? "Preparing…" : "Send Message"}
        </button>
      </form>

      <div
        id="form-status"
        role="status"
        aria-live="polite"
        style={{ marginTop: "1.25rem" }}
      >
        {statusMessage && (
          <p
            style={{
              color: status === "error" ? "#8b2e1f" : "var(--warm-brown)",
              maxWidth: "40rem",
            }}
          >
            {statusMessage}
          </p>
        )}
      </div>

      {!pendingLinks.formEndpoint && (
        <p
          style={{
            marginTop: "1.5rem",
            fontSize: "0.95rem",
            color: "var(--warm-brown)",
            maxWidth: "40rem",
          }}
        >
          Prefer not to use the form?{" "}
          <a href={organization.phoneUrl} style={{ textDecoration: "underline" }}>
            Call {organization.phone}
          </a>{" "}
          or{" "}
          <a href={organization.emailUrl} style={{ textDecoration: "underline" }}>
            email {organization.email}
          </a>
          .
        </p>
      )}

      {/*
        DEVELOPER NOTE:
        Connect a real form backend by setting pendingLinks.formEndpoint
        in src/data/config.ts. Until configured, submissions open a mailto draft.
      */}
    </div>
  );
}

export function DirectContact() {
  return (
    <div>
      <p style={{ margin: "0 0 0.5rem", fontWeight: 600 }}>Phone</p>
      <a
        href={organization.phoneUrl}
        style={{
          display: "inline-block",
          fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
          fontWeight: 700,
          color: "var(--terracotta)",
          textDecoration: "underline",
          textUnderlineOffset: 4,
          marginBottom: "1.5rem",
          minHeight: 48,
        }}
      >
        {organization.phone}
      </a>

      <p style={{ margin: "0 0 0.5rem", fontWeight: 600 }}>Email</p>
      <a
        href={organization.emailUrl}
        style={{
          display: "inline-block",
          fontSize: "1.15rem",
          textDecoration: "underline",
          textUnderlineOffset: 3,
          marginBottom: "1.75rem",
          minHeight: 48,
        }}
      >
        {organization.email}
      </a>

      <div className="cta-row">
        <ButtonLink href={organization.phoneUrl} variant="primary" external>
          Call Now
        </ButtonLink>
        <ButtonLink href={organization.emailUrl} variant="secondary" external>
          Send an Email
        </ButtonLink>
      </div>
    </div>
  );
}
