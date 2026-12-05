import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  images: {
    unoptimized: false,
  },
  poweredByHeader: false,
  async rewrites() {
    const backend = (
      process.env.BACKEND_API_URL ||
      process.env.NEXT_PUBLIC_API_URL ||
      "http://127.0.0.1:8000"
    ).replace(/\/$/, "");

    return [
      {
        source: "/api/cms/:path*",
        destination: `${backend}/api/v1/:path*`,
      },
      {
        source: "/api/media/:filename",
        destination: `${backend}/uploads/:filename`,
      },
    ];
  },
};

export default nextConfig;
