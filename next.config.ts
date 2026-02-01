import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // @ts-ignore - Turbopack root config might not be in the type definition yet
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
