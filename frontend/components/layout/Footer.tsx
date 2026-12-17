import Link from "next/link";
import { LogoMark } from "@/components/brand/LogoMark";
import { ArrowUpRight } from "@/components/ui/ArrowUpRight";
import type { HomeContent } from "@/lib/content";
import type { Locale } from "@/lib/i18n";

export function Footer({
  locale,
  content,
}: {
  locale: Locale;
  content: HomeContent["footer"];
}) {
  return (
    <footer className="bg-burgundy text-paper">
      <div className="shell grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr] lg:gap-10">
        <div>
          <Link href={`/${locale}`} aria-label="OPES" className="inline-flex items-center gap-3">
            <LogoMark className="h-8 w-8 text-brass" />
            <span className="font-display text-[22px] font-semibold leading-none tracking-[0.24em] text-brass">
              OPES
            </span>
          </Link>
          <p className="mt-8 max-w-[26ch] font-display text-[1.35rem] leading-[1.4] text-paper/90">
            {content.tagline}
          </p>
          <p className="mt-4 text-[13.5px] text-paper/50">{content.short}</p>
        </div>

        {content.columns.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <h2 className="eyebrow text-paper/40">{column.title}</h2>
            <ul className="mt-5 space-y-3">
              {column.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href.startsWith("/") ? `/${locale}${link.href}` : link.href}
                    className="text-[13.5px] text-paper/70 transition-colors hover:text-brass-hover"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="border-t border-line-dark">
        <div className="shell flex flex-col items-start justify-between gap-5 py-6 text-[10.5px] uppercase tracking-[0.14em] text-paper/45 md:flex-row md:items-center">
          <p>{content.rights}</p>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
            <ul className="flex items-center gap-6">
              {content.social.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-paper"
                  >
                    {social.label}
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
