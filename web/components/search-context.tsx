"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { API_BASE_URL, HOME_SEARCH_URL } from "@/lib/config";
import { zillowURL, type SearchParams } from "@/lib/zillow";

type Availability = "checking" | "up" | "down";

type Ctx = {
  filters: SearchParams;
  setFilter: (key: keyof SearchParams, value: string) => void;
  available: Availability;
  search: (overrides?: Partial<SearchParams>) => Promise<void>;
  tourCommunity: string;
  setTourCommunity: (value: string) => void;
};

const SearchContext = createContext<Ctx | null>(null);

const isLoopback = (host: string) =>
  ["localhost", "127.0.0.1", "[::1]", "::1"].includes(host);

// Mirrors readAPI("?limit=1") in home-search/fields.js and the probe in newpage.js.
async function probeAPI(signal: AbortSignal): Promise<boolean> {
  try {
    const base = new URL(API_BASE_URL);
    // A loopback API is only reachable from a developer's own machine.
    if (isLoopback(base.hostname) && !isLoopback(location.hostname)) return false;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3500);
    signal.addEventListener("abort", () => controller.abort(), { once: true });
    try {
      const response = await fetch(new URL("/api/listings?limit=1", base), {
        signal: controller.signal,
        cache: "no-store",
        headers: { Accept: "application/json" },
      });
      if (!response.ok) return false;
      const data = await response.json();
      return Array.isArray(data.items) && Number.isInteger(data.total);
    } finally {
      clearTimeout(timer);
    }
  } catch {
    return false;
  }
}

export function SearchProvider({
  children,
  priceError,
}: {
  children: ReactNode;
  priceError: string;
}) {
  const [filters, setFilters] = useState<SearchParams>({});
  const [available, setAvailable] = useState<Availability>("checking");
  const [tourCommunity, setTourCommunity] = useState("all");
  const probe = useRef<Promise<boolean> | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    probe.current = probeAPI(controller.signal);
    probe.current.then((ok) => setAvailable(ok ? "up" : "down"));
    return () => controller.abort();
  }, []);

  const setFilter = useCallback(
    (key: keyof SearchParams, value: string) =>
      setFilters((prev) => ({ ...prev, [key]: value })),
    [],
  );

  const search = useCallback(
    async (overrides: Partial<SearchParams> = {}) => {
      const merged: SearchParams = { ...filters, ...overrides };
      const params = Object.fromEntries(
        Object.entries(merged).filter(([, v]) => typeof v === "string" && v.trim()),
      ) as SearchParams;
      if (params.minPrice && params.maxPrice && +params.minPrice > +params.maxPrice) {
        window.alert(priceError);
        return;
      }
      if (available === "down") {
        window.open(zillowURL(params), "_blank", "noopener,noreferrer");
        return;
      }
      // A click during the probe may lose popup permission while waiting.
      if (available === "checking" && !(await probe.current)) {
        window.location.assign(zillowURL(params));
        return;
      }
      const destination = new URL(HOME_SEARCH_URL);
      destination.search = new URLSearchParams(params as Record<string, string>).toString();
      // Mark a user submission in case the API fails between pages.
      destination.hash = "search";
      window.location.assign(destination);
    },
    [available, filters, priceError],
  );

  const value = useMemo(
    () => ({ filters, setFilter, available, search, tourCommunity, setTourCommunity }),
    [filters, setFilter, available, search, tourCommunity],
  );

  return <SearchContext.Provider value={value}>{children}</SearchContext.Provider>;
}

export function useSearch() {
  const ctx = useContext(SearchContext);
  if (!ctx) throw new Error("useSearch must be used inside SearchProvider");
  return ctx;
}
