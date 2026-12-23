import type { NextConfig } from "next";

const production = process.env.NODE_ENV === "production";
const backendUrl = new URL(
  process.env.NEXT_PUBLIC_BACKEND_URL ??
    (production ? "https://ps.sifatbuilds.dev" : "http://localhost:5000"),
).origin;

const nextConfig: NextConfig = {
  async rewrites() {
    return [{ source: "/backend/:path*", destination: `${backendUrl}/:path*` }];
  },
  cacheComponents: true,
  partialPrefetching: true,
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
