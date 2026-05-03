/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    // Warnings won't fail the build
    ignoreDuringBuilds: false,
  },
  typescript: {
    // Allow build to succeed even with type errors (will show as warnings)
    ignoreBuildErrors: false,
  },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
    ],
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        ],
      },
    ]
  },
}

module.exports = nextConfig
