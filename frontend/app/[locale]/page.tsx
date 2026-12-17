import { notFound } from "next/navigation";
import { About } from "@/components/home/About";
import { Hero } from "@/components/home/Hero";
import { Services } from "@/components/home/Services";
import { WhyOpes } from "@/components/home/WhyOpes";
import { homeContent } from "@/lib/content";
import { getPublicPage, homeContentFromPage } from "@/lib/cms/public";
import { isLocale } from "@/lib/i18n";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const fallback = homeContent[locale];
  const page = await getPublicPage("home", locale);
  const content = homeContentFromPage(fallback, page);

  return (
    <>
      <Hero content={content.hero} />
      <About locale={locale} content={content.about} />
      <Services locale={locale} content={content.services} />
      <WhyOpes content={content.why} />
    </>
  );
}
