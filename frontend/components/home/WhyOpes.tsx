import { Reveal } from "@/components/ui/Reveal";
import type { HomeContent } from "@/lib/content";

export function WhyOpes({ content }: { content: HomeContent["why"] }) {
  return (
    <section id="why" className="section border-y border-line bg-paper-deep">
      <div className="shell">
        <div className="grid gap-8 border-b border-line-strong pb-9 md:grid-cols-[1.15fr_0.85fr] md:items-end md:gap-16">
          <div>
            <p className="eyebrow text-brass-deep">{content.label}</p>
            <Reveal>
              <h2 className="h2 mt-5 max-w-[20ch]">{content.title}</h2>
            </Reveal>
          </div>
          <div className="max-w-[34ch] md:justify-self-end">
            <span className="mb-4 block h-px w-10 bg-brass" aria-hidden="true" />
            <p className="text-[15px] leading-[1.8] text-muted">
              {content.lead}
            </p>
          </div>
        </div>
        <div className="mt-1">
          {content.items.map((item, index) => (
            <Reveal key={item.title} delay={index * 60} className="border-t border-line-strong py-6 last:border-b md:py-7">
              <div className="grid gap-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] sm:gap-10">
                <div>
                  <h3 className="font-display text-[1.25rem] leading-[1.35] text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 max-w-[52ch] text-[14.5px] leading-[1.75] text-muted">
                    {item.text}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
