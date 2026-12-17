"use client";

import { useState, type FormEvent } from "react";
import type { ContactContent } from "@/lib/content/contact";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactForm({ content }: { content: ContactContent["form"] }) {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const next: Errors = {};
    if (!name) next.name = content.errors.name;
    if (!email) next.email = content.errors.email;
    else if (!emailPattern.test(email)) next.email = content.errors.invalidEmail;
    if (!message) next.message = content.errors.message;

    setErrors(next);
    if (Object.keys(next).length === 0) setSent(true);
  }

  if (sent) {
    return (
      <div className="flex h-full flex-col justify-center border border-line bg-surface p-8 md:p-12">
        <span className="h-px w-12 bg-brass" aria-hidden="true" />
        <h2 className="mt-6 font-display text-[clamp(1.5rem,2.4vw,2rem)] leading-[1.3]">
          {content.successTitle}
        </h2>
        <p className="mt-4 max-w-[46ch] text-[15px] leading-[1.8] text-muted">
          {content.successText}
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="link-underline mt-8 w-fit text-[11.5px] font-semibold uppercase tracking-[0.12em] text-ink"
        >
          {content.sendAnother}
        </button>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="border border-line bg-surface p-6 md:p-10"
    >
      <h2 className="font-display text-[clamp(1.5rem,2.4vw,2rem)] leading-[1.3]">
        {content.title}
      </h2>
      <p className="mt-3 max-w-[48ch] text-[14.5px] leading-[1.75] text-muted">
        {content.lead}
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="field-label">
            {content.fields.name}
            <span className="ml-1 text-brass-deep" aria-hidden="true">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder={content.placeholders.name}
            className="field-input mt-2"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
          />
          {errors.name && (
            <p id="contact-name-error" className="field-error">{errors.name}</p>
          )}
        </div>

        <div>
          <label htmlFor="contact-email" className="field-label">
            {content.fields.email}
            <span className="ml-1 text-brass-deep" aria-hidden="true">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder={content.placeholders.email}
            className="field-input mt-2"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
          />
          {errors.email && (
            <p id="contact-email-error" className="field-error">{errors.email}</p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="contact-company" className="field-label">
            {content.fields.company}
            <span className="ml-2 text-[10px] font-normal normal-case tracking-[0.04em] text-muted">
              {content.optional}
            </span>
          </label>
          <input
            id="contact-company"
            name="company"
            type="text"
            autoComplete="organization"
            placeholder={content.placeholders.company}
            className="field-input mt-2"
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="contact-message" className="field-label">
            {content.fields.message}
            <span className="ml-1 text-brass-deep" aria-hidden="true">*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            placeholder={content.placeholders.message}
            className="field-input mt-2 resize-y"
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "contact-message-error" : undefined}
          />
          {errors.message && (
            <p id="contact-message-error" className="field-error">{errors.message}</p>
          )}
        </div>
      </div>

      <button type="submit" className="btn btn-primary mt-8">
        {content.submit}
      </button>

      <p className="mt-5 text-[11.5px] leading-[1.7] text-muted">{content.note}</p>
    </form>
  );
}
