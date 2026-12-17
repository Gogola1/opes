import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ArrowUpRight } from "@/components/ui/ArrowUpRight";
import type { HomeContent } from "@/lib/content";
import type { Locale } from "@/lib/i18n";

export function Team({
  locale,
  content,
}: {
  locale: Locale;
  content: HomeContent["team"];
}) {
  return (
    <section id="team" className="section">
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionLabel index={content.index} label={content.label} />
          </div>
          <div className="flex flex-col gap-6 lg:col-span-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 className="h2 max-w-[20ch]">{content.title}</h2>
              <p className="lead mt-4 max-w-[46ch]">{content.lead}</p>
            </div>
            <Link
              href={`/${locale}/team`}
              className="link-underline shrink-0 text-[12px] font-semibold uppercase tracking-[0.12em] text-ink"
            >
              {content.link}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {content.members.map((member, index) => (
            <Reveal key={member.name} delay={index * 80} className="group">
              <div className="relative flex aspect-[5/6] items-center justify-center border border-line/70 bg-paper-deep transition-colors duration-300 group-hover:border-brass/40">
                <span
                  className="pointer-events-none absolute inset-3 border border-brass/20"
                  aria-hidden="true"
                />
                <span className="absolute left-5 top-5 text-[10px] tracking-[0.2em] text-muted">
                  0{index + 1}
                </span>
                <span className="font-display text-[clamp(3.4rem,5vw,4.6rem)] leading-none text-brass-deep/85">
                  {member.initials}
                </span>
              </div>

              <h3 className="mt-5 font-display text-[1.25rem]">{member.name}</h3>
              <p className="mt-1.5 text-[10.5px] uppercase tracking-[0.14em] text-muted">
                {member.role}
              </p>
              <p className="mt-4 max-w-[38ch] text-[14.5px] leading-[1.7] text-muted">
                {member.bio}
              </p>
              <a
                href={member.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                className="link-underline mt-5 text-[11px] font-semibold uppercase tracking-[0.12em] text-graphite"
              >
                LinkedIn
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
