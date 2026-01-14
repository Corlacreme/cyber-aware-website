/** @type {import('next').NextConfig} **/
import path from "path"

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
    webpack: (config) => {
      config.resolve.alias = {
        ...config.resolve.alias,
        "@/components": path.resolve(process.cwd(), "src/components"),
        "@/lib": path.resolve(process.cwd(), "src/lib"),
        "@/src": path.resolve(process.cwd(), "src"),
        "@/app": path.resolve(process.cwd(), "app"),
      }
      return config
    },
    turbopack: {
      root: path.resolve(process.cwd()),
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
