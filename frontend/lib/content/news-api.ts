import { backendUrl } from "@/lib/cms/server";
import type { Locale } from "@/lib/i18n";
import type { NewsItem, NewsType } from "@/lib/content/news";

type NewsSummary = {
  id: number;
  slug: string;
  title: string;
  excerpt: string | null;
  typeCode: string | null;
  typeName: string | null;
  imageUrl: string | null;
  publishedOn: string;
  videoUrl: string | null;
  videoDuration: string | null;
  featured: boolean;
};

type NewsPageResponse = { items: NewsSummary[] };

function mediaUrl(path: string | null): string {
  if (!path) return "/images/band-corridor.jpg";
  if (/^https?:\/\//i.test(path)) return path;
  return `/api/public/media${path.startsWith("/") ? path : `/${path}`}`;
}

export async function fetchPublicNews(locale: Locale): Promise<NewsItem[] | null> {
  try {
    const response = await fetch(`${backendUrl()}/api/public/news?locale=${locale}&page=0&size=50`, {
      cache: "no-store",
    });
    if (!response.ok) return null;
    const data = (await response.json()) as NewsPageResponse;
    return data.items.map((item) => ({
      slug: item.slug,
      type: (item.typeCode ?? "announcement") as NewsType,
      typeLabel: item.typeName ?? item.typeCode ?? "News",
      date: item.publishedOn,
      title: item.title,
      excerpt: item.excerpt ?? "",
      image: mediaUrl(item.imageUrl),
      imageAlt: item.title,
      featured: item.featured,
      ...(item.videoUrl
        ? { video: { duration: item.videoDuration ?? "", href: item.videoUrl } }
        : {}),
    }));
  } catch {
    return null;
  }
}

export type NewsDetail = NewsSummary & {
  bodyHtml: string | null;
  imageAlt: string | null;
  metaTitle: string | null;
  metaDescription: string | null;
};

export async function fetchPublicNewsDetail(locale: Locale, slug: string): Promise<NewsDetail | null> {
  try {
    const response = await fetch(
      `${backendUrl()}/api/public/news/${encodeURIComponent(slug)}?locale=${locale}`,
      { cache: "no-store" },
    );
    if (!response.ok) return null;
    return (await response.json()) as NewsDetail;
  } catch {
    return null;
  }
}

export { mediaUrl };
