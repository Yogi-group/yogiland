import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        hostname: "localhost",
        pathname: "*/**",
        protocol: "http",
        port: "3000",
      },
      {
        hostname: "server-production-5b3b.up.railway.app",
        pathname: "*/**",
        protocol: "https",
      },
    ],
  },
};

export default nextConfig;
