import type { MetadataRoute } from "next";
import { blogSlugs } from "@/lib/content/blog";
import { serviceSlugs } from "@/lib/content/services";
import { locales } from "@/lib/i18n";
import { SITE_URL } from "@/lib/seo";

const staticPaths = [
  { path: "", priority: 1 },
  { path: "/about", priority: 0.8 },
  { path: "/services", priority: 0.9 },
  { path: "/team", priority: 0.7 },
  { path: "/blog", priority: 0.8 },
  { path: "/news", priority: 0.7 },
  { path: "/contact", priority: 0.8 },
  { path: "/consultation", priority: 0.9 },
];

const servicePaths = serviceSlugs.map((slug) => ({
  path: `/services/${slug}`,
  priority: 0.8,
}));

const blogPaths = blogSlugs.map((slug) => ({
  path: `/blog/${slug}`,
  priority: 0.6,
}));

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...staticPaths, ...servicePaths, ...blogPaths];

  return paths.flatMap(({ path, priority }) =>
    locales.map((locale) => ({
      url: `${SITE_URL}/${locale}${path}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority,
      alternates: {
        languages: Object.fromEntries(
          locales.map((code) => [code, `${SITE_URL}/${code}${path}`]),
        ),
      },
    })),
  );
}
