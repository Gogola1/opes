import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowUpRight } from "@/components/ui/ArrowUpRight";
import {
  contactContent,
  facebookUrl,
  instagramUrl,
  linkedinUrl,
} from "@/lib/content/contact";
import { buildPageMetadata } from "@/lib/seo";
import { isLocale, type Locale } from "@/lib/i18n";

function getContent(locale: string) {
  if (!isLocale(locale)) notFound();
  return contactContent[locale as Locale];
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
    path: "/contact",
    title: content.meta.title,
    description: content.meta.description,
    image: "/images/hero-boardroom.jpg",
  });
}

const socials = [
  { name: "LinkedIn", href: linkedinUrl },
  { name: "Facebook", href: facebookUrl },
  { name: "Instagram", href: instagramUrl },
];

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const content = getContent(rawLocale);

  return (
    <>
      <section className="section">
        <div className="shell">
          <Reveal>
            <h2 className="font-display text-[clamp(1.4rem,2.2vw,1.85rem)] leading-[1.3]">
              {content.details.heading}
            </h2>
            <p className="mt-3 max-w-[42ch] text-[15px] leading-[1.8] text-muted">
              {content.details.lead}
            </p>

            <ul className="mt-10 border-t border-line">
              {content.details.channels.map((channel) => (
                <li key={channel.label} className="border-b border-line py-5">
                  <p className="text-[10px] uppercase tracking-[0.16em] text-muted">
                    {channel.label}
                  </p>
                  <a
                    href={channel.href}
                    className="link-underline mt-1.5 inline-flex font-display text-[1.15rem] text-ink"
                  >
                    {channel.value}
                  </a>
                </li>
              ))}
              <li className="border-b border-line py-5">
                <p className="text-[10px] uppercase tracking-[0.16em] text-muted">
                  {content.details.hoursLabel}
                </p>
                <p className="mt-1.5 text-[15px] text-ink">{content.details.hours}</p>
              </li>
            </ul>

            <div className="relative mt-10 border border-line/80 bg-paper-deep/50 p-6 md:p-7">
              <span
                className="pointer-events-none absolute inset-2 border border-brass/20"
                aria-hidden="true"
              />
              <p className="eyebrow text-brass-deep">{content.details.officeLabel}</p>
              <p className="mt-2 font-display text-[1.3rem]">{content.details.officeCity}</p>
              <p className="mt-1.5 text-[13px] text-muted">{content.details.officeNote}</p>
            </div>

            <div className="mt-9">
              <p className="text-[10px] uppercase tracking-[0.16em] text-muted">
                {content.details.socialLabel}
              </p>
              <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
                {socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="link-underline inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.1em] text-graphite"
                  >
                    {social.name}
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

        </div>
      </section>

    </>
  );
}
