/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: [
      `${process.env.NEXT_PUBLIC_AWS_S3_BUCKET_IMAGES}.s3.${process.env.NEXT_PUBLIC_AWS_REGION}.amazonaws.com`,
      "your-bucket-name.s3.ap-south-1.amazonaws.com", // Replace with actual bucket
      "images.unsplash.com",
      "randomuser.me",
      "d3smgio1mi5dqr.cloudfront.net", // <-- Add this line
    ],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "dntkaecqbn91f.cloudfront.net",
      },
      {
        protocol: "https",
        hostname: "d3smgio1mi5dqr.cloudfront.net",
      },
    ],
    formats: ["image/webp", "image/avif"], // Enable modern formats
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
  // Enable static optimization
  swcMinify: true,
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
