import type { Metadata } from "next";
import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowUpRight } from "@/components/ui/ArrowUpRight";
import { blogContent, blogSlugs, type BlogSlug } from "@/lib/content/blog";
import { buildPageMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/format";
import { isLocale, type Locale } from "@/lib/i18n";
import { fetchPublicBlogDetail, mapBlogPost } from "@/lib/content/blog-api";

function isBlogSlug(value: string): value is BlogSlug {
  return (blogSlugs as readonly string[]).includes(value);
}

function getContent(locale: string) {
  if (!isLocale(locale)) notFound();
  return blogContent[locale as Locale];
}

export function generateStaticParams() {
  return blogSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const content = getContent(locale);
  if (!isBlogSlug(slug)) notFound();
  const apiPost = await fetchPublicBlogDetail(locale as Locale, slug);
  const fallback = content.posts[slug];
  const base = apiPost ? mapBlogPost(apiPost) : fallback;
  const post = {
    ...fallback,
    ...base,
    lead: apiPost?.excerpt ?? fallback.lead,
    imageAlt: apiPost?.imageAlt ?? base.imageAlt,
    author: apiPost?.author ? { ...fallback.author, name: apiPost.author.name, role: apiPost.author.role } : fallback.author,
    sections: apiPost?.bodyHtml ? [{ heading: "", paragraphs: [apiPost.bodyHtml.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim()] }] : fallback.sections,
    quote: fallback.quote,
  };

  return buildPageMetadata({
    locale: locale as Locale,
    path: `/blog/${slug}`,
    title: `${post.title} — OPES`,
    description: post.excerpt,
    image: post.image,
    type: "article",
  });
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  if (!isBlogSlug(slug)) notFound();
  const locale = rawLocale as Locale;
  const content = getContent(rawLocale);
  const post = content.posts[slug];
  const related = blogSlugs
    .filter((item) => item !== slug)
    .map((item) => content.posts[item]);

  return (
    <>
      <article>
        <header className="shell pb-12 pt-10 md:pb-16 md:pt-14">
          <Link
            href={`/${locale}/blog`}
            className="link-underline text-[11px] font-semibold uppercase tracking-[0.12em] text-muted"
          >
            {content.ui.back}
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-[10px] uppercase tracking-[0.14em]">
            <span className="border border-line px-2.5 py-1 text-graphite">
              {post.category}
            </span>
            <time dateTime={post.date} className="text-muted">
              {formatDate(post.date, locale)}
            </time>
            <span aria-hidden="true" className="text-ink/20">
              /
            </span>
            <span className="text-muted">{post.readingTime}</span>
          </div>

          <h1 className="display mt-6 max-w-[22ch] text-ink">{post.title}</h1>
          <p className="lead mt-6 max-w-[62ch]">{post.lead}</p>

          <div className="mt-8 flex items-center gap-4 border-t border-line pt-6">
            <span className="flex h-12 w-12 items-center justify-center border border-brass/30 bg-paper-deep font-display text-[15px] text-brass-deep">
              {post.author.initials}
            </span>
            <div>
              <p className="text-[13px] font-medium text-ink">{post.author.name}</p>
              <p className="mt-0.5 text-[10.5px] uppercase tracking-[0.12em] text-muted">
                {post.author.role}
              </p>
            </div>
          </div>
        </header>

        <div className="shell">
          <Reveal>
            <div className="relative aspect-[16/9] overflow-hidden bg-paper-deep">
              <Image
                src={post.image}
                alt={post.imageAlt}
                fill
                priority
                sizes="(min-width: 1240px) 1128px, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>

        <div className="shell section">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <aside className="lg:col-span-3">
              <div className="border-t border-line pt-6 lg:sticky lg:top-28">
                <p className="eyebrow text-brass-deep">{content.ui.by}</p>
                <p className="mt-4 font-display text-[1.15rem] leading-[1.35]">
                  {post.author.name}
                </p>
                <p className="mt-1.5 text-[11px] uppercase tracking-[0.12em] text-muted">
                  {post.author.role}
                </p>
                <p className="mt-5 text-[13px] leading-[1.7] text-muted">
                  {formatDate(post.date, locale)} · {post.readingTime}
                </p>
              </div>
            </aside>

            <div className="lg:col-span-8 lg:col-start-5">
              <div className="article max-w-[68ch]">
                {post.sections.map((section, index) => (
                  <Fragment key={section.heading}>
                    <h2>{section.heading}</h2>
                    {section.paragraphs?.map((paragraph) => (
                      <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                    ))}
                    {section.bullets && (
                      <ul>
                        {section.bullets.map((bullet) => (
                          <li key={bullet.slice(0, 24)}>{bullet}</li>
                        ))}
                      </ul>
                    )}
                    {index === 1 && <blockquote>{post.quote}</blockquote>}
                  </Fragment>
                ))}
              </div>

              <div className="mt-12 flex flex-col gap-5 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center border border-brass/30 bg-paper-deep font-display text-[15px] text-brass-deep">
                    {post.author.initials}
                  </span>
                  <div>
                    <p className="text-[13px] font-medium text-ink">{post.author.name}</p>
                    <p className="mt-0.5 text-[10.5px] uppercase tracking-[0.12em] text-muted">
                      {post.author.role}
                    </p>
                  </div>
                </div>
                <Link
                  href={`/${locale}/contact`}
                  className="link-underline w-fit text-[11px] font-semibold uppercase tracking-[0.12em] text-ink"
                >
                  {content.cta.primary}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </article>

      <section className="section bg-surface">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-line pb-7">
            <div>
              <p className="eyebrow text-brass-deep">{content.ui.related}</p>
              <h2 className="h2 mt-4">{content.ui.latest}</h2>
            </div>
            <Link
              href={`/${locale}/blog`}
              className="link-underline text-[11px] font-semibold uppercase tracking-[0.12em] text-ink"
            >
              {content.ui.back}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid gap-10 pt-10 md:grid-cols-2">
            {related.map((item) => (
              <Link key={item.slug} href={`/${locale}/blog/${item.slug}`} className="group">
                <div className="relative aspect-[16/9] overflow-hidden bg-paper-deep">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(min-width: 768px) 45vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-5 flex items-center gap-3 text-[10px] uppercase tracking-[0.14em] text-muted">
                  <span>{item.category}</span>
                  <span aria-hidden="true" className="text-ink/20">
                    /
                  </span>
                  <time dateTime={item.date}>{formatDate(item.date, locale)}</time>
                </div>
                <h3 className="mt-3 font-display text-[1.35rem] leading-[1.3] transition-colors group-hover:text-brass-deep">
                  {item.title}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

    </>
  );
}
