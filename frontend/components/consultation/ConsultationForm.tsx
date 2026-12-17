"use client";

import { useState, type FormEvent } from "react";
import type { ConsultationContent } from "@/lib/content/consultation";
import { formatDate } from "@/lib/format";
import type { Locale } from "@/lib/i18n";

type Field = "fullName" | "email" | "phone" | "service" | "date" | "time";
type Errors = Partial<Record<Field, string>>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const phonePattern = /^[+()\d\s.-]{6,}$/;

export function ConsultationForm({
  content,
  locale,
  services,
  timeOptions,
}: {
  content: ConsultationContent["form"];
  locale: Locale;
  services: { value: string; label: string }[];
  timeOptions: readonly string[];
}) {
  const [errors, setErrors] = useState<Errors>({});
  const [confirmed, setConfirmed] = useState<{
    service: string;
    date: string;
    time: string;
  } | null>(null);

  function clearError(field: Field) {
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (key: string) => String(data.get(key) ?? "").trim();

    const fullName = value("fullName");
    const email = value("email");
    const phone = value("phone");
    const service = value("service");
    const date = value("date");
    const time = value("time");

    const next: Errors = {};
    if (!fullName) next.fullName = content.errors.required;
    if (!email) next.email = content.errors.required;
    else if (!emailPattern.test(email)) next.email = content.errors.email;
    if (!phone) next.phone = content.errors.required;
    else if (!phonePattern.test(phone)) next.phone = content.errors.phone;
    if (!service) next.service = content.errors.service;
    if (!date) next.date = content.errors.required;
    else if (date < new Date().toISOString().slice(0, 10)) next.date = content.errors.date;
    if (!time) next.time = content.errors.time;

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const serviceLabel =
      services.find((option) => option.value === service)?.label ?? service;
    setConfirmed({ service: serviceLabel, date, time });
  }

  if (confirmed) {
    return (
      <div className="flex h-full flex-col justify-center border border-line bg-surface p-8 md:p-12">
        <span className="h-px w-12 bg-brass" aria-hidden="true" />
        <h2 className="mt-6 font-display text-[clamp(1.5rem,2.4vw,2.1rem)] leading-[1.3]">
          {content.successTitle}
        </h2>
        <p className="mt-4 max-w-[48ch] text-[15px] leading-[1.8] text-muted">
          {content.successText}
        </p>

        <dl className="mt-8 grid gap-4 border-t border-line pt-6 sm:grid-cols-3">
          <div>
            <dt className="text-[10px] uppercase tracking-[0.14em] text-muted">
              {content.fields.service}
            </dt>
            <dd className="mt-1.5 text-[13.5px] text-ink">{confirmed.service}</dd>
          </div>
          <div>
            <dt className="text-[10px] uppercase tracking-[0.14em] text-muted">
              {content.fields.date}
            </dt>
            <dd className="mt-1.5 text-[13.5px] text-ink">
              {formatDate(confirmed.date, locale)}
            </dd>
          </div>
          <div>
            <dt className="text-[10px] uppercase tracking-[0.14em] text-muted">
              {content.fields.time}
            </dt>
            <dd className="mt-1.5 text-[13.5px] text-ink">{confirmed.time}</dd>
          </div>
        </dl>

        <p className="mt-6 text-[11.5px] leading-[1.7] text-muted">{content.successNote}</p>

        <button
          type="button"
          onClick={() => {
            setConfirmed(null);
            setErrors({});
          }}
          className="link-underline mt-6 w-fit text-[11.5px] font-semibold uppercase tracking-[0.12em] text-ink"
        >
          {content.sendAnother}
        </button>
      </div>
    );
  }

  const fieldError = (field: Field) =>
    errors[field] ? (
      <p id={`consult-${field}-error`} className="field-error">
        {errors[field]}
      </p>
    ) : null;

  const describedBy = (field: Field) =>
    errors[field] ? `consult-${field}-error` : undefined;

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="border border-line bg-surface p-6 md:p-10"
    >
      <h2 className="font-display text-[clamp(1.5rem,2.4vw,2rem)] leading-[1.3]">
        {content.title}
      </h2>
      <p className="mt-3 max-w-[50ch] text-[14.5px] leading-[1.75] text-muted">
        {content.lead}
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="consult-fullName" className="field-label">
            {content.fields.fullName}
            <span className="ml-1 text-brass-deep" aria-hidden="true">*</span>
          </label>
          <input
            id="consult-fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            placeholder={content.placeholders.fullName}
            onChange={() => clearError("fullName")}
            className="field-input mt-2"
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={describedBy("fullName")}
          />
          {fieldError("fullName")}
        </div>

        <div>
          <label htmlFor="consult-company" className="field-label">
            {content.fields.company}
            <span className="ml-2 text-[10px] font-normal normal-case tracking-[0.04em] text-muted">
              {content.optional}
            </span>
          </label>
          <input
            id="consult-company"
            name="company"
            type="text"
            autoComplete="organization"
            placeholder={content.placeholders.company}
            className="field-input mt-2"
          />
        </div>

        <div>
          <label htmlFor="consult-email" className="field-label">
            {content.fields.email}
            <span className="ml-1 text-brass-deep" aria-hidden="true">*</span>
          </label>
          <input
            id="consult-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder={content.placeholders.email}
            onChange={() => clearError("email")}
            className="field-input mt-2"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={describedBy("email")}
          />
          {fieldError("email")}
        </div>

        <div>
          <label htmlFor="consult-phone" className="field-label">
            {content.fields.phone}
            <span className="ml-1 text-brass-deep" aria-hidden="true">*</span>
          </label>
          <input
            id="consult-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder={content.placeholders.phone}
            onChange={() => clearError("phone")}
            className="field-input mt-2"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={describedBy("phone")}
          />
          {fieldError("phone")}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="consult-service" className="field-label">
            {content.fields.service}
            <span className="ml-1 text-brass-deep" aria-hidden="true">*</span>
          </label>
          <select
            id="consult-service"
            name="service"
            defaultValue=""
            onChange={() => clearError("service")}
            className="field-input mt-2 appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%2212%22%20height%3D%228%22%20fill%3D%22none%22%3E%3Cpath%20d%3D%22M1%201l5%205%205-5%22%20stroke%3D%22%235b6572%22%20stroke-width%3D%221.2%22/%3E%3C/svg%3E')] bg-[length:12px_8px] bg-[right_0.9rem_center] bg-no-repeat pr-10"
            aria-invalid={Boolean(errors.service)}
            aria-describedby={describedBy("service")}
          >
            <option value="" disabled>{content.placeholders.service}</option>
            {services.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {fieldError("service")}
        </div>

        <div>
          <label htmlFor="consult-date" className="field-label">
            {content.fields.date}
            <span className="ml-1 text-brass-deep" aria-hidden="true">*</span>
          </label>
          <input
            id="consult-date"
            name="date"
            type="date"
            onChange={() => clearError("date")}
            className="field-input mt-2"
            aria-invalid={Boolean(errors.date)}
            aria-describedby={describedBy("date")}
          />
          {fieldError("date")}
        </div>

        <div>
          <label htmlFor="consult-time" className="field-label">
            {content.fields.time}
            <span className="ml-1 text-brass-deep" aria-hidden="true">*</span>
          </label>
          <select
            id="consult-time"
            name="time"
            defaultValue=""
            onChange={() => clearError("time")}
            className="field-input mt-2 appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%2212%22%20height%3D%228%22%20fill%3D%22none%22%3E%3Cpath%20d%3D%22M1%201l5%205%205-5%22%20stroke%3D%22%235b6572%22%20stroke-width%3D%221.2%22/%3E%3C/svg%3E')] bg-[length:12px_8px] bg-[right_0.9rem_center] bg-no-repeat pr-10"
            aria-invalid={Boolean(errors.time)}
            aria-describedby={describedBy("time")}
          >
            <option value="" disabled>{content.placeholders.time}</option>
            {timeOptions.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
          {fieldError("time")}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="consult-message" className="field-label">
            {content.fields.message}
            <span className="ml-2 text-[10px] font-normal normal-case tracking-[0.04em] text-muted">
              {content.optional}
            </span>
          </label>
          <textarea
            id="consult-message"
            name="message"
            rows={4}
            placeholder={content.placeholders.message}
            className="field-input mt-2 resize-y"
          />
        </div>
      </div>

      <button type="submit" className="btn btn-primary mt-8">
        {content.submit}
      </button>

      <p className="mt-5 text-[11.5px] leading-[1.7] text-muted">{content.note}</p>
    </form>
  );
}
