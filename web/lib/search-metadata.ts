import type { Metadata } from "next";
import { SITE_URL } from "@/lib/config";
import { LOCALE_HTML_LANG, LOCALES, type Locale } from "@/lib/content";
import { homeSearchPath } from "@/lib/paths";
import { SEARCH_CONTENT } from "@/lib/search-content";

export function searchMetadata(locale: Locale): Metadata {
  const t = SEARCH_CONTENT[locale];
  const languages: Record<string, string> = Object.fromEntries(
    LOCALES.map((l) => [LOCALE_HTML_LANG[l], homeSearchPath(l)]),
  );
  languages["x-default"] = homeSearchPath("en");
  return {
    metadataBase: new URL(SITE_URL),
    title: t.title,
    description: t.description,
    alternates: { canonical: homeSearchPath(locale), languages },
    robots: { index: false, follow: false },
  };
}
