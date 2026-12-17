import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowUpRight } from "@/components/ui/ArrowUpRight";
import { teamPage } from "@/lib/content/team";
import { buildPageMetadata } from "@/lib/seo";
import { isLocale, type Locale } from "@/lib/i18n";

function getContent(locale: string) {
  if (!isLocale(locale)) notFound();
  return teamPage[locale as Locale];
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
    path: "/team",
    title: content.meta.title,
    description: content.meta.description,
    image: "/images/band-corridor.jpg",
  });
}

export default async function TeamPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;
  redirect(`/${locale}/about#team`);
  const content = getContent(rawLocale);

  return (
    <>
      <PageHero
        eyebrow={content.hero.eyebrow}
        title={content.hero.title}
        lead={content.hero.lead}
        meta={content.hero.meta}
      />

      <section className="section">
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <SectionLabel index="01" label={content.hero.eyebrow} />
            </div>
            <Reveal className="lg:col-span-8">
              <h2 className="h2 max-w-[20ch]">{content.intro.title}</h2>
              <div className="mt-8 grid gap-6 md:grid-cols-2">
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
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="shell">
          {content.members.map((member, index) => (
            <Reveal
              key={member.name}
              className="grid gap-8 border-b border-line py-12 lg:grid-cols-12 lg:gap-14 lg:py-16"
            >
              <div className="lg:col-span-4">
                <div className="relative flex aspect-[5/6] max-w-[340px] items-center justify-center border border-line/70 bg-paper-deep">
                  <span
                    className="pointer-events-none absolute inset-3 border border-brass/20"
                    aria-hidden="true"
                  />
                  <span className="absolute left-5 top-5 text-[10px] tracking-[0.2em] text-muted">
                    0{index + 1}
                  </span>
                  <span className="font-display text-[clamp(3.6rem,5.5vw,5.2rem)] leading-none text-brass-deep/85">
                    {member.initials}
                  </span>
                </div>
              </div>

              <div className="lg:col-span-8 lg:pt-2">
                <p className="eyebrow text-brass-deep">{member.role}</p>
                <h2 className="mt-4 font-display text-[clamp(1.8rem,2.6vw,2.4rem)] leading-[1.2]">
                  {member.name}
                </h2>
                <p className="mt-5 max-w-[62ch] text-[15.5px] leading-[1.8] text-muted">
                  {member.bio}
                </p>

                <ul className="mt-8 flex flex-wrap gap-2">
                  {member.expertise.map((area) => (
                    <li
                      key={area}
                      className="border border-line px-2.5 py-1 text-[10px] uppercase tracking-[0.12em] text-graphite"
                    >
                      {area}
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-line pt-5">
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="link-underline text-[11px] font-semibold uppercase tracking-[0.12em] text-ink"
                  >
                    LinkedIn
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                  <Link
                    href={`/${locale}/contact`}
                    className="text-[11px] uppercase tracking-[0.12em] text-muted transition-colors hover:text-ink"
                  >
                    {content.cta.primary}
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section bg-surface">
        <div className="shell">
          <SectionHeader
            index={content.principles.index}
            label={content.principles.label}
            title={content.principles.title}
            lead={content.principles.lead}
          />
          <div className="mt-14 grid gap-px border-t border-line md:grid-cols-3">
            {content.principles.items.map((item, index) => (
              <Reveal
                key={item.title}
                delay={index * 80}
                className={`border-b border-line py-9 md:px-9 ${
                  index > 0 ? "md:border-l" : ""
                }`}
              >
                <span className="text-[10px] tracking-[0.2em] text-muted">
                  0{index + 1}
                </span>
                <h3 className="h3 mt-5">{item.title}</h3>
                <p className="mt-4 text-[15px] leading-[1.78] text-muted">{item.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

    </>
  );
}
