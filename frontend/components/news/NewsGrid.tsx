"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight } from "@/components/ui/ArrowUpRight";
import { formatDate } from "@/lib/format";
import type { NewsContent, NewsItem, NewsType } from "@/lib/content/news";
import { newsTypes } from "@/lib/content/news";
import type { Locale } from "@/lib/i18n";
import Link from "next/link";

type Filter = "all" | NewsType;

export function NewsGrid({
  locale,
  items,
  ui,
}: {
  locale: Locale;
  items: NewsItem[];
  ui: NewsContent["ui"];
}) {
  const [active, setActive] = useState<Filter>("all");
  const filters: Filter[] = ["all", ...newsTypes];
  const visible = items.filter((item) => active === "all" || item.type === active);

  return (
    <div>
      <div
        role="group"
        aria-label={ui.filterLabel}
        className="flex flex-wrap items-center gap-2"
      >
        {filters.map((filter) => {
          const isActive = filter === active;
          const label = filter === "all" ? ui.all : ui.types[filter];
          return (
            <button
              key={filter}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActive(filter)}
              className={`border px-4 py-2 text-[10.5px] font-medium uppercase tracking-[0.14em] transition-colors ${
                isActive
                  ? "border-ink bg-ink text-paper"
                  : "border-line text-graphite hover:border-ink/40 hover:text-ink"
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      <div className="mt-10 grid gap-x-10 gap-y-11 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((item) => {
          const media = (
            <div className="relative aspect-[16/10] overflow-hidden bg-paper-deep">
              <Image
                src={item.image}
                alt={item.imageAlt}
                fill
                sizes="(min-width: 1024px) 32vw, (min-width: 640px) 46vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              {item.video && (
                <>
                  <span className="absolute inset-0 bg-ink/25" aria-hidden="true" />
                  <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-paper/60 bg-ink/30 backdrop-blur-sm">
                    <span
                      className="ml-1 h-0 w-0 border-y-[6px] border-l-[10px] border-y-transparent border-l-paper"
                      aria-hidden="true"
                    />
                  </span>
                  <span className="absolute bottom-3 right-3 border border-paper/40 bg-ink/60 px-2 py-0.5 text-[10px] tracking-[0.08em] text-paper">
                    {item.video.duration}
                  </span>
                </>
              )}
            </div>
          );

          const body = (
            <>
              <div className="mt-5 flex items-center gap-3 text-[10px] uppercase tracking-[0.14em]">
                <span className="border border-line px-2.5 py-1 text-graphite">
                  {item.typeLabel}
                </span>
                <time dateTime={item.date} className="text-muted">
                  {formatDate(item.date, locale)}
                </time>
              </div>
              <h3 className="mt-4 font-display text-[1.3rem] leading-[1.3] transition-colors group-hover:text-brass-deep">
                {item.title}
              </h3>
              <p className="mt-3 text-[14px] leading-[1.72] text-muted">{item.excerpt}</p>
              {item.video && (
                <span className="link-underline mt-5 inline-flex text-[11px] font-semibold uppercase tracking-[0.12em] text-ink">
                  {ui.watch}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              )}
            </>
          );

          return item.video ? (
            <a
              key={item.slug}
              href={item.video.href}
              target="_blank"
              rel="noreferrer noopener"
              className="group block"
            >
              {media}
              {body}
            </a>
          ) : (
            <Link key={item.slug} href={`/${locale}/news/${item.slug}`} className="group block">
              {media}
              {body}
            </Link>
          );
        })}
      </div>

      {visible.length === 0 && (
        <p className="mt-10 border-t border-line pt-8 text-[14.5px] text-muted">
          {ui.noResults}
        </p>
      )}
    </div>
  );
}
