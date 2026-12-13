import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Room for a 3 MB attachment. Vercel itself stops at 4.5 MB.
    serverActions: { bodySizeLimit: "4mb" },
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
};

export default nextConfig;
