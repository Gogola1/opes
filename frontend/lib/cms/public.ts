import { callBackend } from "@/lib/cms/server";
import type { HomeContent } from "@/lib/content";
import type { AboutPageContent } from "@/lib/content/about";
import type { Locale } from "@/lib/i18n";

export interface PublicPageView {
  id: number;
  code: string;
  slug: string | null;
  title: string | null;
  lead: string | null;
  bodyHtml: string | null;
  metaTitle: string | null;
  metaDescription: string | null;
  ogImageUrl: string | null;
  sections: Array<{
    id: number;
    key: string;
    type: string;
    sortOrder: number;
    eyebrow: string | null;
    title: string | null;
    lead: string | null;
    bodyHtml: string | null;
    quote: string | null;
    quoteSource: string | null;
    imageUrl: string | null;
    imageAlt: string | null;
    linkPath: string | null;
    linkLabel: string | null;
    metaText: string | null;
    caption: string | null;
    note: string | null;
    items: Array<{
      id: number;
      number: string | null;
      title: string | null;
      text: string | null;
      linkPath: string | null;
      linkLabel: string | null;
      tags: string[];
    }>;
  }>;
}

export async function getPublicPage(code: string, locale: Locale): Promise<PublicPageView | null> {
  try {
    const response = await callBackend(`/api/public/pages/${code}?locale=${locale}`);
    if (!response.ok) return null;
    return (await response.json()) as PublicPageView;
  } catch {
    return null;
  }
}

export interface PublicServiceSummary {
  slug: string;
  number: string | null;
  title: string | null;
  eyebrow: string | null;
  summary: string | null;
  imageUrl: string | null;
}

export async function getPublicServices(locale: Locale): Promise<PublicServiceSummary[] | null> {
  try {
    const response = await callBackend(`/api/public/services?locale=${locale}`);
    if (!response.ok) return null;
    return (await response.json()) as PublicServiceSummary[];
  } catch {
    return null;
  }
}

function textParagraphs(html: string | null): string[] {
  if (!html) return [];
  return [...html.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)]
    .map((match) => match[1].replace(/<[^>]+>/g, "").trim())
    .filter(Boolean);
}

function section(page: PublicPageView, key: string) {
  return page.sections.find((item) => item.key === key);
}

function preferComplete(primary: string | null | undefined, alternate: string | null | undefined): string | null {
  const first = primary?.trim() || "";
  const second = alternate?.trim() || "";
  if (!first) return second || null;
  if (!second) return first;

  // Older page records sometimes contain only the beginning of the same text
  // that is fully stored in its matching homepage section.
  if (second.startsWith(first) && second.length > first.length + 12) return second;
  return first;
}

export function homeContentFromPage(fallback: HomeContent, page: PublicPageView | null): HomeContent {
  if (!page) return fallback;

  const hero = section(page, "hero");
  const capabilities = section(page, "capabilities");
  const about = section(page, "about");
  const quote = section(page, "quote");
  const services = section(page, "services");
  const why = section(page, "why");
  const team = section(page, "team");
  const insights = section(page, "insights");
  const engagement = section(page, "engagement");

  return {
    ...fallback,
    hero: {
      ...fallback.hero,
      eyebrow: hero?.eyebrow || fallback.hero.eyebrow,
      title: page.title?.trim() || hero?.title || fallback.hero.title,
      lead: page.lead?.trim() || hero?.lead || fallback.hero.lead,
      primary: hero?.items[0]?.title || fallback.hero.primary,
      secondary: hero?.items[1]?.title || fallback.hero.secondary,
      caption: hero?.caption || fallback.hero.caption,
      imageAlt: hero?.imageAlt || fallback.hero.imageAlt,
    },
    capabilities: capabilities?.items.map((item) => item.title || "").filter(Boolean) || fallback.capabilities,
    about: {
      ...fallback.about,
      label: about?.eyebrow || fallback.about.label,
      title: about?.title || fallback.about.title,
      body:
        textParagraphs(preferComplete(page.bodyHtml, about?.bodyHtml)).length > 0
          ? textParagraphs(preferComplete(page.bodyHtml, about?.bodyHtml))
          : fallback.about.body,
      link: about?.linkLabel || fallback.about.link,
    },
    band: {
      ...fallback.band,
      quote: quote?.quote || fallback.band.quote,
      source: quote?.quoteSource || fallback.band.source,
      imageAlt: quote?.imageAlt || fallback.band.imageAlt,
    },
    services: {
      ...fallback.services,
      label: services?.eyebrow || fallback.services.label,
      title: services?.title || fallback.services.title,
      lead: services?.lead || fallback.services.lead,
      items: services?.items.map((item) => ({
        number: item.number || "",
        title: item.title || "",
        summary: item.text || "",
        tags: item.tags,
        href: item.linkPath || "#",
      })) || fallback.services.items,
    },
    why: {
      ...fallback.why,
      label: why?.eyebrow || fallback.why.label,
      title: why?.title || fallback.why.title,
      items: why?.items.map((item) => ({ title: item.title || "", text: item.text || "" })) || fallback.why.items,
    },
    team: {
      ...fallback.team,
      label: team?.eyebrow || fallback.team.label,
      title: team?.title || fallback.team.title,
      lead: team?.lead || fallback.team.lead,
      link: team?.linkLabel || fallback.team.link,
    },
    insights: {
      ...fallback.insights,
      label: insights?.eyebrow || fallback.insights.label,
      title: insights?.title || fallback.insights.title,
      all: insights?.linkLabel || fallback.insights.all,
      featured: insights?.items[0]
        ? {
            ...fallback.insights.featured,
            title: insights.items[0].title || fallback.insights.featured.title,
            excerpt: insights.items[0].text || fallback.insights.featured.excerpt,
            read: insights.items[0].linkLabel || fallback.insights.featured.read,
            href: insights.items[0].linkPath || fallback.insights.featured.href,
          }
        : fallback.insights.featured,
      items: insights?.items.slice(1).map((item, index) => ({
        ...fallback.insights.items[index],
        title: item.title || fallback.insights.items[index]?.title || "",
        href: item.linkPath || fallback.insights.items[index]?.href || "#",
      })) || fallback.insights.items,
    },
    engagement: {
      ...fallback.engagement,
      label: engagement?.eyebrow || fallback.engagement.label,
      title: engagement?.title || fallback.engagement.title,
      lead: engagement?.lead || fallback.engagement.lead,
      primary: engagement?.linkLabel || fallback.engagement.primary,
      note: engagement?.note || fallback.engagement.note,
    },
  };
}

export function aboutContentFromPage(fallback: AboutPageContent, page: PublicPageView | null): AboutPageContent {
  if (!page) return fallback;
  const intro = section(page, "about");
  const purpose = section(page, "purpose");
  const body = textParagraphs(preferComplete(page.bodyHtml, intro?.bodyHtml));
  return {
    ...fallback,
    hero: {
      ...fallback.hero,
      title: page.title?.trim() || fallback.hero.title,
      lead: page.lead?.trim() || fallback.hero.lead,
    },
    intro: {
      ...fallback.intro,
      label: intro?.eyebrow || fallback.intro.label,
      title: intro?.title || fallback.intro.title,
      paragraphs: body.length ? body : fallback.intro.paragraphs,
    },
    purpose: {
      ...fallback.purpose,
      label: purpose?.eyebrow || fallback.purpose.label,
      title: purpose?.title || fallback.purpose.title,
      lead: purpose?.lead || fallback.purpose.lead,
      items: purpose?.items?.length
        ? purpose.items.map((item, index) => ({
            title: item.title || fallback.purpose.items[index]?.title || "",
            text: item.text || fallback.purpose.items[index]?.text || "",
          }))
        : fallback.purpose.items,
    },
  };
}
