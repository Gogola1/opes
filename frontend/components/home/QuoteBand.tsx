import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import type { HomeContent } from "@/lib/content";

export function QuoteBand({ content }: { content: HomeContent["band"] }) {
  return (
    <section className="relative h-[clamp(320px,44vw,540px)] w-full overflow-hidden">
      <Image
        src="/images/band-corridor.jpg"
        alt={content.imageAlt}
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-burgundy/70" aria-hidden="true" />
      <div className="absolute inset-0 flex items-center justify-center px-6">
        <Reveal className="max-w-3xl text-center">
          <span className="mx-auto mb-7 block h-px w-12 bg-brass" aria-hidden="true" />
          <p className="font-display text-[clamp(1.6rem,3.2vw,2.8rem)] leading-[1.3] text-paper">
            {content.quote}
          </p>
          <p className="eyebrow mt-7 text-paper/55">{content.source}</p>
        </Reveal>
      </div>
    </section>
  );
}
