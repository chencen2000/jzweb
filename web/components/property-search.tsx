"use client";

import { useId } from "react";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useSearch } from "@/components/search-context";
import { CONTACT } from "@/lib/config";
import type { Content } from "@/lib/content";

export const CITIES = [
  "Alameda", "Berkeley", "Danville", "Dublin", "Fremont",
  "Livermore", "Oakland", "Pleasanton", "San Ramon",
];
const PRICES = [500000, 750000, 900000, 1000000, 1250000, 1500000, 2000000, 3000000];
const COUNTS = ["1", "2", "3", "4", "5"];

const selectClass =
  "h-11 w-full rounded-md border border-input bg-ink/60 px-3 text-sm text-foreground outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40";

export function PropertySearch({ t }: { t: Content["search"] }) {
  const { filters, setFilter, available, search } = useSearch();
  const id = useId();
  const reversed =
    filters.minPrice && filters.maxPrice && +filters.minPrice > +filters.maxPrice;

  return (
    <div>
      <form
        role="search"
        aria-label={t.ariaLabel}
        onSubmit={(e) => {
          e.preventDefault();
          void search();
        }}
        className="grid gap-3 border border-gold/30 bg-black/60 p-4 backdrop-blur-md sm:grid-cols-2 lg:grid-cols-[2fr_1.2fr_1.2fr_0.9fr_0.9fr_auto]"
      >
        <Input
          type="search"
          name="city"
          list={`${id}-cities`}
          maxLength={80}
          placeholder={t.city}
          aria-label={t.cityAria}
          value={filters.city ?? ""}
          onChange={(e) => setFilter("city", e.target.value)}
          className="h-11 bg-ink/60 sm:col-span-2 lg:col-span-1"
        />
        <Input
          type="number"
          name="minPrice"
          list={`${id}-prices`}
          min={0}
          max={99999999999}
          inputMode="numeric"
          placeholder={t.min}
          aria-label={t.minAria}
          value={filters.minPrice ?? ""}
          onChange={(e) => setFilter("minPrice", e.target.value)}
          className="h-11 bg-ink/60"
        />
        <Input
          type="number"
          name="maxPrice"
          list={`${id}-prices`}
          min={0}
          max={99999999999}
          inputMode="numeric"
          placeholder={t.max}
          aria-label={t.maxAria}
          aria-invalid={reversed ? true : undefined}
          value={filters.maxPrice ?? ""}
          onChange={(e) => setFilter("maxPrice", e.target.value)}
          className="h-11 bg-ink/60"
        />
        <select
          name="beds"
          aria-label={t.bedsAria}
          value={filters.beds ?? ""}
          onChange={(e) => setFilter("beds", e.target.value)}
          className={selectClass}
        >
          <option value="">{t.beds}</option>
          {COUNTS.map((n) => <option key={n} value={n}>{n}+</option>)}
        </select>
        <select
          name="baths"
          aria-label={t.bathsAria}
          value={filters.baths ?? ""}
          onChange={(e) => setFilter("baths", e.target.value)}
          className={selectClass}
        >
          <option value="">{t.baths}</option>
          {COUNTS.map((n) => <option key={n} value={n}>{n}+</option>)}
        </select>
        <Button type="submit" className="h-11 rounded-md px-6 sm:col-span-2 lg:col-span-1">
          <Search aria-hidden="true" />
          {available === "down" ? t.submitZillow : t.submit}
        </Button>
        <datalist id={`${id}-cities`}>
          {CITIES.map((c) => <option key={c} value={c} />)}
        </datalist>
        <datalist id={`${id}-prices`}>
          {PRICES.map((p) => <option key={p} value={p}>{`$${p.toLocaleString("en-US")}`}</option>)}
        </datalist>
      </form>
      {reversed && (
        <p role="alert" className="mt-2 text-sm text-destructive">{t.priceError}</p>
      )}
      <p className="mt-4 text-sm text-muted-foreground">
        {t.inviteLead}
        <a href={CONTACT.sms} className="text-gold underline-offset-4 hover:underline">
          {t.inviteLink}
        </a>
        {t.inviteTail}
      </p>
    </div>
  );
}
