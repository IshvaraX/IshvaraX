import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

const nextConfig: NextConfig = {
  reactStrictMode: false,
  compress: true,
  poweredByHeader: false,
  images: {
    unoptimized: true,
  },
  experimental: {
    optimizePackageImports: ["react-icons", "react-icons/md", "react-icons/fa6", "react-icons/si"],
  },
};

initOpenNextCloudflareForDev();

export default nextConfig;