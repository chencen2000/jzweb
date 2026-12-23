import type { Metadata } from "next";
import { SITE_URL } from "@/lib/config";
import { LOCALE_HTML_LANG, LOCALES, type Locale } from "@/lib/content";
import { GUIDE } from "@/lib/guide-content";
import { INFO, type PageSlug } from "@/lib/pages-content";
import { pagePath } from "@/lib/paths";

type InfoKey = "homeValue" | "alerts" | "contact" | "buyers" | "sellers";

export function infoMetadata(locale: Locale, key: InfoKey, slug: PageSlug): Metadata {
  const t = key === "buyers" || key === "sellers" ? GUIDE[locale][key] : INFO[locale][key];
  const languages: Record<string, string> = Object.fromEntries(
    LOCALES.map((l) => [LOCALE_HTML_LANG[l], pagePath(l, slug)]),
  );
  languages["x-default"] = pagePath("en", slug);
  return {
    metadataBase: new URL(SITE_URL),
    title: t.title,
    description: t.description,
    alternates: { canonical: pagePath(locale, slug), languages },
    robots: { index: false, follow: false },
  };
}
