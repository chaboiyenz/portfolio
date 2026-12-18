import type { NextConfig } from 'next';

// The site is one scrolling page; the old routes land on their sections.
const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: '/work', destination: '/#work', permanent: true },
      { source: '/experience', destination: '/#career', permanent: true },
      { source: '/contact', destination: '/#contact', permanent: true },
    ]
  },
};

export default nextConfig;
