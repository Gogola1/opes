import { backendUrl } from "@/lib/cms/server";
import type { Locale } from "@/lib/i18n";
import type { BlogCategory } from "@/lib/content/blog";

type ApiPost = {
  slug: string;
  title: string;
  excerpt: string | null;
  imageUrl: string | null;
  categorySlug: string | null;
  categoryName: string | null;
  publishedAt: string | null;
  featured: boolean;
};

type Page = { items: ApiPost[] };

export type ApiPostDetail = ApiPost & {
  bodyHtml: string | null;
  imageAlt: string | null;
  author: { name: string; role: string; photoUrl: string | null } | null;
};

function imageUrl(path: string | null) {
  if (!path) return "/images/insight-stair.jpg";
  return /^https?:\/\//i.test(path) ? path : `/api/public/media${path.startsWith("/") ? path : `/${path}`}`;
}

export async function fetchPublicBlog(locale: Locale): Promise<ApiPost[] | null> {
  try {
    const response = await fetch(`${backendUrl()}/api/public/blog?locale=${locale}&page=0&size=50`, { cache: "no-store" });
    if (!response.ok) return null;
    const data = (await response.json()) as Page;
    return data.items;
  } catch {
    return null;
  }
}

export async function fetchPublicBlogDetail(locale: Locale, slug: string): Promise<ApiPostDetail | null> {
  try {
    const response = await fetch(`${backendUrl()}/api/public/blog/${encodeURIComponent(slug)}?locale=${locale}`, { cache: "no-store" });
    if (!response.ok) return null;
    return (await response.json()) as ApiPostDetail;
  } catch {
    return null;
  }
}

export function mapBlogPost(post: ApiPost) {
  return {
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt ?? "",
    category: post.categoryName ?? post.categorySlug ?? "Blog",
    categoryKey: (post.categorySlug ?? "strategy") as BlogCategory,
    date: post.publishedAt ?? new Date().toISOString(),
    readingTime: "",
    image: imageUrl(post.imageUrl),
    imageAlt: post.title,
  };
}
