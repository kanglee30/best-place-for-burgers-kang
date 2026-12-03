import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cache Components: pages are prerendered by default and anything that
  // needs the request (cookies, searchParams) has to sit behind <Suspense>.
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Every image in the menu API is hosted on Unsplash.
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com", pathname: "/**" },
    ],
  },
  // Tailwind runs as a Turbopack loader, which is why there's no postcss.config.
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
