import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/ui/PageHero";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowUpRight } from "@/components/ui/ArrowUpRight";
import { NewsGrid } from "@/components/news/NewsGrid";
import { newsContent } from "@/lib/content/news";
import { fetchPublicNews } from "@/lib/content/news-api";
import { buildPageMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/format";
import { isLocale, type Locale } from "@/lib/i18n";

function getContent(locale: string) {
  if (!isLocale(locale)) notFound();
  return newsContent[locale as Locale];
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
    path: "/news",
    title: content.meta.title,
    description: content.meta.description,
    image: "/images/band-corridor.jpg",
  });
}

export default async function NewsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;
  const content = getContent(rawLocale);
  const apiItems = await fetchPublicNews(locale);
  const items = apiItems ?? content.items;
  const featured = items.find((item) => item.slug === content.featuredSlug) ?? items.find((item) => item.featured) ?? items[0];
  const rest = items.filter((item) => item.slug !== featured?.slug);
  const video = items.find((item) => item.video);

  if (!featured) {
    return <p className="shell section text-muted">{content.ui.noResults}</p>;
  }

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
          <div className="mb-8">
            <SectionLabel index="01" label={content.ui.featured} />
          </div>
          <Reveal className="grid gap-8 border-t border-line pt-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <div className="relative aspect-[3/2] overflow-hidden bg-paper-deep">
                <Image
                  src={featured.image}
                  alt={featured.imageAlt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 56vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="flex flex-col justify-center lg:col-span-5">
              <div className="flex flex-wrap items-center gap-3 text-[10px] uppercase tracking-[0.14em]">
                <span className="border border-line px-2.5 py-1 text-graphite">
                  {featured.typeLabel}
                </span>
                <time dateTime={featured.date} className="text-muted">
                  {formatDate(featured.date, locale)}
                </time>
              </div>
              <h2 className="mt-5 font-display text-[clamp(1.6rem,2.4vw,2.2rem)] leading-[1.25]">
                {featured.title}
              </h2>
              <p className="mt-4 text-[15px] leading-[1.8] text-muted">
                {featured.excerpt}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section bg-surface">
        <div className="shell">
          <div className="flex items-center gap-3 border-b border-line pb-6">
            <span className="h-px w-7 bg-brass" aria-hidden="true" />
            <p className="eyebrow text-muted">{content.ui.latest}</p>
          </div>
          <div className="mt-8">
            <NewsGrid locale={locale} items={rest} ui={content.ui} />
          </div>
        </div>
      </section>

      {video?.video && (
        <section className="section bg-burgundy text-paper">
          <div className="shell grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
            <Reveal className="lg:col-span-5">
              <p className="eyebrow text-brass">{content.media.label}</p>
              <h2 className="h2 mt-5 max-w-[18ch]">{content.media.title}</h2>
              <p className="mt-6 max-w-[44ch] text-[15px] leading-[1.8] text-paper/60">
                {content.media.lead}
              </p>
              <a
                href={video.video.href}
                target="_blank"
                rel="noreferrer noopener"
                className="btn btn-outline-light mt-8"
              >
                {content.ui.watch}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </Reveal>

            <Reveal delay={100} className="lg:col-span-7">
              <a
                href={video.video.href}
                target="_blank"
                rel="noreferrer noopener"
                className="group relative block aspect-video overflow-hidden"
              >
                <Image
                  src={video.image}
                  alt={video.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  className="object-cover opacity-80 transition-transform duration-700 ease-out group-hover:scale-[1.02] group-hover:opacity-95"
                />
                <span className="absolute inset-0 bg-ink/25" aria-hidden="true" />
                <span className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-paper/50 bg-ink/25 backdrop-blur-sm transition-colors group-hover:border-brass group-hover:bg-brass/25">
                  <span
                    className="ml-1.5 h-0 w-0 border-y-[9px] border-l-[14px] border-y-transparent border-l-paper"
                    aria-hidden="true"
                  />
                </span>
                <span className="absolute bottom-4 right-4 border border-paper/40 bg-ink/60 px-2.5 py-1 text-[10.5px] tracking-[0.08em] text-paper">
                  {video.video.duration}
                </span>
                <span className="absolute bottom-4 left-4 max-w-[70%] font-display text-[1.05rem] leading-[1.4] text-paper">
                  {video.title}
                </span>
              </a>
            </Reveal>
          </div>
        </section>
      )}

    </>
  );
}
