import { Reveal } from "@/components/ui/Reveal";
import type { HomeContent } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import Link from "next/link";

export function Services({
  locale,
  content,
}: {
  locale: Locale;
  content: HomeContent["services"];
}) {
  return (
    <section id="services" className="section bg-surface">
      <div className="shell">
        <div className="flex flex-col gap-5 border-b border-line pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-brass-deep">{content.label}</p>
            <h2 className="h2 mt-4 max-w-[22ch]">{content.title}</h2>
          </div>
          <p className="lead max-w-[34ch] md:text-right">{content.lead}</p>
        </div>

        <div className="grid md:grid-cols-2">
          {content.items.map((service, index) => (
            <Reveal
              key={service.number}
              delay={index * 70}
              className={`border-b border-line ${index % 2 === 1 ? "md:border-l" : ""}`}
            >
              <Link
                href={`/${locale}${service.href}`}
                className="group flex h-full flex-col px-0 py-8 transition-colors duration-300 hover:bg-paper md:px-8 md:py-9"
              >
              <h3 className="h3">{service.title}</h3>
              <p className="mt-4 max-w-[44ch] text-[15px] leading-[1.75] text-muted">
                {service.summary}
              </p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
