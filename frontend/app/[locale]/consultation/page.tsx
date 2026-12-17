import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { ConsultationForm } from "@/components/consultation/ConsultationForm";
import { consultationContent, timeSlots } from "@/lib/content/consultation";
import { servicesContent, serviceSlugs } from "@/lib/content/services";
import {
  contactEmail,
  contactPhone,
  contactPhoneHref,
} from "@/lib/content/contact";
import { buildPageMetadata } from "@/lib/seo";
import { isLocale, type Locale } from "@/lib/i18n";

function getContent(locale: string) {
  if (!isLocale(locale)) notFound();
  return consultationContent[locale as Locale];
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
    path: "/consultation",
    title: content.meta.title,
    description: content.meta.description,
    image: "/images/hero-boardroom.jpg",
  });
}

export default async function ConsultationPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;
  const content = getContent(rawLocale);
  const services = servicesContent[locale];
  const serviceOptions = serviceSlugs.map((slug) => ({
    value: slug,
    label: services.services[slug].title,
  }));

  return (
    <>
      <PageHero
        eyebrow={content.hero.eyebrow}
        title={content.hero.title}
        lead={content.hero.lead}
        meta={content.hero.meta}
      />

      <section className="section">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <ol className="border-t border-line">
              {content.steps.map((step) => (
                <li key={step.number} className="flex gap-6 border-b border-line py-7">
                  <span className="font-display text-[13px] tracking-[0.12em] text-brass-deep">
                    {step.number}
                  </span>
                  <div>
                    <h2 className="font-display text-[1.15rem] leading-[1.35]">{step.title}</h2>
                    <p className="mt-2 max-w-[38ch] text-[14px] leading-[1.75] text-muted">
                      {step.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-10 border border-line/80 bg-paper-deep/50 p-6 md:p-7">
              <p className="eyebrow text-brass-deep">{content.aside.label}</p>
              <h2 className="mt-3 font-display text-[1.2rem] leading-[1.4]">
                {content.aside.title}
              </h2>
              <p className="mt-2 max-w-[38ch] text-[13.5px] leading-[1.75] text-muted">
                {content.aside.text}
              </p>

              <dl className="mt-5 space-y-2 text-[13.5px]">
                <div className="flex items-baseline gap-3">
                  <dt className="w-24 shrink-0 text-[10px] uppercase tracking-[0.14em] text-muted">
                    {content.aside.emailLabel}
                  </dt>
                  <dd>
                    <a href={`mailto:${contactEmail}`} className="link-underline text-ink">
                      {contactEmail}
                    </a>
                  </dd>
                </div>
                <div className="flex items-baseline gap-3">
                  <dt className="w-24 shrink-0 text-[10px] uppercase tracking-[0.14em] text-muted">
                    {content.aside.phoneLabel}
                  </dt>
                  <dd>
                    <a href={contactPhoneHref} className="link-underline text-ink">
                      {contactPhone}
                    </a>
                  </dd>
                </div>
                <div className="flex items-baseline gap-3">
                  <dt className="w-24 shrink-0 text-[10px] uppercase tracking-[0.14em] text-muted">
                    {content.aside.durationLabel}
                  </dt>
                  <dd className="text-muted">{content.aside.duration}</dd>
                </div>
              </dl>
            </div>
          </Reveal>

          <Reveal delay={90} className="lg:col-span-7">
            <ConsultationForm
              content={content.form}
              locale={locale}
              services={serviceOptions}
              timeOptions={timeSlots}
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
