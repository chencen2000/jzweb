import Link from "next/link";
import { CONTACT } from "@/lib/config";
import { INFO } from "@/lib/pages-content";
import { pagePath } from "@/lib/paths";
import type { Content, Locale } from "@/lib/content";
import { Brand } from "@/components/site-header";

export function SiteFooter({ locale, content }: { locale: Locale; content: Content }) {
  const f = content.footer;
  const links = INFO[locale].footerLinks;
  const nav = [
    { label: links.homeSearch, href: pagePath(locale, "home-search") },
    { label: links.homeValue, href: pagePath(locale, "your-home-value") },
    { label: links.alerts, href: pagePath(locale, "property-alert") },
    { label: links.contact, href: pagePath(locale, "contact") },
  ];
  return (
    <footer className="border-t border-gold/20 bg-black">
      <div className="container-page flex flex-col gap-8 py-12 md:flex-row md:items-center md:justify-between">
        <Brand locale={locale} label={content.brandAria} />
        <div className="flex flex-col gap-2 text-sm text-muted-foreground md:items-end">
          <a className="hover:text-gold" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          <a className="hover:text-gold" href={CONTACT.phoneTel}>{CONTACT.phoneDisplay}</a>
          <a className="hover:text-gold" href={CONTACT.youtube} target="_blank" rel="noopener noreferrer">
            {f.youtube} ↗
          </a>
        </div>
      </div>
      <nav aria-label={content.nav.label} className="container-page flex flex-wrap gap-x-8 gap-y-2 border-t border-gold/10 py-5 text-sm">
        {nav.map((item) => (
          <Link key={item.href} href={item.href} className="text-muted-foreground hover:text-gold">
            {item.label}
          </Link>
        ))}
      </nav>
      <div className="border-t border-gold/10">
        <div className="container-page flex flex-col gap-2 py-6 text-xs leading-relaxed text-muted-foreground">
          <p>{f.dre}</p>
          <p>{f.equalHousing} {f.rights}</p>
          <p className="text-gold/70">{f.draft}</p>
        </div>
      </div>
    </footer>
  );
}
