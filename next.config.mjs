import path from "path";
import { fileURLToPath } from "url";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {(phase: string) => import('next').NextConfig} */
export default function nextConfig(phase) {
  return {
    // Isolate dev artifacts so running `next build` never corrupts a running `next dev` CSS/chunk cache
    distDir: phase === PHASE_DEVELOPMENT_SERVER ? ".next-dev" : ".next",
    reactStrictMode: true,
    poweredByHeader: false,
    webpack: (config) => {
      config.resolve.alias["@"] = path.resolve(__dirname, "src");
      return config;
    },
  };
}
