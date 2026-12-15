/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    return [{
      source: '/:path*',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      ],
    }];
  },
  async redirects() {
    return [
      {
        // plan.californiamailer.com is attached to this project on Vercel;
        // send every request on that host to the in-repo planner at /plan.
        source: '/:path*',
        has: [{ type: 'host', value: 'plan.californiamailer.com' }],
        destination: 'https://californiamailer.com/plan',
        permanent: true,
      },
      {
        source: '/home',
        destination: '/',
        permanent: true,
      },
      {
        source: '/blog/best-direct-mail-monterey-county',
        destination: '/services',
        permanent: true,
      },
    ];
  },
  reactStrictMode: true,
  
  // Optimize CSS
  experimental: {
    optimizeCss: true,
  },
  
  // Improve JavaScript output
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
};

module.exports = nextConfig;
