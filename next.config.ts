import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */

  images: {
    remotePatterns: [
      new URL("https://pedantic-elion-l6oabgj46.storage.c2.liara.space/**"),
    ],
  },

  typescript: {
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
