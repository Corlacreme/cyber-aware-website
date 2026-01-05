/** @type {import('next').NextConfig} **/
const nextConfig = {
    poweredByHeader: false,
    typescript: {
      ignoreBuildErrors: true,
  
  },
  images: {
      unoptimized: false,
  
  },
  experimental: {
      optimizePackageImports: ['lucide-react'],
  
  },
  async headers() {
      return [
        {
          // Apply these headers to all routes in your application.
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'X-XSS-Protection', value: '1; mode=block' },
          { key: 'Referrer-Policy', value: 'origin-when-cross-origin' },
        ],
      },
    ]
  },
}

export default nextConfig
