import { HomeSearch } from "@/components/home-search";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { CONTENT, type Locale } from "@/lib/content";
import { SEARCH_CONTENT } from "@/lib/search-content";

export function HomeSearchPage({ locale }: { locale: Locale }) {
  const c = CONTENT[locale];
  const t = SEARCH_CONTENT[locale];
  return (
    <>
      <SiteHeader locale={locale} content={c} page="home-search" />
      <main className="container-page pb-20 pt-32">
        <p className="eyebrow">{t.eyebrow}</p>
        <h1 className="mb-8 mt-3 font-serif text-5xl md:text-6xl">
          <span className="gold-text">{t.h1}</span>
        </h1>
        <HomeSearch t={t} />
      </main>
      <SiteFooter locale={locale} content={c} />
    </>
  );
}
