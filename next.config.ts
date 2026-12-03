import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // cache components: prerendered by default,
  // anything using cookies or searchParams goes in <Suspense>
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // menu images all on Unsplash, their CDN resizes them
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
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
