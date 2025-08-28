import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  distDir: 'build',
  images: {
    formats: ['image/avif', 'image/webp',],
    deviceSizes: [360, 414, 640, 768, 1024, 1280, 1536],
    imageSizes: [160, 280, 320, 480, 600, 800, 1200],
    minimumCacheTTL: 60 * 60 * 24 * 365, 

    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'd2vwvwqb5i5vtf.cloudfront.net',
      },
      {
        protocol: 'https',
        hostname: 'img.youtube.com',
      },
      {
        protocol: 'https',
        hostname: 'orlando.tablacuisine.com',
      },
      {
        protocol: 'https',
        hostname: 'www.facebook.com',
      },
      {
        protocol: 'https',
        hostname: 'api.tablacuisine.com',
      },
      {
        protocol: 'https',
        hostname: 'tabla-cuisine.s3.us-east-2.amazonaws.com',
      },
    ],
  },
  async rewrites() {
    return [
      {
        source: "/ingest/static/:path*",
        destination: "https://us-assets.i.posthog.com/static/:path*",
      },
      {
        source: "/ingest/:path*",
        destination: "https://us.i.posthog.com/:path*",
      },
      {
        source: "/ingest/decide",
        destination: "https://us.i.posthog.com/decide",
      },
    ];
  },
  skipTrailingSlashRedirect: true,
};

export default nextConfig;
