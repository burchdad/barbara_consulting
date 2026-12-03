import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingRoot: process.cwd(),
  async redirects() {
    return [
      { source: "/capabilities/joint-capability-statement.pdf", destination: "/capabilities/gmts-capability-statement.pdf", permanent: false },
    ];
  },
};

export default nextConfig;
