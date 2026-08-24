import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Pre-generated avif/webp variants exist for the art assets under
    // public/art/ (source-material/optimize_art.py); this makes Next's own
    // optimizer offer avif to browsers that support it instead of only ever
    // falling back to webp, which is its default.
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
