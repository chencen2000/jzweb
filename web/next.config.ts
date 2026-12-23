import type { NextConfig } from "next";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://127.0.0.1:18000";
const apiIsLoopback = ["localhost", "127.0.0.1", "[::1]", "::1"].includes(
  new URL(API_BASE_URL).hostname,
);

// Legacy static URLs and the removed-page stubs from the existing site.
const legacyRedirects: [string, string][] = [
  ["/index.html", "/"],
  ["/zh.html", "/zh"],
  ["/zh-hant.html", "/zh-hant"],
  ["/home-search/index.html", "/home-search"],
  ["/home-value", "/your-home-value"],
  ["/sold-homes", "/your-home-value"],
  ["/mortgage-tools", "/contact"],
  ["/setup-property-alerts", "/property-alert"],
  ["/buyers/index.html", "/buyers"],
  ["/why-list-with-jean", "/sellers"],
  ["/why-list-with-jean/index.html", "/sellers"],
  ["/compass-concierge", "/"],
  ["/sample-page", "/"],
];

const nextConfig: NextConfig = {
  // Self-hosted: `next start` or the standalone server (see Dockerfile).
  // `output: "export"` is deliberately not set; see README.md for the static option.
  output: "standalone",
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/**" },
    ],
  },
  async redirects() {
    return legacyRedirects.map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }));
  },
  // Same-origin proxy for a loopback API (local preview / SSH tunnel), so the
  // browser needs no CORS there. Public API hosts are called directly.
  async rewrites() {
    return apiIsLoopback
      ? [{ source: "/api/listings/:path*", destination: `${API_BASE_URL}/api/listings/:path*` }]
      : [];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
