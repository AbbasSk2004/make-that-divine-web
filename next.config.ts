import path from "node:path";

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // A stray package-lock.json in the user profile directory makes Next.js infer
  // the wrong workspace root. Pin it to this project so module resolution and
  // build file tracing stay correct.
  turbopack: {
    root: __dirname,
  },
  outputFileTracingRoot: path.join(__dirname),
  images: {
    remotePatterns: [
      // Cloudinary-hosted uploads from the admin dashboard.
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/**",
      },
      // Placeholder imagery used by the seeded content.
      {
        protocol: "https",
        hostname: "picsum.photos",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
