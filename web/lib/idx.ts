import { API_BASE_URL } from "@/lib/config";
import type { SearchParams } from "@/lib/zillow";

export const PAGE_SIZE = 6;

export type Listing = {
  ListingKey: string;
  ListPrice?: number | null;
  UnparsedAddress?: string | null;
  City?: string | null;
  StateOrProvince?: string | null;
  BedroomsTotal?: number | null;
  BathroomsTotalInteger?: number | null;
  LivingArea?: number | null;
  LivingAreaUnits?: string | null;
  PropertyType?: string | null;
  ListAgentFullName?: string | null;
  ListOfficeName?: string | null;
  ListAgentEmail?: string | null;
  ModificationTimestamp?: string | null;
  photo?: string | null;
};

export type ListingsResponse = {
  items: Listing[];
  total: number;
  updated?: string | null;
  status?: string;
  local?: boolean;
};

const isLoopback = (host: string) =>
  ["localhost", "127.0.0.1", "[::1]", "::1"].includes(host);

// Ported from readAPI() in home-search/fields.js.
export async function readAPI<T>(path: string, signal: AbortSignal, timeout = 10000): Promise<T> {
  const base = new URL(API_BASE_URL);
  // A loopback API is only reachable from a developer's own machine; the dev
  // server proxies it (see next.config.ts rewrites) so the browser needs no CORS.
  if (isLoopback(base.hostname)) {
    if (!isLoopback(location.hostname)) throw new Error("Local API disabled on public sites");
    base.host = location.host;
    base.protocol = location.protocol;
  }
  const controller = new AbortController();
  const cancel = () => controller.abort();
  const timer = setTimeout(cancel, timeout);
  signal.addEventListener("abort", cancel, { once: true });
  try {
    const response = await fetch(new URL("/api/listings" + path, base), {
      signal: controller.signal,
      cache: "no-store",
      headers: { Accept: "application/json" },
    });
    if (!response.ok) throw new Error(String(response.status));
    return (await response.json()) as T;
  } catch (error) {
    if (controller.signal.aborted && !signal.aborted) throw new Error("Request timed out");
    throw error;
  } finally {
    clearTimeout(timer);
    signal.removeEventListener("abort", cancel);
  }
}

// The API filters by city, maximum price and bedrooms. Apply minimum price and
// bathrooms here, then slice the matches into UI pages (home-search/search.js).
export async function matchingHomes(
  query: URLSearchParams,
  signal: AbortSignal,
): Promise<ListingsResponse> {
  const params = new URLSearchParams(query);
  if (!params.has("minPrice") && !params.has("baths")) {
    return readAPI<ListingsResponse>("?" + params, signal);
  }
  const minPrice = Number(params.get("minPrice"));
  const baths = Number(params.get("baths"));
  const start = Number(params.get("offset"));
  params.delete("minPrice");
  params.delete("baths");
  params.set("limit", "100");
  const matches: Listing[] = [];
  let data: ListingsResponse;
  let received = 0;
  do {
    params.set("offset", String(received));
    data = await readAPI<ListingsResponse>("?" + params, signal);
    if (!data.items.length && received < data.total) throw new Error("Incomplete listings");
    received += data.items.length;
    for (const item of data.items) {
      if (minPrice && !((item.ListPrice ?? NaN) >= minPrice)) continue;
      if (baths && !((item.BathroomsTotalInteger ?? NaN) >= baths)) continue;
      matches.push(item);
    }
  } while (received < data.total);
  return { ...data, total: matches.length, items: matches.slice(start, start + PAGE_SIZE) };
}

export function toSearchParams(params: SearchParams): URLSearchParams {
  const out = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (typeof value === "string" && value.trim()) out.set(key, value.trim());
  }
  return out;
}

// Only same-origin art and https photos are rendered, as in search.js.
export function photoURL(photo?: string | null): string | null {
  if (!photo) return null;
  if (/^\/art\/[012]\.svg$/.test(photo) || photo.startsWith("https://")) return photo;
  return null;
}
