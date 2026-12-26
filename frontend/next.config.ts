import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["sanity", "next-sanity", "@sanity/vision", "@sanity/image-url", "@sanity/sdk-react", "@sanity/workbench"],
  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion"],
  },
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 86400,
    dangerouslyAllowSVG: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
      {
        protocol: "https",
        hostname: "assets.ganeshshah.com",
      },
      {
        protocol: "https",
        hostname: "ganeshshah.com",
      },
      {
        protocol: "https",
        hostname: "pub-1ccd4de4be1c4425b05bfbbde47ef4e5.r2.dev",
      },
      {
        protocol: "https",
        hostname: "pub-3ecae00ed691451da4b557c40303c0d5.r2.dev",
      },
      {
        protocol: "https",
        hostname: "i.pinimg.com",
      },
      {
        protocol: "https",
        hostname: "www.lbef.org",
      },
      {
        protocol: "https",
        hostname: "svgl.app",
      },
    ],
  },
};

export default nextConfig;
