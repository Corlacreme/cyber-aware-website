/** @type {import('next').NextConfig} **/
import path from "path"

const nextConfig = {
    reactStrictMode: true,
    poweredByHeader: false,
    eslint: {
      ignoreDuringBuilds: false,
    },
    typescript: {
      ignoreBuildErrors: false,
    },
    images: {
      unoptimized: false,
    },
    experimental: {
      optimizePackageImports: ['lucide-react'],
    },
    serverExternalPackages: ['node-ical'],
    webpack: (config) => {
      config.resolve.alias = {
        ...config.resolve.alias,
        "@/components": path.resolve(process.cwd(), "src/components"),
        "@/types": path.resolve(process.cwd(), "src/types"),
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
      const isDev = process.env.NODE_ENV === 'development';

      const cspDirectives = [
        "default-src 'self'",
        "script-src 'self' 'unsafe-eval' 'unsafe-inline' https://*.clarity.ms https://*.bing.com https://*.umami.dev https://cloud.umami.is",
        "style-src 'self' 'unsafe-inline'",
        "img-src 'self' blob: data: https://*.clarity.ms https://*.bing.com https://images.unsplash.com",
        `connect-src 'self' https://*.clarity.ms https://*.bing.com https://api.openai.com https://*.umami.dev https://cloud.umami.is ${isDev ? 'localhost:* ws://localhost:*' : ''}`,
        "font-src 'self' data:",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
        "frame-src 'self'",
        "frame-ancestors 'self'",
        "manifest-src 'self'",
      ]

      if (!isDev) {
        cspDirectives.push("upgrade-insecure-requests");
      }

      return [
        {
          source: '/(.*)',
          headers: [
            {
              key: 'Content-Security-Policy',
              value: cspDirectives.join('; '),
            },
            { key: 'X-Content-Type-Options', value: 'nosniff' },
            { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
            { key: 'X-XSS-Protection', value: '1; mode=block' },
            { key: 'Referrer-Policy', value: 'origin-when-cross-origin' },
            { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains; preload' },
            { key: 'Permissions-Policy', value: 'camera=(), microphone=(self), geolocation=(), interest-cohort=()' },
          ],
        },
      ]
    },
}

export default nextConfig