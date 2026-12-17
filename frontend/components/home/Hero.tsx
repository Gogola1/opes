import Image from "next/image";
import type { HomeContent } from "@/lib/content";

export function Hero({
  content,
}: {
  content: HomeContent["hero"];
}) {
  return (
    <section className="shell pb-16 pt-10 md:pb-24 md:pt-16 lg:pt-20">
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <div className="flex items-center gap-4">
            <span className="h-px w-10 bg-brass" aria-hidden="true" />
            <p className="eyebrow text-brass-deep">{content.eyebrow}</p>
          </div>

          <h1 className="display mt-6 max-w-[12ch] text-ink">{content.title}</h1>

          <p className="lead mt-6 max-w-[46ch]">{content.lead}</p>

        </div>

        <div className="lg:col-span-6">
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-paper-deep sm:aspect-[16/10] lg:aspect-[5/4]">
            <Image
              src="/images/hero-boardroom.jpg"
              alt={content.imageAlt}
              fill
              priority
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
            <div
              className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-ink/10"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
