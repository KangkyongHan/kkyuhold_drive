import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    const rawApiUrl = process.env.NEXT_PUBLIC_API_URL || '';
    const apiDestination =
      rawApiUrl && rawApiUrl.startsWith('http')
        ? (() => {
            const cleanUrl = rawApiUrl.replace(/\/+$/, '');
            return cleanUrl.endsWith('/api') ? `${cleanUrl}/:path*` : `${cleanUrl}/api/:path*`;
          })()
        : 'http://127.0.0.1:4000/api/:path*';

    return [
      {
        source: '/toeic',
        destination: '/toeic/index.html',
      },
      {
        source: '/toeic/',
        destination: '/toeic/index.html',
      },
      {
        source: '/api/:path*',
        destination: apiDestination,
      },
    ];
  },
  experimental: {
    serverActions: {
      allowedOrigins: ['*.loca.lt', '*.trycloudflare.com', 'localhost:4001', '127.0.0.1:4001'],
    },
  },
  allowedDevOrigins: ['*.loca.lt', '*.trycloudflare.com', 'localhost:4001', '127.0.0.1:4001'],
};

export default nextConfig;
