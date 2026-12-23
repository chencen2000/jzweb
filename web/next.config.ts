import type { NextConfig } from "next";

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
