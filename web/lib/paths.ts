import type { Locale } from "@/lib/content";
import { LOCALE_PATH } from "@/lib/content";
import type { PageSlug } from "@/lib/pages-content";

export const HOME_SEARCH_SLUG = "home-search" as const;

export function pagePath(locale: Locale, slug: PageSlug): string {
  const base = LOCALE_PATH[locale];
  if (!slug) return base;
  return base === "/" ? `/${slug}` : `${base}/${slug}`;
}

export function homeSearchPath(locale: Locale): string {
  return pagePath(locale, HOME_SEARCH_SLUG);
}
