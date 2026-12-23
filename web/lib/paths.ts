import type { Locale } from "@/lib/content";
import { LOCALE_PATH } from "@/lib/content";

export const HOME_SEARCH_SLUG = "home-search";

export function homeSearchPath(locale: Locale): string {
  const base = LOCALE_PATH[locale];
  return base === "/" ? `/${HOME_SEARCH_SLUG}` : `${base}/${HOME_SEARCH_SLUG}`;
}
