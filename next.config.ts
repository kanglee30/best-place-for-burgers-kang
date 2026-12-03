import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cache Components ~ pages are prerendered by default and anything that
  // needs the request (cookies, searchParams) has to sit behind <Suspense>.
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com", pathname: "/**" },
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
