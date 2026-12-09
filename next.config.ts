import type { NextConfig } from "next";

// The product site (openharness.tech): plain static files, built once and
// served by nginx (see Dockerfile). No server, no database, no sessions.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  poweredByHeader: false,
  turbopack: { root: process.cwd() },
  // Carbon's Sass: its own deprecation warnings are not ours to fix.
  sassOptions: { quietDeps: true, silenceDeprecations: ["import", "global-builtin"] },
};

export default nextConfig;
