import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/ui/PageHero";
import { formatDate } from "@/lib/format";
import { isLocale, type Locale } from "@/lib/i18n";
import { fetchPublicNewsDetail, mediaUrl } from "@/lib/content/news-api";
import { newsContent } from "@/lib/content/news";

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  if (!isLocale(rawLocale)) return {};
  const item = await fetchPublicNewsDetail(rawLocale, slug);
  return { title: item?.metaTitle ?? item?.title ?? "News — OPES", description: item?.metaDescription ?? item?.excerpt ?? undefined };
}

export default async function NewsDetailPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: rawLocale, slug } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale as Locale;
  const item = await fetchPublicNewsDetail(locale, slug);
  if (!item) notFound();
  const content = newsContent[locale];

  return (
    <>
      <PageHero eyebrow={item.typeName ?? content.hero.eyebrow} title={item.title} lead={item.excerpt ?? ""} meta={`${formatDate(item.publishedOn, locale)} · OPES`} />
      <article className="section">
        <div className="shell max-w-4xl">
          {item.imageUrl ? <img src={mediaUrl(item.imageUrl)} alt={item.imageAlt ?? item.title} className="mb-10 aspect-[16/9] w-full object-cover" /> : null}
          {item.bodyHtml ? <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: item.bodyHtml }} /> : <p className="text-muted">{item.excerpt}</p>}
          {item.videoUrl ? <a className="btn btn-dark mt-8 inline-flex" href={item.videoUrl} target="_blank" rel="noreferrer noopener">{content.ui.watch}</a> : null}
        </div>
      </article>
    </>
  );
}
