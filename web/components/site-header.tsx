"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { LEGACY_BASE_URL } from "@/lib/config";
import {
  LOCALES,
  LOCALE_HTML_LANG,
  LOCALE_LABEL,
  LOCALE_PATH,
  type Content,
  type Locale,
} from "@/lib/content";
import { homeSearchPath } from "@/lib/paths";
import { cn } from "@/lib/utils";

export type PageKey = "home" | "search";

export function Brand({ locale, label }: { locale: Locale; label: string }) {
  return (
    <Link href={LOCALE_PATH[locale]} aria-label={label} className="flex items-center gap-3">
      <span
        aria-hidden="true"
        className="grid size-10 place-items-center rounded-full border border-gold/70 font-serif text-base font-semibold text-gold"
      >
        JZ
      </span>
      <span className="flex flex-col leading-tight">
        <span className="font-serif text-lg font-semibold tracking-[0.18em]">JEAN ZHU</span>
        <span className="text-[0.6rem] tracking-[0.28em] text-gold">TOPSKY REALTY BAY AREA</span>
      </span>
    </Link>
  );
}

function navItems(locale: Locale, nav: Content["nav"]) {
  const home = LOCALE_PATH[locale];
  return [
    { label: nav.home, href: home },
    { label: nav.homeSearch, href: homeSearchPath(locale) },
    { label: nav.buyers, href: `${LEGACY_BASE_URL}/buyers/` },
    { label: nav.sellers, href: `${LEGACY_BASE_URL}/sellers/` },
    { label: nav.testimonials, href: `${home}#reviews` },
    { label: nav.videos, href: `${home}#home-tours` },
    { label: nav.contact, href: `${home}#contact` },
  ];
}

function LanguageSwitch({
  locale,
  page,
  label,
  className,
}: {
  locale: Locale;
  page: PageKey;
  label: string;
  className?: string;
}) {
  return (
    <div role="group" aria-label={label} className={cn("flex items-center text-xs", className)}>
      {LOCALES.map((code, i) => (
        <span key={code} className="flex items-center">
          {i > 0 && <span aria-hidden="true" className="mx-1 text-gold/40">/</span>}
          <Link
            href={page === "search" ? homeSearchPath(code) : LOCALE_PATH[code]}
            lang={LOCALE_HTML_LANG[code]}
            hrefLang={LOCALE_HTML_LANG[code]}
            aria-current={code === locale ? "true" : undefined}
            className={cn(
              "px-1.5 py-1 tracking-wider transition-colors hover:text-gold",
              code === locale ? "text-gold" : "text-muted-foreground",
            )}
          >
            {LOCALE_LABEL[code]}
          </Link>
        </span>
      ))}
    </div>
  );
}

export function SiteHeader({
  locale,
  content,
  page = "home",
}: {
  locale: Locale;
  content: Content;
  page?: PageKey;
}) {
  const items = navItems(locale, content.nav);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-gold/15 bg-ink/80 backdrop-blur-md">
      <div className="container-page flex h-[4.5rem] items-center justify-between gap-6">
        <Brand locale={locale} label={content.brandAria} />

        <nav aria-label={content.nav.label} className="hidden items-center gap-6 xl:flex">
          {items.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-sm tracking-wide text-foreground/85 transition-colors hover:text-gold"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <LanguageSwitch locale={locale} page={page} label={content.nav.language} className="hidden sm:flex" />
          <Button asChild size="sm" className="hidden rounded-none px-5 md:inline-flex">
            <Link href={`${LOCALE_PATH[locale]}#contact`}>{content.nav.cta}</Link>
          </Button>
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                aria-label={content.nav.open}
                className="border-gold/40 bg-transparent text-gold hover:bg-gold/10 xl:hidden"
              >
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[85vw] max-w-sm border-gold/20 bg-ink">
              <SheetTitle className="sr-only">{content.nav.label}</SheetTitle>
              <nav aria-label={content.nav.label} className="mt-14 flex flex-col px-6">
                {items.map((item) => (
                  <SheetClose asChild key={item.label}>
                    <Link
                      href={item.href}
                      className="border-b border-gold/10 py-4 font-serif text-2xl transition-colors hover:text-gold"
                    >
                      {item.label}
                    </Link>
                  </SheetClose>
                ))}
              </nav>
              <LanguageSwitch locale={locale} page={page} label={content.nav.language} className="px-5 pt-6" />
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
