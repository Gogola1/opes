import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { aboutPage } from "@/lib/content/about";
import { aboutContentFromPage, getPublicPage } from "@/lib/cms/public";
import { teamPage } from "@/lib/content/team";
import { buildPageMetadata } from "@/lib/seo";
import { isLocale, type Locale } from "@/lib/i18n";

function getContent(locale: string) {
  if (!isLocale(locale)) notFound();
  return aboutPage[locale as Locale];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const content = getContent(locale);
  return buildPageMetadata({
    locale: locale as Locale,
    path: "/about",
    title: content.meta.title,
    description: content.meta.description,
  });
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;
  const fallback = getContent(rawLocale);
  const page = await getPublicPage("about", locale);
  const content = aboutContentFromPage(fallback, page);
  const team = teamPage[locale];

  return (
    <>
      <PageHero
        eyebrow={content.hero.eyebrow}
        title={content.hero.title}
        lead={content.hero.lead}
        meta={content.hero.meta}
        compact
      />

      <section className="section">
        <div className="shell">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-7">
              <p className="flex items-center gap-3 text-[11px] text-muted">
                <span className="h-px w-7 bg-brass" aria-hidden="true" />
                <span className="eyebrow text-brass-deep">{content.intro.index}</span>
                <span aria-hidden="true" className="text-ink/30">
                  —
                </span>
                <span className="eyebrow">{content.intro.label}</span>
              </p>
              <h2 className="h2 mt-7 max-w-[22ch]">{content.intro.title}</h2>
              <div className="mt-8 grid gap-6 md:grid-cols-2 md:gap-8">
                {content.intro.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 24)}
                    className="text-[15.5px] leading-[1.8] text-muted"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={100} className="lg:col-span-5">
              <div className="relative aspect-[4/5] overflow-hidden bg-paper-deep">
                <Image
                  src="/images/about-studio.jpg"
                  alt={content.intro.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
                <div
                  className="pointer-events-none absolute inset-4 border border-paper/25"
                  aria-hidden="true"
                />
              </div>
            </Reveal>
          </div>

        </div>
      </section>

      <section className="section bg-surface pb-12 md:pb-16">
        <div className="shell">
          <SectionHeader
            index={content.purpose.index}
            label={content.purpose.label}
            title={content.purpose.title}
            lead={content.purpose.lead}
          />
          <div className="mt-10 grid gap-px border-t border-line md:grid-cols-3">
            {content.purpose.items.slice(0, 3).map((item) => (
              <div key={item.title} className="border-b border-line px-0 py-7 md:border-b-0 md:px-7 md:first:pl-0 md:last:pr-0">
                <h3 className="h3">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="team" className="section border-t border-line">
        <div className="shell">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="flex items-center gap-3">
                <span className="h-px w-7 bg-brass" aria-hidden="true" />
                <span className="eyebrow text-brass-deep">03</span>
                <span aria-hidden="true" className="text-ink/30">—</span>
                <span className="eyebrow text-muted">{team.hero.eyebrow}</span>
              </p>
            </div>
            <Reveal className="lg:col-span-8">
              <h2 className="h2 max-w-[22ch]">{teamPage[locale].intro.title}</h2>
              <p className="mt-5 max-w-[52ch] text-[15.5px] leading-[1.8] text-muted">
                {teamPage[locale].intro.paragraphs[0]}
              </p>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-8 border-t border-line pt-8 md:grid-cols-3 md:gap-6">
            {team.members.map((member, index) => (
              <Reveal key={member.name} delay={index * 70} className="group">
                <div className="relative flex aspect-[5/4] items-center justify-center border border-line bg-paper-deep transition-colors duration-300 group-hover:border-brass/60">
                  <span className="absolute left-4 top-4 text-[10px] tracking-[0.2em] text-muted">0{index + 1}</span>
                  <span className="font-display text-[clamp(3rem,5vw,4.5rem)] leading-none text-brass/80">{member.initials}</span>
                </div>
                <h3 className="mt-5 font-display text-[1.25rem]">{member.name}</h3>
                <p className="mt-1.5 text-[10.5px] uppercase tracking-[0.12em] text-muted">{member.role}</p>
                <p className="mt-3 max-w-[38ch] text-[14px] leading-[1.75] text-muted">{member.bio}</p>
                <a
                  href={member.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="link-underline mt-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-graphite"
                >
                  LinkedIn
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
