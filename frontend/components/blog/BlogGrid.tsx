"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "@/components/ui/ArrowUpRight";
import { formatDate } from "@/lib/format";
import type { BlogCategory, BlogContent } from "@/lib/content/blog";
import type { Locale } from "@/lib/i18n";

type PostSummary = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  categoryKey: BlogCategory;
  date: string;
  readingTime: string;
  image: string;
  imageAlt: string;
};

type Filter = "all" | BlogCategory;

export function BlogGrid({
  locale,
  posts,
  ui,
}: {
  locale: Locale;
  posts: PostSummary[];
  ui: BlogContent["ui"];
}) {
  const [active, setActive] = useState<Filter>("all");
  const filters: Filter[] = ["all", "strategy", "finance", "people"];
  const visible = posts.filter((post) => active === "all" || post.categoryKey === active);

  return (
    <div>
      <div
        role="group"
        aria-label={ui.filterLabel}
        className="flex flex-wrap items-center gap-2"
      >
        {filters.map((filter) => {
          const isActive = filter === active;
          const label = filter === "all" ? ui.all : ui.categories[filter];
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

      <div className="mt-10 grid gap-x-10 gap-y-12 md:grid-cols-2">
        {visible.map((post, index) => {
          const featured = active === "all" && index === 0;
          return (
            <Link
              key={post.slug}
              href={`/${locale}/blog/${post.slug}`}
              className={`group block ${featured ? "md:col-span-2 md:grid md:grid-cols-2 md:gap-10" : ""}`}
            >
              <div
                className={`relative overflow-hidden bg-paper-deep ${
                  featured ? "aspect-[3/2]" : "aspect-[16/10]"
                }`}
              >
                <Image
                  src={post.image}
                  alt={post.imageAlt}
                  fill
                  sizes={featured ? "(min-width: 1024px) 55vw, 100vw" : "(min-width: 768px) 45vw, 100vw"}
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>

              <div className={featured ? "flex flex-col justify-center pt-6 md:pt-0" : "pt-5"}>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[10px] uppercase tracking-[0.14em]">
                  <span className="border border-line px-2.5 py-1 text-graphite">
                    {post.category}
                  </span>
                  <time dateTime={post.date} className="text-muted">
                    {formatDate(post.date, locale)}
                  </time>
                  <span aria-hidden="true" className="text-ink/20">
                    /
                  </span>
                  <span className="text-muted">{post.readingTime}</span>
                </div>

                <h3
                  className={`mt-4 font-display leading-[1.25] transition-colors group-hover:text-brass-deep ${
                    featured
                      ? "text-[clamp(1.6rem,2.4vw,2.1rem)]"
                      : "text-[1.35rem]"
                  }`}
                >
                  {post.title}
                </h3>
                <p className="mt-3 max-w-[54ch] text-[14.5px] leading-[1.75] text-muted">
                  {post.excerpt}
                </p>
                <span className="link-underline mt-5 w-fit text-[11px] font-semibold uppercase tracking-[0.12em] text-ink">
                  {ui.readMore}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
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
