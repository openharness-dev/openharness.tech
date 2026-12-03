import type { NextConfig } from "next";

// The product site (openharness.tech): plain static files, built once and
// served by nginx (see Dockerfile). No server, no database, no sessions.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  poweredByHeader: false,
  turbopack: { root: process.cwd() },
};

export default nextConfig;
