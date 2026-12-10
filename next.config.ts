import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/storitve", destination: "/#storitve", permanent: true },
      { source: "/reference", destination: "/", permanent: false },
      // Services no longer offered.
      { source: "/storitve/polnilnice", destination: "/storitve/elektroinstalacije", permanent: true },
      { source: "/storitve/meritve", destination: "/storitve/elektroinstalacije", permanent: true },
    ];
  },
};

export default nextConfig;
