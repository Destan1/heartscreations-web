import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export — the app builds to static files that can be hosted
  // anywhere (GitHub Pages, Netlify, Cloudflare, GoDaddy, etc.)
  output: "export",
  images: {
    unoptimized: true,
  },
  // GitHub Pages serves from / when using a custom domain
  trailingSlash: true,
};

export default nextConfig;
