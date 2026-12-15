/**
 * Run `build` or `dev` with `SKIP_ENV_VALIDATION` to skip env validation. This is especially useful
 * for Docker builds.
 */
import "./src/env.js";

/** @type {import("next").NextConfig} */
const config = {
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
  // Vercel serves the production site on this address as well.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "a-el-key.vercel.app" }],
        destination: "https://www.a-el-key.com/:path*",
        permanent: true,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "courteous-echidna-442.convex.cloud",
      },
      {
        protocol: "https",
        hostname: "kindhearted-roadrunner-585.convex.cloud",
      },
    ],
  },
};

export default config;
