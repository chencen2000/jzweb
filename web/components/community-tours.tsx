"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSearch } from "@/components/search-context";
import { CITIES } from "@/components/property-search";
import { CONTACT } from "@/lib/config";
import type { Content } from "@/lib/content";

const FEATURED = ["Fremont", "Livermore", "Danville", "Pleasanton", "Dublin", "San Ramon"];

export function Communities({
  t,
  search,
}: {
  t: Content["communities"];
  search: Content["search"];
}) {
  const { available, search: run, setTourCommunity } = useSearch();
  const scrollToTours = () =>
    document.getElementById("home-tours")?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
      <div>
        <p className="eyebrow">{t.eyebrow}</p>
        <h2 className="mt-4 text-4xl sm:text-5xl">{t.title}</h2>
        <span className="gold-rule mt-6" />
        <p className="mt-6 max-w-md text-muted-foreground">
          {t.before}
          {available === "down" && t.onZillow}
          {t.after}
        </p>
        <Button asChild variant="outline" className="mt-8 rounded-none border-gold/60 bg-transparent px-6 text-gold hover:bg-gold/10">
          <Link href="#home-tours">
            {t.cta} <ArrowRight aria-hidden="true" />
          </Link>
        </Button>
      </div>
      <div role="group" aria-label={t.listAria}>
        <div className="grid grid-cols-2 gap-3">
          {FEATURED.filter((c) => CITIES.includes(c)).map((city) => (
            <button
              key={city}
              type="button"
              onClick={() => void run({ city })}
              className="group flex items-center justify-between border border-gold/25 bg-ink-raised px-5 py-4 text-left font-serif text-xl transition-colors hover:border-gold hover:text-gold"
            >
              {city}
              <ArrowUpRight aria-hidden="true" className="size-4 text-gold/60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => {
            setTourCommunity("all");
            scrollToTours();
          }}
          className="mt-3 flex w-full items-center justify-between border border-gold bg-gold/10 px-5 py-4 text-gold transition-colors hover:bg-gold/20"
        >
          {t.all} <ArrowRight aria-hidden="true" className="size-4" />
        </button>
        <p className="mt-5 text-sm text-muted-foreground">
          {search.inviteLead}
          <a href={CONTACT.sms} className="text-gold underline-offset-4 hover:underline">{search.inviteLink}</a>
          {search.inviteTail}
        </p>
      </div>
    </div>
  );
}

export function Tours({ t }: { t: Content["tours"] }) {
  const { tourCommunity, setTourCommunity } = useSearch();
  const shown = t.items.filter((i) => tourCommunity === "all" || i.community === tourCommunity);
  const status =
    tourCommunity === "all"
      ? t.statusAll.replace("{n}", String(shown.length))
      : shown.length === 0
        ? t.statusNone.replace("{c}", tourCommunity)
        : (shown.length === 1 ? t.statusOne : t.statusSome)
            .replace("{n}", String(shown.length))
            .replace("{c}", tourCommunity);

  return (
    <>
      <form
        onSubmit={(e) => e.preventDefault()}
        className="mt-10 flex flex-col gap-4 border border-gold/25 bg-ink-raised p-5 sm:flex-row sm:items-center"
      >
        <div className="flex-1">
          <p className="font-serif text-xl">{t.searchTitle}</p>
          <p className="text-sm text-muted-foreground">{t.searchSub}</p>
        </div>
        <label className="flex flex-col gap-1 text-xs tracking-[0.2em] text-gold sm:w-72">
          {t.field}
          <select
            aria-label={t.selectAria}
            value={tourCommunity}
            onChange={(e) => setTourCommunity(e.target.value)}
            className="h-11 rounded-md border border-input bg-ink px-3 text-sm tracking-normal text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
          >
            <option value="all">{t.allCommunities}</option>
            {["San Ramon", "Danville", "Dublin", "Pleasanton", "Livermore", "Fremont"].map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </label>
      </form>

      <p role="status" aria-live="polite" className="mt-6 min-h-6 text-sm text-muted-foreground">
        {tourCommunity !== "all" && status}
      </p>

      {shown.length > 0 ? (
        <div className="mt-4 grid gap-6 md:grid-cols-3">
          {shown.map((item) => (
            <a
              key={item.id}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group block overflow-hidden border border-gold/20 bg-ink-raised transition-colors hover:border-gold/70"
            >
              <span className="relative block aspect-video overflow-hidden">
                <Image
                  src={`https://i.ytimg.com/vi/${item.id}/hqdefault.jpg`}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <span aria-hidden="true" className="absolute left-1/2 top-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-gold bg-black/50 text-gold">
                  <Play className="size-5 fill-current" />
                </span>
                <span className="absolute left-3 top-3 bg-gold px-2 py-1 text-[0.65rem] font-semibold tracking-[0.2em] text-primary-foreground">
                  {item.community.toUpperCase()}
                </span>
              </span>
              <span className="block p-5">
                <strong className="block font-serif text-lg font-medium">{item.title}</strong>
                <span className="mt-1 block text-sm text-muted-foreground">
                  {item.desc} <span aria-hidden="true" className="text-gold">↗</span>
                </span>
              </span>
            </a>
          ))}
        </div>
      ) : (
        <div className="mt-4 border border-dashed border-gold/30 p-10 text-center">
          <h3 className="text-2xl">{t.emptyTitle}</h3>
          <p className="mt-2 text-muted-foreground">{t.emptyText}</p>
          <Link href="#contact" className="mt-4 inline-block text-gold hover:underline">
            {t.emptyCta} →
          </Link>
        </div>
      )}
    </>
  );
}
