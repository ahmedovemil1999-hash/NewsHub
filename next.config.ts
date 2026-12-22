import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  cacheLife: {
    newsCatalog: {
      stale: 120,
      revalidate: 300,
      expire: 3600,
    },
    featuredNews: {
      stale: 60,
      revalidate: 180,
      expire: 1800,
    },
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "dummyjson.com",
      },
    ],
  },
};

export default nextConfig;