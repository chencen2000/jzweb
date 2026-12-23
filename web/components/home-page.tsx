import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Compass, Gem, Home, Languages, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SearchProvider } from "@/components/search-context";
import { PropertySearch } from "@/components/property-search";
import { Communities, Tours } from "@/components/community-tours";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { CONTACT } from "@/lib/config";
import { GUIDE } from "@/lib/guide-content";
import { homeSearchPath, pagePath } from "@/lib/paths";
import { CONTENT, type Locale } from "@/lib/content";

const serviceIcons = [Home, TrendingUp, Compass, Gem];

function SectionHeading({
  eyebrow,
  title,
  text,
  children,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="mt-4 text-4xl leading-tight sm:text-5xl">{title}</h2>
        <span className="gold-rule mt-6" />
        {text && <p className="mt-6 text-lg text-muted-foreground">{text}</p>}
      </div>
      {children}
    </div>
  );
}

const outlineGold =
  "rounded-none border-gold/60 bg-transparent px-6 text-gold hover:bg-gold/10 hover:text-gold";

export function HomePage({ locale }: { locale: Locale }) {
  const c = CONTENT[locale];

  return (
    <SearchProvider priceError={c.search.priceError} searchPath={homeSearchPath(locale)}>
      <SiteHeader locale={locale} content={c} />
      <main>
        <section className="relative isolate overflow-hidden pt-[4.5rem]">
          <Image
            src="/images/hero-bg.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            className="-z-20 object-cover object-center"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/85 via-ink/80 to-ink" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/70 via-transparent to-transparent" />

          <div className="container-page grid gap-12 pb-16 pt-14 lg:grid-cols-[1.25fr_0.75fr] lg:items-center lg:pt-20">
            <div>
              <p className="eyebrow flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-10 bg-gold" />
                {c.hero.eyebrow}
              </p>
              <h1 className="mt-6 text-5xl leading-[1.05] sm:text-6xl lg:text-7xl">
                <span className="gold-text">{c.search.h1}</span>
              </h1>
              <p className="mt-6 font-serif text-2xl text-foreground/95 sm:text-3xl">
                Jean Zhu <span aria-hidden="true" className="text-gold">|</span>{" "}
                <span className="text-foreground/80">{c.hero.role}</span>
              </p>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-foreground/75 sm:text-lg">
                {c.hero.intro}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-6">
                <Button asChild size="lg" className="h-12 rounded-none px-7">
                  <Link href="#contact">
                    {c.hero.primary} <ArrowUpRight aria-hidden="true" />
                  </Link>
                </Button>
                <Link href="#about" className="text-gold underline-offset-8 hover:underline">
                  {c.hero.secondary} →
                </Link>
              </div>
              <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-2 text-sm text-foreground/70">
                <li className="flex items-center gap-2">
                  <Compass aria-hidden="true" className="size-4 text-gold" /> {c.hero.notes[0]}
                </li>
                <li className="flex items-center gap-2">
                  <Languages aria-hidden="true" className="size-4 text-gold" /> {c.hero.notes[1]}
                </li>
              </ul>
            </div>

            <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
              <div aria-hidden="true" className="absolute -inset-3 rounded-t-full border border-gold/40" />
              <div className="relative aspect-[4/5] overflow-hidden rounded-t-full bg-white">
                <Image
                  src="/images/jean-zhu-hero.webp"
                  alt={c.hero.photoAlt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 30vw, 24rem"
                  className="object-cover object-[50%_12%]"
                />
              </div>
              <div className="absolute -bottom-5 left-1/2 w-[88%] -translate-x-1/2 border border-gold/40 bg-black/85 px-5 py-3 text-center backdrop-blur">
                <strong className="block font-serif text-lg font-medium">Jean Zhu</strong>
                <span className="text-xs tracking-wide text-gold">{c.hero.caption}</span>
              </div>
            </div>
          </div>

          <div className="container-page pb-14">
            <PropertySearch t={c.search} />
          </div>
        </section>

        <section aria-label={c.stats.aria} className="border-y border-gold/20 bg-ink-raised">
          <div className="container-page py-12">
            <dl className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {c.stats.items.map((s) => (
                <div key={s.label} className="border-l border-gold/40 pl-5">
                  <dt className="sr-only">{s.label}</dt>
                  <dd>
                    <span className="gold-text block font-serif text-4xl font-medium sm:text-5xl">
                      {s.value}
                    </span>
                    <span className="mt-2 block text-sm text-muted-foreground">{s.label}</span>
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-8 text-xs text-muted-foreground">{c.stats.note}</p>
          </div>
        </section>

        <section id="services" className="py-24">
          <div className="container-page">
            <SectionHeading eyebrow={c.services.eyebrow} title={c.services.title} text={c.services.intro} />
            <div className="mt-14 grid gap-px bg-gold/20 sm:grid-cols-2 lg:grid-cols-4">
              {c.services.cards.map((card, i) => {
                const Icon = serviceIcons[i];
                return (
                  <article key={card.kicker} className="flex flex-col bg-ink p-8 transition-colors hover:bg-ink-raised">
                    <Icon aria-hidden="true" className="size-8 text-gold" strokeWidth={1.25} />
                    <span className="mt-8 text-xs tracking-[0.25em] text-gold">{card.kicker}</span>
                    <h3 className="mt-3 text-2xl leading-snug">{card.title}</h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{card.text}</p>
                    {(i === 0 || i === 1 || i === 3) && (
                      <Link href={pagePath(locale, i === 0 ? "buyers" : "sellers")} className="mt-6 text-sm text-gold hover:underline">
                        {GUIDE[locale].learnMore} →
                      </Link>
                    )}
                    {card.link && (
                      <a href={`mailto:${CONTACT.email}`} className="mt-6 text-sm text-gold hover:underline">
                        {card.link} →
                      </a>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="communities" className="border-y border-gold/20 bg-ink-raised py-24">
          <div className="container-page">
            <Communities t={c.communities} search={c.search} />
          </div>
        </section>

        <section id="home-tours" className="py-24">
          <div className="container-page">
            <SectionHeading eyebrow={c.tours.eyebrow} title={c.tours.title} text={c.tours.text}>
              <Button asChild variant="outline" className={outlineGold}>
                <a href={CONTACT.youtube} target="_blank" rel="noopener noreferrer">
                  {c.tours.channel} <ArrowUpRight aria-hidden="true" />
                </a>
              </Button>
            </SectionHeading>
            <Tours t={c.tours} />
          </div>
        </section>

        <section id="about" className="border-t border-gold/20 bg-ink-raised py-24">
          <div className="container-page grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div className="relative mx-auto w-full max-w-md">
              <div aria-hidden="true" className="absolute -bottom-4 -right-4 size-full border border-gold/50" />
              <div className="relative aspect-[4/5] overflow-hidden bg-white">
                <Image
                  src="/images/jean-zhu-about.webp"
                  alt={c.about.photoAlt}
                  fill
                  sizes="(min-width: 1024px) 32vw, 28rem"
                  className="object-cover"
                />
              </div>
              <span className="absolute left-0 top-6 -translate-x-3 bg-gold px-3 py-2 text-[0.65rem] font-semibold tracking-[0.2em] text-primary-foreground">
                {c.about.note}
              </span>
            </div>
            <div>
              <p className="eyebrow">{c.about.eyebrow}</p>
              <h2 className="mt-4 text-4xl leading-tight sm:text-5xl">{c.about.title}</h2>
              <span className="gold-rule mt-6" />
              <div className="mt-8 space-y-5 leading-relaxed text-foreground/75">
                {c.about.paragraphs.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
              </div>
              <a
                href={CONTACT.zillow}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-block text-gold underline-offset-8 hover:underline"
              >
                {c.about.link} ↗
              </a>
            </div>
          </div>
        </section>

        <section id="recent-sales" className="py-24">
          <div className="container-page">
            <SectionHeading eyebrow={c.sales.eyebrow} title={c.sales.title} text={c.sales.text}>
              <Button asChild variant="outline" className={outlineGold}>
                <a href={CONTACT.zillow} target="_blank" rel="noopener noreferrer">
                  {c.sales.cta} <ArrowUpRight aria-hidden="true" />
                </a>
              </Button>
            </SectionHeading>
          </div>
        </section>

        <section id="reviews" className="border-t border-gold/20 bg-ink-raised py-24">
          <div className="container-page">
            <SectionHeading eyebrow={c.reviews.eyebrow} title={c.reviews.title} text={c.reviews.text} />
            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {c.reviews.cards.map((r, i) => (
                <article
                  key={r.label}
                  className={`border p-8 ${i === 1 ? "border-gold bg-gold/5" : "border-gold/20 bg-ink"}`}
                >
                  <span aria-hidden="true" className="font-serif text-6xl leading-none text-gold">“</span>
                  <blockquote className="mt-2 font-serif text-xl leading-snug">{r.quote}</blockquote>
                  <p className="mt-6 text-xs tracking-[0.25em] text-gold">{r.label}</p>
                </article>
              ))}
            </div>
            <a
              href={CONTACT.zillow}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 inline-block text-gold underline-offset-8 hover:underline"
            >
              {c.reviews.link} ↗
            </a>
          </div>
        </section>

        <section id="contact" className="relative isolate overflow-hidden py-24">
          <Image src="/images/hero-bg.webp" alt="" fill sizes="100vw" className="-z-20 object-cover" />
          <div className="absolute inset-0 -z-10 bg-black/80" />
          <div className="container-page flex flex-col gap-10 border-y border-gold/40 py-14 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <p className="eyebrow">{c.contact.eyebrow}</p>
              <h2 className="mt-4 text-4xl sm:text-5xl">{c.contact.title}</h2>
              <p className="mt-5 text-lg text-foreground/80">{c.contact.text}</p>
            </div>
            <div className="flex flex-col gap-5 md:items-end">
              <Button asChild size="lg" className="h-12 rounded-none px-7">
                <a href={`mailto:${CONTACT.email}`}>
                  {c.contact.email} <ArrowRight aria-hidden="true" />
                </a>
              </Button>
              <a href={CONTACT.phoneTel} className="gold-text font-serif text-3xl">
                {CONTACT.phoneDisplay}
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter locale={locale} content={c} />
    </SearchProvider>
  );
}
