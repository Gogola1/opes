"use client";

import { useState } from "react";
import { Field, Input, Textarea, cn } from "@/components/cms/ui";
import { CMS_LOCALES, LOCALE_LABEL, type CmsLocale, type FormValues } from "@/lib/cms/types";

export interface CmsField {
  name: string;
  label: string;
  type?: "text" | "textarea" | "html" | "number" | "date" | "datetime";
  hint?: string;
  rows?: number;
  full?: boolean;
  required?: boolean;
  maxLength?: number;
  placeholder?: string;
}

export function TranslationPanel({
  fields,
  form,
  onChange,
}: {
  fields: CmsField[];
  form: FormValues;
  onChange: (locale: CmsLocale, name: string, value: string) => void;
}) {
  const [locale, setLocale] = useState<CmsLocale>("ka");

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-0">
        <div className="flex gap-1" role="tablist" aria-label="ენა">
          {CMS_LOCALES.map((code) => {
            const filled = Object.values(form[code] ?? {}).some((value) => value.trim().length > 0);
            return (
              <button
                key={code}
                type="button"
                role="tab"
                aria-selected={locale === code}
                onClick={() => setLocale(code)}
                className={cn(
                  "-mb-px flex items-center gap-1.5 border-b-2 px-3 py-2 text-[13px] font-medium transition-colors",
                  locale === code
                    ? "border-brass-deep text-ink"
                    : "border-transparent text-muted hover:text-ink",
                )}
              >
                <span
                  className={cn(
                    "size-1.5 rounded-full",
                    filled ? "bg-brass" : "bg-line-strong",
                  )}
                  aria-hidden="true"
                />
                {LOCALE_LABEL[code]}
              </button>
            );
          })}
        </div>
        <p className="pb-2 text-[11px] text-muted">სამივე ენა ინახება ერთდროულად</p>
      </div>

      <div className="grid grid-cols-1 gap-4 pt-4 md:grid-cols-2">
        {fields.map((field) => {
          const value = form[locale]?.[field.name] ?? "";
          const handle = (next: string) => onChange(locale, field.name, next);
          const full = field.full || field.type === "textarea" || field.type === "html";

          if (field.type === "html") {
            return (
              <Field key={field.name} label={field.label} hint={field.hint ?? "HTML დასაშვებია"} className="md:col-span-2">
                <Textarea
                  className="font-mono text-[13px]"
                  rows={field.rows ?? 12}
                  value={value}
                  onChange={(event) => handle(event.target.value)}
                />
              </Field>
            );
          }
          if (field.type === "textarea") {
            return (
              <Field key={field.name} label={field.label} hint={field.hint} className="md:col-span-2">
                <Textarea
                  rows={field.rows ?? 3}
                  value={value}
                  onChange={(event) => handle(event.target.value)}
                  maxLength={field.maxLength}
                  placeholder={field.placeholder}
                />
              </Field>
            );
          }
          if (field.type === "number") {
            return (
              <Field key={field.name} label={field.label} hint={field.hint} className={full ? "md:col-span-2" : ""}>
                <Input
                  type="number"
                  value={value}
                  onChange={(event) => handle(event.target.value)}
                />
              </Field>
            );
          }
          if (field.type === "date" || field.type === "datetime") {
            return (
              <Field key={field.name} label={field.label} hint={field.hint} className={full ? "md:col-span-2" : ""}>
                <Input
                  type={field.type === "date" ? "date" : "datetime-local"}
                  value={value}
                  onChange={(event) => handle(event.target.value)}
                />
              </Field>
            );
          }
          return (
            <Field
              key={field.name}
              label={field.label}
              hint={field.hint}
              required={field.required}
              className={full ? "md:col-span-2" : ""}
            >
              <Input
                value={value}
                onChange={(event) => handle(event.target.value)}
                maxLength={field.maxLength}
                placeholder={field.placeholder}
              />
            </Field>
          );
        })}
      </div>
    </div>
  );
}
