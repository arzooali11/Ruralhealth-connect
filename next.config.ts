import type {NextConfig} from 'next';
// To install 'next-intl', run:
// npm install next-intl

import createWithIntlPlugin from 'next-intl/plugin';

const withIntl = createWithIntlPlugin();

const nextConfig: NextConfig = {
  /* config options here */
  outputFileTracingRoot: process.cwd(),
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'storage.googleapis.com', 
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default withIntl(nextConfig);
