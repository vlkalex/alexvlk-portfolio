import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Most visitors come once, so the first page shouldn't wait for a stylesheet.
    inlineCss: true,
  },
};

export default nextConfig;
