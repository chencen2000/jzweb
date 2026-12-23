import "@/app/globals.css";
import { body, display } from "@/lib/fonts";
import { LOCALE_HTML_LANG, type Locale } from "@/lib/content";

export function RootShell({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <html lang={LOCALE_HTML_LANG[locale]} className={`${display.variable} ${body.variable}`}>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
