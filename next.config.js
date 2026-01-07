/**
 * Run `build` or `dev` with `SKIP_ENV_VALIDATION` to skip env validation. This is especially useful
 * for Docker builds.
 */
import "./src/env.js";

/** @type {import("next").NextConfig} */
const config = {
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
