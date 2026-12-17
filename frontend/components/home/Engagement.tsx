import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ArrowUpRight } from "@/components/ui/ArrowUpRight";
import type { HomeContent } from "@/lib/content";
import type { Locale } from "@/lib/i18n";

export function Engagement({
  locale,
  content,
}: {
  locale: Locale;
  content: HomeContent["engagement"];
}) {
  const rows = [
    {
      label: content.labels.email,
      value: content.email,
      href: `mailto:${content.email}`,
    },
    {
      label: content.labels.phone,
      value: content.phone,
      href: content.phoneHref,
    },
    {
      label: content.labels.office,
      value: content.location,
      href: undefined,
    },
  ];

  return (
    <section id="contact" className="section bg-paper-deep">
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-6">
          <SectionLabel index={content.index} label={content.label} />
          <h2 className="h2 mt-7 max-w-[18ch]">{content.title}</h2>
          <p className="lead mt-6 max-w-[42ch]">{content.lead}</p>

          <Link href={`/${locale}/contact`} className="btn btn-primary mt-9">
            {content.primary}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>

          <p className="mt-6 flex items-center gap-2.5 text-[10.5px] uppercase tracking-[0.14em] text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-brass" aria-hidden="true" />
            {content.note}
          </p>
        </Reveal>

        <div className="lg:col-span-6 lg:border-l lg:border-line lg:pl-16">
          <dl className="border-t border-line">
            {rows.map((row) => (
              <div
                key={row.label}
                className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border-b border-line py-5"
              >
                <dt className="eyebrow text-muted">{row.label}</dt>
                <dd className="font-display text-[1.05rem] text-ink">
                  {row.href ? (
                    <a href={row.href} className="transition-colors hover:text-brass-deep">
                      {row.value}
                    </a>
                  ) : (
                    row.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
