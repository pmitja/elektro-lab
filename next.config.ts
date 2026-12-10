import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/storitve", destination: "/#storitve", permanent: true },
      { source: "/reference", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;
