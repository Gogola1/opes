import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/ui/PageHero";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowUpRight } from "@/components/ui/ArrowUpRight";
import {
  servicesContent,
  serviceSlugs,
  type ServiceSlug,
} from "@/lib/content/services";
import { buildPageMetadata } from "@/lib/seo";
import { isLocale, type Locale } from "@/lib/i18n";

function isServiceSlug(value: string): value is ServiceSlug {
  return (serviceSlugs as readonly string[]).includes(value);
}

function getContent(locale: string) {
  if (!isLocale(locale)) notFound();
  return servicesContent[locale as Locale];
}

export function generateStaticParams() {
  return serviceSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const content = getContent(locale);
  if (!isServiceSlug(slug)) notFound();
  const service = content.services[slug];

  return buildPageMetadata({
    locale: locale as Locale,
    path: `/services/${slug}`,
    title: `${service.title} — OPES`,
    description: service.summary,
    image: service.image,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  if (!isServiceSlug(slug)) notFound();
  const locale = rawLocale as Locale;
  const content = getContent(rawLocale);
  const service = content.services[slug];
  const related = serviceSlugs
    .filter((item) => item !== slug)
    .map((item) => content.services[item]);

  return (
    <>
      <PageHero
        eyebrow={`${content.ui.service} ${service.number}`}
        title={service.title}
        lead={service.summary}
        meta={service.eyebrow}
      />

      <section className="section">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionLabel index="01" label={content.ui.overview} />
              <h2 className="h2 mt-7 max-w-[24ch]">{service.eyebrow}</h2>
              <p className="mt-6 max-w-[62ch] text-[15.5px] leading-[1.85] text-muted">
                {service.lead}
              </p>
            </Reveal>

            <div className="mt-12">
              <p className="eyebrow text-muted">{content.ui.offerings}</p>
              <div className="mt-6 grid gap-x-10 gap-y-8 border-t border-line pt-8 sm:grid-cols-2">
                {service.offerings.map((offering, index) => (
                  <Reveal
                    key={offering.title}
                    delay={index * 60}
                    className="grid grid-cols-[auto_1fr] gap-4"
                  >
                    <span className="font-display text-[12px] tracking-[0.12em] text-brass-deep">
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="font-display text-[1.18rem] leading-[1.35]">
                        {offering.title}
                      </h3>
                      <p className="mt-2 text-[14.5px] leading-[1.75] text-muted">
                        {offering.text}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={90}>
              <div className="relative aspect-[4/3] overflow-hidden bg-paper-deep">
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 38vw, 100vw"
                  className="object-cover"
                />
                <div
                  className="pointer-events-none absolute inset-4 border border-paper/25"
                  aria-hidden="true"
                />
              </div>

              <div className="border border-t-0 border-line bg-surface p-7">
                <p className="eyebrow text-brass-deep">{content.ui.audience}</p>
                <ul className="mt-5 space-y-3.5">
                  {service.audience.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[14px] leading-[1.65] text-graphite"
                    >
                      <span
                        className="mt-2.5 h-px w-3.5 shrink-0 bg-brass"
                        aria-hidden="true"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section bg-burgundy text-paper">
        <div className="shell">
          <SectionHeader
            index="02"
            label={content.ui.outcomes}
            title={content.ui.outcomesTitle}
            tone="dark"
          />
          <div className="mt-14 grid border-t border-line-dark md:grid-cols-3">
            {service.outcomes.map((outcome, index) => (
              <Reveal
                key={outcome.title}
                delay={index * 80}
                className={`border-b border-line-dark py-9 md:px-9 md:border-b-0 ${
                  index > 0 ? "md:border-l" : ""
                }`}
              >
                <span className="font-display text-[13px] tracking-[0.12em] text-brass">
                  0{index + 1}
                </span>
                <h3 className="mt-5 font-display text-[1.3rem] leading-[1.3] text-paper">
                  {outcome.title}
                </h3>
                <p className="mt-3 text-[14px] leading-[1.75] text-paper/55">
                  {outcome.text}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionHeader
            index="03"
            label={content.ui.process}
            title={content.ui.processTitle}
          />
          <div className="mt-14 grid border-t border-line md:grid-cols-3">
            {service.process.map((step, index) => (
              <Reveal
                key={step.number}
                delay={index * 80}
                className={`border-b border-line py-9 md:border-b-0 md:px-9 ${
                  index > 0 ? "md:border-l" : ""
                }`}
              >
                <span className="font-display text-[2rem] leading-none text-brass/40">
                  {step.number}
                </span>
                <h3 className="mt-6 font-display text-[1.25rem] leading-[1.3]">
                  {step.title}
                </h3>
                <p className="mt-3 text-[14.5px] leading-[1.75] text-muted">
                  {step.text}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-surface">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-line pb-7">
            <div>
              <p className="eyebrow text-brass-deep">{content.ui.related}</p>
              <h2 className="h2 mt-4 max-w-[20ch]">{content.ui.relatedTitle}</h2>
            </div>
            <Link
              href={`/${locale}/services`}
              className="link-underline text-[11.5px] font-semibold uppercase tracking-[0.12em] text-ink"
            >
              {content.ui.allServices}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid gap-px md:grid-cols-3">
            {related.map((item, index) => (
              <Link
                key={item.slug}
                href={`/${locale}/services/${item.slug}`}
                className={`group flex flex-col border-b border-line py-8 md:px-8 ${
                  index > 0 ? "md:border-l" : ""
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-[12px] tracking-[0.12em] text-brass-deep">
                    {item.number}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-ink/25 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
                </div>
                <h3 className="mt-5 font-display text-[1.3rem] leading-[1.3]">
                  {item.title}
                </h3>
                <p className="mt-3 text-[14px] leading-[1.7] text-muted">
                  {item.summary}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

    </>
  );
}
