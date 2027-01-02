import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typescript: {
    // !! WARN !!
    // Dangerously allow production builds to successfully complete even if
    // your project has type errors.
    ignoreBuildErrors: true,
  },
  // Disable network interface detection
  experimental: {
    serverActions: {
      bodySizeLimit: '2mb',
    },
  },
} satisfies NextConfig;

export default nextConfig;

// Forcing a new deployment
