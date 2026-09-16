import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Pre-generated avif/webp variants exist for the art assets under
    // public/art/ (source-material/optimize_art.py); this makes Next's own
    // optimizer offer avif to browsers that support it instead of only ever
    // falling back to webp, which is its default.
    formats: ["image/avif", "image/webp"],
    // 75 is the default and it tells on the large full-bleed frames.
    // This is an image-led site, so the ones actually carrying it ask
    // for 90 at the call site; both values have to be declared here or
    // the optimizer rejects the request.
    qualities: [75, 90],
  },
};

export default nextConfig;
