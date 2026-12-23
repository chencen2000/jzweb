"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { IdxDisclosure } from "@/components/idx-disclosure";
import { CONTACT } from "@/lib/config";
import { PAGE_SIZE, matchingHomes, photoURL, readAPI, toSearchParams, type Listing, type ListingsResponse } from "@/lib/idx";
import type { SearchPageContent } from "@/lib/search-content";
import { zillowURL } from "@/lib/zillow";

const CITIES = [
  "Alameda", "Berkeley", "Danville", "Dublin", "Fremont",
  "Livermore", "Oakland", "Pleasanton", "San Ramon",
];
const COUNTS = ["1", "2", "3", "4", "5"];
const FIELDS = ["city", "minPrice", "maxPrice", "beds", "baths"] as const;
type Field = (typeof FIELDS)[number];
type Form = Record<Field, string>;
const EMPTY: Form = { city: "", minPrice: "", maxPrice: "", beds: "", baths: "" };

const selectClass =
  "h-11 w-full rounded-md border border-input bg-ink/60 px-3 text-sm text-foreground outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40";

type Outcome =
  | { kind: "ready"; data: ListingsResponse }
  | { kind: "waiting" }
  | { kind: "unavailable" };
type State = { kind: "loading" } | Outcome;

function Photo({ item }: { item: Listing }) {
  const url = photoURL(item.photo);
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden bg-ink-raised">
      {url && (
        // Listing photos come from arbitrary MLS hosts, so next/image optimization is not used.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={url}
          alt=""
          referrerPolicy="no-referrer"
          className="size-full object-cover"
          onError={(e) => e.currentTarget.remove()}
        />
      )}
    </div>
  );
}

function Facts({ item, t }: { item: Listing; t: SearchPageContent }) {
  const facts: string[] = [];
  if (item.BedroomsTotal != null) facts.push(`${item.BedroomsTotal} ${t.bd}`);
  if (item.BathroomsTotalInteger != null) facts.push(`${item.BathroomsTotalInteger} ${t.ba}`);
  if (item.LivingArea != null) {
    const units = item.LivingAreaUnits === "Square Feet" ? t.sqft : item.LivingAreaUnits || "";
    facts.push(`${Number(item.LivingArea).toLocaleString(t.numberLocale)} ${units}`.trim());
  }
  return <p className="text-sm text-muted-foreground">{facts.join("  ·  ")}</p>;
}

const currency = new Intl.NumberFormat("en-US", {
  style: "currency", currency: "USD", maximumFractionDigits: 0,
});
const dateFormat = new Intl.DateTimeFormat("en-US", {
  dateStyle: "medium", timeStyle: "long", timeZone: "America/Los_Angeles",
});

export function HomeSearch({ t }: { t: SearchPageContent }) {
  const [form, setForm] = useState<Form>(EMPTY);
  const [active, setActive] = useState<URLSearchParams | null>(null);
  const [sort, setSort] = useState("recent");
  const [offset, setOffset] = useState(0);
  const [result, setResult] = useState<{ key: string; outcome: Outcome } | null>(null);
  const [initialWaiting, setInitialWaiting] = useState(false);
  const [retryKey, setRetryKey] = useState(0);
  const [detail, setDetail] = useState<
    { kind: "loading" } | { kind: "gone" } | { kind: "ready"; item: Listing } | null
  >(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const detailRequest = useRef<AbortController | null>(null);
  const redirectOnFailure = useRef(false);
  const initialised = useRef(false);

  const reversed = !!form.minPrice && !!form.maxPrice && +form.minPrice > +form.maxPrice;
  const requestKey = active ? `${active}|${sort}|${offset}|${retryKey}` : "";
  let state: State = { kind: "loading" };
  if (initialWaiting) state = { kind: "waiting" };
  else if (result && result.key === requestKey) state = result.outcome;
  const unavailable = state.kind === "unavailable";

  // Read the initial filters from the URL once. A "#search" hash marks a
  // submission from the homepage bar so an API failure sends the visitor to Zillow.
  /* eslint-disable react-hooks/set-state-in-effect -- one-time sync from the URL after hydration */
  useEffect(() => {
    if (initialised.current) return;
    initialised.current = true;
    const q = new URLSearchParams(location.search);
    const next = { ...EMPTY };
    for (const f of FIELDS) next[f] = (q.get(f) || "").trim().slice(0, 80);
    if (next.minPrice && next.maxPrice && +next.minPrice > +next.maxPrice) {
      setForm(next);
      setInitialWaiting(true);
      return;
    }
    redirectOnFailure.current = location.hash === "#search";
    setForm(next);
    setActive(toSearchParams(next));
    if (location.hash === "#search") history.replaceState(null, "", location.pathname + location.search);
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  useEffect(() => {
    if (!active) return;
    const controller = new AbortController();
    const params = new URLSearchParams(active);
    params.set("sort", sort);
    params.set("limit", String(PAGE_SIZE));
    params.set("offset", String(offset));
    (async () => {
      try {
        const data = await matchingHomes(params, controller.signal);
        if (!Array.isArray(data.items) || !Number.isInteger(data.total)) {
          throw new Error("Invalid response");
        }
        if (!data.updated) throw new Error("Waiting for sync");
        if (offset && offset >= data.total) {
          setOffset(0);
          return;
        }
        setResult({ key: requestKey, outcome: { kind: "ready", data } });
      } catch (error) {
        if ((error as Error).name === "AbortError") return;
        if ((error as Error).message === "Waiting for sync") {
          setResult({ key: requestKey, outcome: { kind: "waiting" } });
          return;
        }
        setResult({ key: requestKey, outcome: { kind: "unavailable" } });
        if (redirectOnFailure.current) {
          redirectOnFailure.current = false;
          window.location.assign(zillowURL(Object.fromEntries(active)));
        }
      }
    })();
    return () => controller.abort();
  }, [active, sort, offset, retryKey, requestKey]);

  const apply = useCallback((values: Form) => {
    const params = toSearchParams(values);
    const query = params.toString();
    history.replaceState(null, "", location.pathname + (query ? "?" + query : ""));
    setInitialWaiting(false);
    setOffset(0);
    setActive(params);
  }, []);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (reversed) return;
    if (unavailable) {
      window.open(zillowURL(Object.fromEntries(toSearchParams(form))), "_blank", "noopener,noreferrer");
      return;
    }
    redirectOnFailure.current = true;
    apply(form);
  }

  function onReset() {
    setForm(EMPTY);
    setSort("recent");
    redirectOnFailure.current = false;
    apply(EMPTY);
  }

  async function showDetails(key: string) {
    setDetail({ kind: "loading" });
    dialog.current?.showModal();
    detailRequest.current?.abort();
    const controller = new AbortController();
    detailRequest.current = controller;
    try {
      const item = await readAPI<Listing>("/" + encodeURIComponent(key), controller.signal);
      setDetail({ kind: "ready", item });
    } catch (error) {
      if ((error as Error).name === "AbortError") return;
      if ((error as Error).message === "404") {
        setDetail({ kind: "gone" });
      } else {
        dialog.current?.close();
        setResult({ key: requestKey, outcome: { kind: "unavailable" } });
      }
    }
  }

  const data = state.kind === "ready" ? state.data : null;
  const price = (item: Listing) =>
    item.ListPrice == null ? t.priceOnRequest : currency.format(item.ListPrice);
  const address = (item: Listing) =>
    [item.UnparsedAddress, item.City, item.StateOrProvince].filter(Boolean).join(", ") ||
    t.addressWithheld;
  const updated = data?.updated ? dateFormat.format(new Date(data.updated)) : null;
  const pages = data ? Math.max(1, Math.ceil(data.total / PAGE_SIZE)) : 1;

  const field = (name: Field) => ({
    name,
    value: form[name],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      setForm((f) => ({ ...f, [name]: e.target.value })),
  });

  return (
    <>
      {unavailable && (
        <section
          aria-labelledby="maintenance-title"
          className="mb-8 border border-gold/40 bg-ink-raised p-6"
        >
          <h2 id="maintenance-title" role="status" className="font-serif text-2xl text-gold">
            {t.maintenanceTitle}
          </h2>
          <p className="mt-2 text-muted-foreground">{t.maintenanceText}</p>
          <Button
            type="button"
            variant="outline"
            className="mt-4 rounded-none border-gold/50 bg-transparent text-gold hover:bg-gold/10"
            onClick={() => {
              if (reversed) return;
              redirectOnFailure.current = false;
              apply(form);
              setRetryKey((k) => k + 1);
            }}
          >
            {t.retrySite}
          </Button>
        </section>
      )}

      <form
        onSubmit={onSubmit}
        onReset={(e) => {
          e.preventDefault();
          onReset();
        }}
        className="grid gap-4 border border-gold/30 bg-ink-raised p-5 sm:grid-cols-2 lg:grid-cols-[2fr_1.2fr_1.2fr_1fr_1fr]"
      >
        <label className="grid gap-1.5 text-sm text-muted-foreground">
          {t.city}
          <Input
            type="search"
            list="hs-cities"
            maxLength={80}
            placeholder={t.cityPlaceholder}
            className="h-11 bg-ink/60"
            {...field("city")}
          />
          <datalist id="hs-cities">
            {CITIES.map((c) => <option key={c} value={c} />)}
          </datalist>
        </label>
        <label className="grid gap-1.5 text-sm text-muted-foreground">
          {t.minPrice}
          <Input
            type="number"
            min={0}
            max={99999999999}
            inputMode="numeric"
            placeholder={t.anyPrice}
            className="h-11 bg-ink/60"
            {...field("minPrice")}
          />
        </label>
        <label className="grid gap-1.5 text-sm text-muted-foreground">
          {t.maxPrice}
          <Input
            type="number"
            min={0}
            max={99999999999}
            inputMode="numeric"
            placeholder={t.anyPrice}
            aria-invalid={reversed || undefined}
            className="h-11 bg-ink/60"
            {...field("maxPrice")}
          />
        </label>
        <label className="grid gap-1.5 text-sm text-muted-foreground">
          {t.beds}
          <select className={selectClass} {...field("beds")}>
            <option value="">{t.any}</option>
            {COUNTS.map((n) => <option key={n} value={n}>{n}+</option>)}
          </select>
        </label>
        <label className="grid gap-1.5 text-sm text-muted-foreground">
          {t.baths}
          <select className={selectClass} {...field("baths")}>
            <option value="">{t.any}</option>
            {COUNTS.map((n) => <option key={n} value={n}>{n}+</option>)}
          </select>
        </label>
        <div className="flex flex-wrap items-center gap-4 sm:col-span-2 lg:col-span-5">
          <Button type="submit" className="h-11 rounded-md px-6">
            {unavailable ? t.submitZillow : t.submit}
            {unavailable ? <ArrowUpRight aria-hidden="true" /> : <ArrowRight aria-hidden="true" />}
          </Button>
          <button type="reset" className="text-sm text-muted-foreground underline-offset-4 hover:text-gold hover:underline">
            {t.reset}
          </button>
          {reversed && (
            <p role="alert" className="text-sm text-destructive">{t.priceError}</p>
          )}
        </div>
      </form>

      <p className="mt-4 text-sm text-muted-foreground">
        {t.inviteLead}
        <a href={CONTACT.sms} className="text-gold underline-offset-4 hover:underline">{t.inviteLink}</a>
        {t.inviteTail}
      </p>

      {!unavailable && (
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-b border-gold/20 pb-4">
          <h2 role="status" className="font-serif text-2xl">
            {state.kind === "loading" && t.loading}
            {state.kind === "ready" &&
              (state.data.total === 1 ? t.homesOne : t.homesMany.replace("{n}", String(state.data.total)))}
            {state.kind === "waiting" && (reversed ? t.checkPrices : t.waitingTitle)}
          </h2>
          <select
            aria-label={t.sort}
            value={sort}
            onChange={(e) => { setOffset(0); setSort(e.target.value); }}
            className={selectClass + " !w-auto min-w-48"}
          >
            <option value="recent">{t.sortRecent}</option>
            <option value="low">{t.sortLow}</option>
            <option value="high">{t.sortHigh}</option>
          </select>
        </div>
      )}

      {data?.local && (
        <p className="mt-4 inline-block border border-gold/40 px-3 py-1 text-xs tracking-wider text-gold">
          {t.demo}
        </p>
      )}
      {data && data.status !== "ok" && (
        <p role="alert" className="mt-4 text-sm text-muted-foreground">
          {t.staleNotice}{" "}
          <button className="text-gold underline" onClick={() => setRetryKey((k) => k + 1)}>{t.retry}</button>
        </p>
      )}
      {state.kind === "waiting" && !reversed && (
        <p role="alert" className="mt-4 text-sm text-muted-foreground">
          {t.waitingNotice}{" "}
          <button className="text-gold underline" onClick={() => setRetryKey((k) => k + 1)}>{t.retry}</button>
        </p>
      )}
      <noscript>{t.noscript}</noscript>

      {data && (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data.items.length === 0 && (
            <p className="col-span-full text-muted-foreground">{t.noMatches}</p>
          )}
          {data.items.map((item) => (
            <button
              key={item.ListingKey}
              type="button"
              onClick={() => void showDetails(item.ListingKey)}
              className="group flex flex-col border border-gold/20 bg-ink-raised text-left transition-colors hover:border-gold/60"
            >
              <Photo item={item} />
              <span className="flex flex-col gap-1 p-4">
                <strong className="font-serif text-2xl text-gold">{price(item)}</strong>
                <span className="text-sm">{address(item)}</span>
                <Facts item={item} t={t} />
                <span className="mt-2 text-sm text-gold/80 group-hover:text-gold">
                  {t.viewDetails} →
                </span>
              </span>
            </button>
          ))}
        </div>
      )}

      {data && data.total > PAGE_SIZE && (
        <nav className="mt-8 flex items-center justify-center gap-6 text-sm" aria-label="Pages">
          <Button
            variant="outline"
            disabled={offset === 0}
            onClick={() => { setOffset(offset - PAGE_SIZE); scrollTo({ top: 0 }); }}
            className="rounded-none border-gold/40 bg-transparent"
          >
            ← {t.prev}
          </Button>
          <span>
            {t.pageOf.replace("{page}", String(offset / PAGE_SIZE + 1)).replace("{pages}", String(pages))}
          </span>
          <Button
            variant="outline"
            disabled={offset + PAGE_SIZE >= data.total}
            onClick={() => { setOffset(offset + PAGE_SIZE); scrollTo({ top: 0 }); }}
            className="rounded-none border-gold/40 bg-transparent"
          >
            {t.next} →
          </Button>
        </nav>
      )}

      <dialog
        ref={dialog}
        aria-labelledby="detail-title"
        onClose={() => detailRequest.current?.abort()}
        className="m-auto w-[min(92vw,42rem)] border border-gold/40 bg-ink p-0 text-foreground backdrop:bg-black/70"
      >
        <form method="dialog" className="flex justify-end p-2">
          <button aria-label={t.close} autoFocus className="p-2 text-gold hover:text-foreground">
            <X aria-hidden="true" />
          </button>
        </form>
        <article className="px-6 pb-6">
          {detail?.kind === "loading" && (
            <h2 id="detail-title" className="font-serif text-2xl">{t.loadingHome}</h2>
          )}
          {detail?.kind === "gone" && (
            <h2 id="detail-title" className="font-serif text-2xl">{t.gone}</h2>
          )}
          {detail?.kind === "ready" && (
            <div className="grid gap-4">
              <Photo item={detail.item} />
              <h2 id="detail-title" className="font-serif text-3xl text-gold">{price(detail.item)}</h2>
              <p>{address(detail.item)}</p>
              <Facts item={detail.item} t={t} />
              {data?.local && <span className="text-xs tracking-wider text-gold">{t.demo}</span>}
              <p className="text-sm">
                {[detail.item.PropertyType, detail.item.ListingKey].filter(Boolean).join(" · ")}
              </p>
              <p className="text-sm">
                {(() => {
                  const credit = [
                    detail.item.ListAgentFullName,
                    detail.item.ListOfficeName,
                    detail.item.ListAgentEmail,
                  ].filter(Boolean);
                  return credit.length ? t.listedBy + credit.join(" · ") : t.noContact;
                })()}
              </p>
              {detail.item.ModificationTimestamp && (
                <small className="text-muted-foreground">
                  {t.updatedAt}
                  {dateFormat.format(new Date(detail.item.ModificationTimestamp))}
                </small>
              )}
            </div>
          )}
        </article>
      </dialog>

      <IdxDisclosure t={t} updated={unavailable ? null : (updated ?? t.unavailable)} updatedISO={data?.updated} />
    </>
  );
}
