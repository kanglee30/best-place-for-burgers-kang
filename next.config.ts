import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // cache components: prerendered by default,
  // anything using cookies or searchParams goes in <Suspense>
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // menu API images all on Unsplash
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com", pathname: "/**" },
    ],
  },
  // Tailwind as a Turbopack loader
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
