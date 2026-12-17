import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ArrowUpRight } from "@/components/ui/ArrowUpRight";
import { formatDate } from "@/lib/format";
import type { HomeContent } from "@/lib/content";
import type { Locale } from "@/lib/i18n";

export function Insights({
  locale,
  content,
}: {
  locale: Locale;
  content: HomeContent["insights"];
}) {
  const { featured } = content;

  return (
    <section id="insights" className="section bg-surface">
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionLabel index={content.index} label={content.label} />
          </div>
          <div className="flex flex-col gap-6 lg:col-span-8 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="h2 max-w-[18ch]">{content.title}</h2>
            <Link
              href={`/${locale}/blog`}
              className="link-underline shrink-0 text-[12px] font-semibold uppercase tracking-[0.12em] text-ink"
            >
              {content.all}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-7">
            <Link href={`/${locale}${featured.href}`} className="group block">
              <div className="relative aspect-[3/2] overflow-hidden bg-paper-deep">
                <Image
                  src="/images/insight-stair.jpg"
                  alt={featured.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>

              <div className="mt-6 flex items-center gap-4 text-[10px] uppercase tracking-[0.14em]">
                <span className="border border-line px-2.5 py-1 text-graphite">
                  {featured.kindLabel}
                </span>
                <time dateTime={featured.date} className="text-muted">
                  {formatDate(featured.date, locale)}
                </time>
              </div>

              <h3 className="mt-5 max-w-[24ch] font-display text-[clamp(1.5rem,2.3vw,2rem)] leading-[1.28]">
                {featured.title}
              </h3>
              <p className="mt-3 max-w-[52ch] text-[15px] leading-[1.75] text-muted">
                {featured.excerpt}
              </p>
              <span className="link-underline mt-6 text-[12px] font-semibold uppercase tracking-[0.12em] text-ink">
                {featured.read}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          </Reveal>

          <div id="news" className="lg:col-span-5">
            <ul className="border-t border-line">
              {content.items.map((item) => (
                <li key={item.title} className="border-b border-line">
                  <Link href={`/${locale}${item.href}`} className="group block py-6">
                    <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.14em]">
                      <span
                        className={
                          item.kind === "news" ? "text-brass-deep" : "text-muted"
                        }
                      >
                        {item.kindLabel}
                      </span>
                      <span aria-hidden="true" className="text-ink/20">
                        /
                      </span>
                      <time dateTime={item.date} className="text-muted">
                        {formatDate(item.date, locale)}
                      </time>
                    </div>
                    <div className="mt-3 flex items-start justify-between gap-6">
                      <h3 className="max-w-[34ch] font-display text-[1.18rem] leading-[1.35]">
                        {item.title}
                      </h3>
                      <ArrowUpRight className="mt-1 h-3.5 w-3.5 shrink-0 text-ink/25 transition-colors group-hover:text-ink" />
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
