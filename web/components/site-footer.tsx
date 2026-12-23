import { CONTACT } from "@/lib/config";
import type { Content, Locale } from "@/lib/content";
import { Brand } from "@/components/site-header";

export function SiteFooter({ locale, content }: { locale: Locale; content: Content }) {
  const f = content.footer;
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
