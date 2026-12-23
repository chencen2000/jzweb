export type SearchParams = {
  city?: string;
  minPrice?: string;
  maxPrice?: string;
  beds?: string;
  baths?: string;
};

// Only forward public search fields. Navigation stays on the fixed Zillow origin.
// Ported from home-search/fields.js.
export function zillowURL(params: SearchParams): string {
  const city = (params.city || "")
    .trim()
    .replace(/(?:,\s*|\s+)CA$/i, "")
    .trim();
  const slug = city
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  const area = /^\d{5}$/.test(city) ? city : slug ? slug + "-ca" : "ca";
  const filterState: Record<string, Record<string, number>> = {};
  const fields: [keyof SearchParams, string, string][] = [
    ["minPrice", "price", "min"],
    ["maxPrice", "price", "max"],
    ["beds", "beds", "min"],
    ["baths", "baths", "min"],
  ];
  for (const [field, key, bound] of fields) {
    const raw = params[field];
    const value = Number(raw);
    if (raw && Number.isSafeInteger(value) && value >= 0) {
      (filterState[key] ??= {})[bound] = value;
    }
  }
  const url = `https://www.zillow.com/${area}/`;
  if (!Object.keys(filterState).length) return url;
  const usersSearchTerm =
    area === "ca" ? "California" : area === city ? city : `${city}, CA`;
  return (
    url +
    "?searchQueryState=" +
    encodeURIComponent(JSON.stringify({ usersSearchTerm, filterState }))
  );
}
