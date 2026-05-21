/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // images.domains is deprecated in Next.js 13+ — use remotePatterns only
    remotePatterns: [
      {
        protocol: "https",
        hostname: "dntkaecqbn91f.cloudfront.net",
      },
      {
        protocol: "https",
        hostname: "d3smgio1mi5dqr.cloudfront.net",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "randomuser.me",
      },
      {
        // Dynamic bucket pattern for AWS S3
        protocol: "https",
        hostname: "**.amazonaws.com",
      },
    ],
    formats: ["image/webp", "image/avif"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 31536000, // 1 year cache
    dangerouslyAllowSVG: false,
    unoptimized: false,
  },
  env: {
    AWS_REGION: process.env.NEXT_PUBLIC_AWS_REGION,
    AWS_S3_BUCKET_IMAGES: process.env.NEXT_PUBLIC_AWS_S3_BUCKET_IMAGES,
  },
  // Enable experimental features for better performance
  experimental: {
    optimizeCss: true,
    scrollRestoration: true,
  },
  // Compress responses
  compress: true,
  // Optimize bundle
  webpack: (config, { dev, isServer }) => {
    if (!dev && !isServer) {
      config.optimization.splitChunks.chunks = "all";
    }

    // Fix for Tesseract.js workers in Next.js
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        path: false,
        crypto: false,
      };
    }

    return config;
  },
};

export default nextConfig;
