import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Hostinger's build servers have an old glibc that can't run Next's native
  // compiler, so GitHub Actions builds the site and pushes this self-contained
  // server to the `deploy` branch (see .github/workflows/deploy.yml).
  output: "standalone",
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Placeholder stock photos come from Unsplash until real Sarika Care photos are shot.
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com", pathname: "/**" },
    ],
    formats: ["image/avif", "image/webp"],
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
