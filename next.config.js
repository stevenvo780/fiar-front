/** @type {import('next').NextConfig} */
require('dotenv').config()
module.exports = {
  images: {
    unoptimized: true,
    domains: ['firebasestorage.googleapis.com', 'static.vecteezy.com', 'storage.googleapis.com'],
  },
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'fiar-front.vercel.app' }],
        destination: 'https://fiar.humanizar.cloud/:path*',
        permanent: false,
      },
    ]
  },
  async rewrites() {
    return [
      {
        source: '/',
        destination: '/',
      },
    ]
  },
}
