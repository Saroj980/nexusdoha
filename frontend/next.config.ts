import type { NextConfig } from "next";

const backendUrlStr = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:8000';
const remotePatterns = [];

try {
  const backendUrl = new URL(backendUrlStr);
  remotePatterns.push({
    protocol: backendUrl.protocol.replace(':', '') as 'http' | 'https',
    hostname: backendUrl.hostname,
    port: backendUrl.port || '',
    pathname: '/**',
  });
} catch (e) {
  remotePatterns.push({
    protocol: 'http' as const,
    hostname: 'localhost',
    port: '8000',
    pathname: '/**',
  });
}

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      ...remotePatterns,
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      }
    ],
  },
};

export default nextConfig;
