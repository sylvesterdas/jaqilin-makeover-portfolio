
import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'www.jaqilinmakeover.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: "https",
        hostname: "**.cdninstagram.com",
      },
      {
        protocol: "https",
        hostname: "**.fbcdn.net",
      }
    ],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
  },
  allowedDevOrigins: ['*.cluster-y3k7ko3fang56qzieg3trwgyfg.cloudworkstations.dev'],
  async redirects() {
    return [
      // Printed on the keychain as HTTPS://JAQILINMAKEOVER.COM/REVIEW (sources
      // match case-insensitively). Temporary, so the target can change later.
      // Same link as GOOGLE_REVIEW_URL in src/lib/contact-links.ts, which can't be
      // imported here (its nested import fails to resolve in the config loader).
      {
        source: '/review',
        destination: 'https://g.page/r/CcbK8FZBpXjhEBM/review',
        permanent: false,
      },
    ]
  },
  async rewrites() {
    return [
      {
        source: '/contact',
        destination: '/connect',
      },
      // The card QR encodes HTTPS://JAQILINMAKEOVER.COM/QR in capitals (smaller,
      // easier-to-scan QR). Rewrite, not redirect: Next matches sources
      // case-insensitively, so a /QR -> /qr redirect would loop on /qr.
      {
        source: '/QR',
        destination: '/qr',
      },
    ]
  },
};

export default nextConfig;
