import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  agentRules: false,
  images: {
    qualities: [75, 90, 95],
  },
  async redirects() {
    return [
      ...["ec230sxiii", "ec650sxiii"].map((slug) => ({
        source: "/machines/" + slug,
        destination: "/machines",
        permanent: true,
      })),
      {
        source: "/machines/ec85sxiii",
        destination: "/machines",
        permanent: false,
      },
    ];
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "globals.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
