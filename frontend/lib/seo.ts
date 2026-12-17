import type { Metadata } from "next";
import { locales, type Locale } from "./i18n";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const ogLocale: Record<Locale, string> = {
  en: "en_US",
  ka: "ka_GE",
  ru: "ru_RU",
};

export function buildPageMetadata({
  locale,
  path,
  title,
  description,
  image = "/images/hero-boardroom.jpg",
  type = "website",
}: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  image?: string;
  type?: "website" | "article";
}): Metadata {
  const languages = Object.fromEntries(
    locales.map((code) => [code, `/${code}${path}`]),
  );
  const url = `/${locale}${path}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: { ...languages, "x-default": `/en${path}` },
    },
    openGraph: {
      type,
      url,
      siteName: "OPES",
      title,
      description,
      locale: ogLocale[locale],
      images: [{ url: image, width: 1536, height: 1024, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export { SITE_URL };
