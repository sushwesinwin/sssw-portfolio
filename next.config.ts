import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // shortcut: Persistent dev caching is disabled; re-enable after freeing disk space.
    turbopackFileSystemCacheForDev: false,
  },
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
