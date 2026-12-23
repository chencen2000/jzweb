import type { Metadata } from "next";
import { SITE_URL } from "@/lib/config";
import { CONTENT, LOCALE_HTML_LANG, LOCALE_PATH, LOCALES, type Locale } from "@/lib/content";

export function localeMetadata(locale: Locale): Metadata {
  const c = CONTENT[locale];
  const languages: Record<string, string> = Object.fromEntries(
    LOCALES.map((l) => [LOCALE_HTML_LANG[l], LOCALE_PATH[l]]),
  );
  languages["x-default"] = LOCALE_PATH.en;
  return {
    metadataBase: new URL(SITE_URL),
    title: c.title,
    description: c.description,
    alternates: { canonical: LOCALE_PATH[locale], languages },
    openGraph: {
      title: c.title,
      description: c.description,
      url: LOCALE_PATH[locale],
      locale: c.ogLocale,
      type: "website",
      images: [{ url: "/images/jean-zhu-hero.webp", alt: c.hero.photoAlt }],
    },
    // Design draft: keep it out of search indexes until the user decides to switch over.
    robots: { index: false, follow: false },
  };
}
