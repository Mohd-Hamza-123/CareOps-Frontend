import { env } from "@/env";
import type { NextConfig } from "next";
const API_URL = env.API_URL;
const nextConfig: NextConfig = {
  /* config options here */
    async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${API_URL}/:path*`,
      },
    ];
  },
};

export default nextConfig;
