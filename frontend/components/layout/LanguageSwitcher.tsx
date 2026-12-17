"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, localeShort, type Locale } from "@/lib/i18n";

export function LanguageSwitcher({
  active,
  label,
  inverted = false,
}: {
  active: Locale;
  label: string;
  inverted?: boolean;
}) {
  const pathname = usePathname() ?? `/${active}`;
  const suffix = pathname.replace(/^\/(en|ka|ru)(?=\/|$)/, "");

  return (
    <nav aria-label={label} className="flex items-center gap-2.5">
      {locales.map((locale, i) => (
        <span key={locale} className="flex items-center gap-2.5">
          {i > 0 && (
            <span
              aria-hidden="true"
              className={`text-[10px] ${inverted ? "text-paper/25" : "text-ink/25"}`}
            >
              /
            </span>
          )}
          <Link
            href={`/${locale}${suffix}`}
            hrefLang={locale}
            prefetch={false}
            aria-current={locale === active ? "true" : undefined}
            className={`text-[11px] font-medium tracking-[0.16em] transition-colors ${
              locale === active
                ? inverted
                  ? "text-brass underline decoration-brass decoration-2 underline-offset-4"
                  : "text-ink underline decoration-brass decoration-2 underline-offset-4"
                : inverted
                  ? "text-paper/50 hover:text-paper"
                  : "text-muted hover:text-ink"
            }`}
          >
            {localeShort[locale]}
          </Link>
        </span>
      ))}
    </nav>
  );
}
