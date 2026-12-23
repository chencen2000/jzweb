import Image from "next/image";
import type { SearchPageContent } from "@/lib/search-content";

// Bay East / CCAR / bridgeMLS IDX attribution. Text is carried over verbatim from
// home-search/index.html and must stay in English.
export function IdxDisclosure({
  t,
  updated,
  updatedISO,
}: {
  t: SearchPageContent;
  updated: string | null;
  updatedISO?: string | null;
}) {
  return (
    <div className="mt-16 flex flex-col items-center gap-4 border-t border-gold/20 pt-10 text-center text-xs leading-relaxed text-muted-foreground">
      <Image
        src="/images/bay-east-idx-logo.jpg"
        alt={t.idxLogoAlt}
        width={750}
        height={565}
        className="h-auto w-40 rounded-sm"
      />
      <p className="font-medium text-foreground/80">
        TopSky Realty Bay Area, CA DRE# 02410586 · Jean Zhu, CA DRE# 01884244
      </p>
      <p lang="en" className="max-w-3xl">
        {t.idxBody}
        {updated && (
          <span lang="" className="block pt-2">
            {t.idxUpdated} <time dateTime={updatedISO ?? undefined}>{updated}</time>
          </span>
        )}
      </p>
    </div>
  );
}
