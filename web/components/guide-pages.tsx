import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Shell } from "@/components/info-pages";
import { CONTACT } from "@/lib/config";
import type { Locale } from "@/lib/content";
import { GUIDE } from "@/lib/guide-content";
import { pagePath } from "@/lib/paths";

export function BuyersPage({ locale }: { locale: Locale }) {
  const t = GUIDE[locale].buyers;
  return (
    <Shell locale={locale} page="buyers" eyebrow={t.eyebrow} h1={t.h1}>
      <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">{t.intro}</p>
      <div className="mt-10 grid gap-8 md:grid-cols-2">
        <section className="border border-gold/30 bg-ink-raised p-8">
          <h2 className="font-serif text-2xl text-gold">{t.contactTitle}</h2>
          <p className="mt-5 flex flex-col gap-3 text-lg">
            <a className="inline-flex items-center gap-3 hover:text-gold" href={CONTACT.phoneTel}>
              <Phone className="size-4 text-gold" aria-hidden="true" /> {CONTACT.phoneDisplay}
            </a>
            <a className="inline-flex items-center gap-3 hover:text-gold" href={`mailto:${CONTACT.email}`}>
              <Mail className="size-4 text-gold" aria-hidden="true" /> {CONTACT.email}
            </a>
          </p>
        </section>
        <section className="border border-gold/30 bg-ink-raised p-8">
          <h2 className="font-serif text-2xl text-gold">{t.planTitle}</h2>
          <p className="mt-5 text-muted-foreground">{t.planBody}</p>
          <p className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3">
            <Button asChild className="rounded-none px-6">
              <Link href={pagePath(locale, "home-search")}>
                {t.explore} <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <span className="text-muted-foreground">{t.or}</span>
            <Link href={pagePath(locale, "contact")} className="text-gold hover:underline">
              {t.contact}
            </Link>
          </p>
        </section>
      </div>
    </Shell>
  );
}

export function SellersPage({ locale }: { locale: Locale }) {
  const t = GUIDE[locale].sellers;
  const images = [
    { src: "/images/seller-staging.png", w: 623, h: 521 },
    { src: "/images/seller-print.jpg", w: 1500, h: 594 },
    { src: "/images/seller-social.png", w: 612, h: 594 },
  ];
  const sectionImage = [images[0], null, images[1], images[2]];
  return (
    <Shell locale={locale} page="sellers" eyebrow={t.eyebrow} h1={t.h1}>
      <div className="grid gap-12 lg:grid-cols-[minmax(0,22rem)_1fr]">
        <Image
          src="/images/seller-portrait.webp"
          alt={t.portraitAlt}
          width={1200}
          height={1800}
          priority
          sizes="(min-width: 1024px) 352px, 100vw"
          className="h-auto w-full max-w-sm border border-gold/30"
        />
        <div>
          <p className="text-lg leading-relaxed text-muted-foreground">{t.intro}</p>
          <p className="mt-8">{t.planLead}</p>
          <ul className="mt-4 grid gap-3">
            {t.plan.map((item) => (
              <li key={item} className="flex gap-3">
                <Check className="mt-1 size-4 shrink-0 text-gold" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-muted-foreground">{t.contactTerms}</p>
          <div className="mt-10 border-t border-gold/20 pt-8">
            <p className="text-muted-foreground">{t.stagingLead}</p>
            <p className="mt-4">{t.examplesLead}</p>
            <ul className="mt-3 grid gap-2">
              {t.examples.map((e) => (
                <li key={e.href}>
                  <a href={e.href} target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">
                    {e.label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-muted-foreground">{t.prepTerms}</p>
          </div>
        </div>
      </div>

      <div className="mt-20 grid gap-16">
        {t.sections.map((s, i) => {
          const img = sectionImage[i];
          const alt = t.imageAlts[[0, -1, 1, 2][i]] ?? "";
          return (
            <section key={s.title} className="grid items-center gap-8 md:grid-cols-2">
              <div className={i % 2 ? "md:order-2" : undefined}>
                <h2 className="font-serif text-3xl text-gold">{s.title}</h2>
                <p className="mt-4 leading-relaxed text-muted-foreground">{s.body}</p>
                {i === 1 && (
                  <a
                    href={CONTACT.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-block text-gold hover:underline"
                  >
                    {t.videoCta} →
                  </a>
                )}
              </div>
              {img && (
                <Image
                  src={img.src}
                  alt={alt}
                  width={img.w}
                  height={img.h}
                  sizes="(min-width: 768px) 560px, 100vw"
                  className="h-auto w-full border border-gold/30"
                />
              )}
            </section>
          );
        })}
      </div>

      <Button asChild className="mt-16 rounded-none px-6">
        <Link href={pagePath(locale, "contact")}>
          {t.contactCta} <ArrowRight aria-hidden="true" />
        </Link>
      </Button>
    </Shell>
  );
}
