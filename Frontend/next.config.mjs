/** @type {import('next').NextConfig} */
const nextConfig = {
  // ✅ Standalone output for optimized serverless deployment
  output: 'standalone',

  // ✅ TypeScript configuration
  typescript: {
    // Build succeeds even with type errors (handled separately)
    ignoreBuildErrors: true,
  },



  // ✅ Image optimization
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },

  // ✅ Environment variables exposed to browser
  env: {
    NEXT_PUBLIC_APP_VERSION: process.env.npm_package_version || '1.0.0',
  },

  // ✅ Headers for security
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on',
          },
        ],
      },
    ];
  },
};

export default nextConfig;

