import type { Metadata } from "next";
import Script from "next/script";
import { notFound } from "next/navigation";
import "../globals.css";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { homeContent } from "@/lib/content";
import { servicesContent } from "@/lib/content/services";
import { getPublicPage, homeContentFromPage } from "@/lib/cms/public";
import { isLocale, locales, type Locale } from "@/lib/i18n";

const ogLocale: Record<Locale, string> = {
  en: "en_US",
  ka: "ka_GE",
  ru: "ru_RU",
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  const fallback = homeContent[locale];
  const page = await getPublicPage("home", locale);
  const meta = {
    title: page?.metaTitle?.trim() || fallback.meta.title,
    description: page?.metaDescription?.trim() || fallback.meta.description,
  };
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

  return {
    metadataBase: new URL(siteUrl),
    title: { default: meta.title, template: "%s — OPES" },
    description: meta.description,
    alternates: {
      canonical: `/${locale}`,
      languages: {
        en: "/en",
        ka: "/ka",
        ru: "/ru",
        "x-default": "/en",
      },
    },
    openGraph: {
      type: "website",
      siteName: "OPES",
      locale: ogLocale[locale],
      url: `/${locale}`,
      title: meta.title,
      description: meta.description,
    },
    robots: { index: true, follow: true },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const fallback = homeContent[locale];
  const page = await getPublicPage("home", locale);
  const content = homeContentFromPage(fallback, page);

  return (
    <html
      lang={locale}
      data-scroll-behavior="smooth"
    >
      <body className="flex min-h-dvh flex-col">
        <Script
          src="https://mcp.figma.com/mcp/html-to-design/capture.js"
          strategy="afterInteractive"
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          {content.ui.skip}
        </a>
        <noscript>
          <style>{`[data-reveal]{opacity:1;transform:none}`}</style>
        </noscript>
        <Header locale={locale} nav={content.nav} ui={content.ui} services={servicesContent[locale].services} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer locale={locale} content={content.footer} />
      </body>
    </html>
  );
}
