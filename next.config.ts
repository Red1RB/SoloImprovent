import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    optimizePackageImports: ["framer-motion", "recharts"],
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
  // Required for Prisma on Vercel
  outputFileTracingIncludes: {
    "/*": ["./node_modules/@prisma/client/**", "./node_modules/.prisma/**"],
  },
};

export default nextConfig;
