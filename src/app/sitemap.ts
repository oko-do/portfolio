import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { getAllProjects } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  return routing.locales.flatMap((locale) => {
    const home = `https://okodo.work/${locale}`;
    return [
      { url: home },
      ...getAllProjects(locale)
        .filter(({ frontmatter }) => !frontmatter.protected)
        .map(({ slug }) => ({ url: `${home}/cases/${slug}` })),
    ];
  });
}
