import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [{
      source: "/:path*",
      has: [{ type: "host", value: "reidpoole\\.com" }],
      destination: "https://www.reidpoole.com/:path*",
      permanent: true,
    }];
  },
};

export default nextConfig;
