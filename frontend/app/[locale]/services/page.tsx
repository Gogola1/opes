import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowUpRight } from "@/components/ui/ArrowUpRight";
import { servicesContent, serviceSlugs } from "@/lib/content/services";
import { getPublicServices } from "@/lib/cms/public";
import { buildPageMetadata } from "@/lib/seo";
import { isLocale, type Locale } from "@/lib/i18n";

function getContent(locale: string) {
  if (!isLocale(locale)) notFound();
  return servicesContent[locale as Locale];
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
    path: "/services",
    title: content.meta.title,
    description: content.meta.description,
    image: "/images/service-management.jpg",
  });
}

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;
  const content = getContent(rawLocale);
  const publishedServices = await getPublicServices(locale);
  const services = serviceSlugs.map((slug) => {
    const fallback = content.services[slug];
    const published = publishedServices?.find((item) => item.slug === slug);
    return published
      ? { ...fallback, number: published.number || fallback.number, title: published.title || fallback.title, eyebrow: published.eyebrow || fallback.eyebrow, summary: published.summary || fallback.summary, image: published.imageUrl || fallback.image }
      : fallback;
  });

  return (
    <>
      <PageHero
        eyebrow={content.hero.eyebrow}
        title={content.hero.title}
        lead={content.hero.lead}
        meta={content.hero.meta}
      />

      <section className="section">
        <div className="shell border-t border-line">
          {services.map((service) => (
            <Reveal
              key={service.slug}
              className="grid gap-8 border-b border-line py-10 md:py-12 lg:grid-cols-12 lg:gap-14"
            >
              <div className="lg:col-span-5">
                <div className="relative aspect-[3/2] overflow-hidden bg-paper-deep">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 42vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out hover:scale-[1.02]"
                  />
                </div>
              </div>

              <div className="flex flex-col justify-center lg:col-span-7">
                <div className="flex items-center gap-4 text-[10px] uppercase tracking-[0.16em]">
                  <span className="text-brass-deep">{service.number}</span>
                  <span aria-hidden="true" className="h-px w-6 bg-line-strong" />
                  <span className="text-muted">{service.eyebrow}</span>
                </div>
                <h2 className="mt-4 font-display text-[clamp(1.7rem,2.6vw,2.3rem)] leading-[1.2]">
                  {service.title}
                </h2>
                <p className="mt-4 max-w-[56ch] text-[15.5px] leading-[1.8] text-muted">
                  {service.summary}
                </p>
                <Link
                  href={`/${locale}/services/${service.slug}`}
                  className="link-underline mt-7 w-fit text-[11.5px] font-semibold uppercase tracking-[0.12em] text-ink"
                >
                  {content.ui.overview}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

    </>
  );
}
