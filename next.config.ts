import type { NextConfig } from "next";
import { seoRedirects } from "./src/data/seo/triage-decisions";

const nextConfig: NextConfig = {
  turbopack: {
    root: __dirname,
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
  },
  async redirects() {
    return seoRedirects;
  },
};

export default nextConfig;
