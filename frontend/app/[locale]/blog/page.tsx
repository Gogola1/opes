import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/ui/PageHero";
import { BlogGrid } from "@/components/blog/BlogGrid";
import { blogContent, blogSlugs } from "@/lib/content/blog";
import { buildPageMetadata } from "@/lib/seo";
import { isLocale, type Locale } from "@/lib/i18n";
import { fetchPublicBlog, mapBlogPost } from "@/lib/content/blog-api";

function getContent(locale: string) {
  if (!isLocale(locale)) notFound();
  return blogContent[locale as Locale];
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
    path: "/blog",
    title: content.meta.title,
    description: content.meta.description,
    image: "/images/insight-stair.jpg",
  });
}

export default async function BlogPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;
  const content = getContent(rawLocale);
  const fallbackPosts = blogSlugs.map((slug) => {
    const post = content.posts[slug];
    return {
      slug: post.slug,
      title: post.title,
      excerpt: post.excerpt,
      category: post.category,
      categoryKey: post.categoryKey,
      date: post.date,
      readingTime: post.readingTime,
      image: post.image,
      imageAlt: post.imageAlt,
    };
  });
  const apiPosts = await fetchPublicBlog(locale);
  const posts = apiPosts === null ? fallbackPosts : apiPosts.map(mapBlogPost);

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
          <div className="flex items-center gap-3 border-b border-line pb-6">
            <span className="h-px w-7 bg-brass" aria-hidden="true" />
            <p className="eyebrow text-muted">{content.ui.latest}</p>
          </div>
          <div className="mt-8">
            <BlogGrid locale={locale} posts={posts} ui={content.ui} />
          </div>
        </div>
      </section>

    </>
  );
}
