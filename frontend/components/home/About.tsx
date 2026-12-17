import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/ArrowUpRight";
import { Reveal } from "@/components/ui/Reveal";
import type { HomeContent } from "@/lib/content";
import type { Locale } from "@/lib/i18n";

export function About({
  locale,
  content,
}: {
  locale: Locale;
  content: HomeContent["about"];
}) {
  return (
    <section id="about" className="section">
      <div className="shell">
        <div className="max-w-3xl">
          <p className="eyebrow text-brass-deep">{content.label}</p>
          <Reveal>
            <h2 className="h2 mt-5 max-w-[24ch]">{content.title}</h2>
          </Reveal>

          <div className="mt-7 grid gap-6 md:grid-cols-2 md:gap-10">
            {content.body.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className="text-[15.5px] leading-[1.8] text-muted">
                {paragraph}
              </p>
            ))}
          </div>

          <Link
            href={`/${locale}/about`}
            className="link-underline mt-8 text-[12px] font-semibold uppercase tracking-[0.12em] text-ink"
          >
            {content.link}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
