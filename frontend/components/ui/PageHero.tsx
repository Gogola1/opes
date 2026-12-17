import type { ReactNode } from "react";

export function PageHero({
  eyebrow,
  title,
  lead,
  meta,
  children,
  compact = false,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  meta?: string;
  children?: ReactNode;
  compact?: boolean;
}) {
  return (
    <section className="border-b border-line">
      <div className={`shell ${compact ? "pb-12 pt-8 md:pb-14 md:pt-12" : "pb-14 pt-10 md:pb-20 md:pt-16"}`}>
        <div className="flex items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <span className="h-px w-10 bg-brass" aria-hidden="true" />
            <p className="eyebrow text-brass-deep">{eyebrow}</p>
          </div>
          {meta && (
            <p className="hidden text-[10.5px] uppercase tracking-[0.16em] text-muted sm:block">
              {meta}
            </p>
          )}
        </div>

        <div className="mt-7 grid gap-8 lg:grid-cols-12 lg:items-end">
          <h1 className={`${compact ? "text-[clamp(2.1rem,3.8vw,3.5rem)] leading-[1.12]" : "display"} max-w-[20ch] text-ink lg:col-span-8`}>
            {title}
          </h1>
          {lead && (
            <p className="lead max-w-[46ch] lg:col-span-4">{lead}</p>
          )}
        </div>

        {children}
      </div>
    </section>
  );
}
