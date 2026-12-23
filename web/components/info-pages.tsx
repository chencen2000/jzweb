import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { CONTACT } from "@/lib/config";
import { CONTENT, type Locale } from "@/lib/content";
import {
  ADDRESS_LINES,
  HOME_VALUE_WIDGET,
  INFO,
  MAP_URL,
  SOCIAL,
  type PageSlug,
} from "@/lib/pages-content";
import { pagePath } from "@/lib/paths";

export function Shell({
  locale,
  page,
  eyebrow,
  h1,
  children,
}: {
  locale: Locale;
  page: PageSlug;
  eyebrow: string;
  h1: string;
  children: React.ReactNode;
}) {
  const c = CONTENT[locale];
  return (
    <>
      <SiteHeader locale={locale} content={c} page={page} />
      <main className="container-page pb-24 pt-32">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mb-8 mt-3 font-serif text-5xl md:text-6xl">
          <span className="gold-text">{h1}</span>
        </h1>
        {children}
      </main>
      <SiteFooter locale={locale} content={c} />
    </>
  );
}

export function HomeValuePage({ locale }: { locale: Locale }) {
  const t = INFO[locale].homeValue;
  return (
    <Shell locale={locale} page="your-home-value" eyebrow={t.eyebrow} h1={t.h1}>
      <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">{t.intro}</p>
      {/* Third-party CloudCMA widget carried over from the legacy page. */}
      <div className="mt-8 overflow-hidden border border-gold/30 bg-white">
        <iframe
          src={HOME_VALUE_WIDGET}
          title={t.frameTitle}
          loading="lazy"
          className="block h-[900px] w-full"
        />
      </div>
      <p className="mt-4 text-xs text-muted-foreground">{t.note}</p>
      <Button asChild className="mt-8 rounded-none px-6">
        <Link href={pagePath(locale, "contact")}>
          {t.cta} <ArrowRight aria-hidden="true" />
        </Link>
      </Button>
    </Shell>
  );
}

export function AlertsPage({ locale }: { locale: Locale }) {
  const t = INFO[locale].alerts;
  return (
    <Shell locale={locale} page="property-alert" eyebrow={t.eyebrow} h1={t.h1}>
      <div className="max-w-2xl border border-gold/30 bg-ink-raised p-8">
        <p className="text-lg leading-relaxed">{t.body}</p>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <Button asChild className="rounded-none px-6">
            <a href={`mailto:${CONTACT.email}`}>
              <Mail aria-hidden="true" /> {t.email}
            </a>
          </Button>
          <span className="text-muted-foreground">
            {t.callLead}
            <a href={CONTACT.phoneTel} className="text-gold hover:underline">
              {CONTACT.phoneDisplay}
            </a>
            .
          </span>
        </div>
        <Link
          href={pagePath(locale, "home-search")}
          className="mt-8 inline-flex items-center gap-2 text-gold hover:underline"
        >
          {t.search} <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </Shell>
  );
}

export function ContactPage({ locale }: { locale: Locale }) {
  const t = INFO[locale].contact;
  const rows = [
    { icon: MapPin, label: t.address, node: ADDRESS_LINES.map((l) => <span key={l} className="block">{l}</span>) },
    { icon: Phone, label: t.mobile, node: <a className="hover:text-gold" href={CONTACT.phoneTel}>{CONTACT.phoneDisplay}</a> },
    { icon: Mail, label: t.emailLabel, node: <a className="hover:text-gold" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> },
  ];
  return (
    <Shell locale={locale} page="contact" eyebrow={t.eyebrow} h1={t.h1}>
      <div className="grid gap-10 lg:grid-cols-2">
        <section className="border border-gold/30 bg-ink-raised p-8">
          <p className="text-lg text-muted-foreground">{t.lead}</p>
          <p className="mt-4 flex flex-col gap-2 font-serif text-2xl md:text-3xl">
            <a className="text-gold hover:underline" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            <a className="hover:text-gold" href={CONTACT.phoneTel}>{CONTACT.phoneDisplay}</a>
          </p>
          <a
            href={MAP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-1 text-sm text-gold hover:underline"
          >
            {t.map} <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
          <div className="mt-8 flex flex-wrap gap-6 border-t border-gold/20 pt-6 text-sm">
            <span className="text-muted-foreground">{t.social}</span>
            <a className="hover:text-gold" href={SOCIAL.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>
            <a className="hover:text-gold" href={CONTACT.youtube} target="_blank" rel="noopener noreferrer">YouTube</a>
            <a className="hover:text-gold" href={SOCIAL.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
        </section>

        <section className="grid gap-8 sm:grid-cols-[1fr_auto]">
          <div>
            <h2 className="font-serif text-2xl text-gold">{t.infoTitle}</h2>
            <p className="mt-4 text-sm font-semibold leading-relaxed">
              Jean Zhu, CA DRE# 01884244
              <br />
              TopSky Realty Bay Area, CA DRE# 02410586
            </p>
            <dl className="mt-6 grid gap-5">
              {rows.map(({ icon: Icon, label, node }) => (
                <div key={label} className="flex gap-3">
                  <Icon className="mt-1 size-4 shrink-0 text-gold" aria-hidden="true" />
                  <div>
                    <dt className="text-xs uppercase tracking-widest text-muted-foreground">{label}</dt>
                    <dd className="mt-1 font-medium">{node}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h2 className="font-serif text-2xl text-gold">{t.wechatTitle}</h2>
            <Image
              src="/images/wechat-qr.png"
              alt={t.wechatAlt}
              width={480}
              height={479}
              className="mt-4 size-44 border border-gold/40 bg-white p-2"
            />
          </div>
        </section>
      </div>
    </Shell>
  );
}
