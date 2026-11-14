import type { NextConfig } from "next";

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

export default nextConfig;