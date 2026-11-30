import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Hostinger's build servers have an old glibc that can't run Next's native
  // compiler, so GitHub Actions builds the site and pushes this self-contained
  // server to the `deploy` branch (see .github/workflows/deploy.yml).
  output: "standalone",
  poweredByHeader: false,
  cacheComponents: true,
  // One canonical host: www serves the same pages, so send it to the bare domain.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.sarikacarepackersandmovers.in" }],
        destination: "https://sarikacarepackersandmovers.in/:path*",
        statusCode: 301,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
        ],
      },
      {
        // AI assistants read these; keep them out of normal search results so
        // they never compete with the real pages.
        source: "/:file(llms.txt|llms-full.txt)",
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
    ];
  },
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
