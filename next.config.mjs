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
      remotePatterns: [
        {
          protocol: 'https',
          hostname: '**',
          port: '',
          pathname: '/**',
        },
      ],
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
        "script-src 'self' 'unsafe-eval' 'unsafe-inline' blob: https://*.clarity.ms https://*.bing.com https://*.umami.dev https://cloud.umami.is https://platform.twitter.com https://connect.facebook.net https://cdn.jsdelivr.net https://www.tiktok.com https://platform.linkedin.com https://www.redditstatic.com https://www.googletagmanager.com https://www.google-analytics.com https://*.google.com",
        "style-src 'self' 'unsafe-inline' https://*.clarity.ms https://fonts.googleapis.com",
        "img-src 'self' blob: data: https://*.clarity.ms https://*.bing.com https://**", // Allow all HTTPS images
        `connect-src 'self' https://*.clarity.ms https://*.bing.com https://api.openai.com https://openrouter.ai https://*.umami.dev https://cloud.umami.is https://*.twitter.com https://*.facebook.com https://*.youtube.com https://*.tiktok.com https://*.instagram.com https://*.linkedin.com https://*.reddit.com https://data.police.uk https://*.ncsc.gov.uk https://newsapi.org https://newsdata.io https://*.google-analytics.com https://*.googletagmanager.com https://*.google.com ${isDev ? 'localhost:* ws://localhost:*' : ''}`,
        "font-src 'self' data: https://fonts.gstatic.com",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
        "frame-src 'self' https://*.clarity.ms https://*.bing.com https://platform.twitter.com https://syndication.twitter.com https://www.facebook.com https://www.youtube.com https://youtube.com https://youtu.be https://www.instagram.com https://www.tiktok.com https://www.linkedin.com https://www.reddit.com https://*.google.com",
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