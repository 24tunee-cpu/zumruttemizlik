/**
 * @fileoverview Next.js Configuration
 * @description Next.js 15+ configuration with security headers,
 * image optimization, webpack optimizations, and experimental features.
 *
 * @see https://nextjs.org/docs/app/api-reference/next-config-js
 */

import type { NextConfig } from "next";
// import withBundleAnalyzer from '@next/bundle-analyzer'; // DISABLED for production build

// ============================================
// SECURITY CONFIGURATION
// ============================================

/**
 * Content Security Policy (CSP) — public HTML dahil tüm route’larda gönderilir.
 * Not: `/:path*` bloğunda uzun süre eksikti; Outrun/A brief “CSP present” fail’inin kökü buydu.
 * Sıkı default-src + bilinen third-party (GA4/Ads, Vercel, Dexter, fonts, Blob).
 */
const cspHeader = `
  default-src 'self';
  script-src 'self' 'unsafe-eval' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com https://www.googleadservices.com https://www.google.com https://apiv4.dextergpt.com https://va.vercel-scripts.com;
  style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
  font-src 'self' https://fonts.gstatic.com data:;
  img-src 'self' data: https: blob: https://zumrutvaditemizlik.com https://*.zumrutvaditemizlik.com https://images.unsplash.com https://*.public.blob.vercel-storage.com https://www.google.com https://www.google.com.tr https://www.googletagmanager.com;
  media-src 'self' blob:;
  connect-src 'self' https://vitals.vercel-insights.com https://va.vercel-scripts.com https://*.vercel-insights.com https://www.google-analytics.com https://region1.google-analytics.com https://www.googletagmanager.com https://www.google.com https://www.googleadservices.com https://googleads.g.doubleclick.net https://apiv4.dextergpt.com https://*.public.blob.vercel-storage.com;
  frame-src 'self' https://www.googletagmanager.com https://www.google.com;
  worker-src 'self' blob:;
  frame-ancestors 'none';
  base-uri 'self';
  form-action 'self' https://wa.me;
  upgrade-insecure-requests;
`.replace(/\s+/g, ' ').trim();

// ============================================
// NEXT.JS CONFIG
// ============================================

const nextConfig: NextConfig = {
  // ============================================
  // OUTPUT CONFIG (For Static Export if needed)
  // ============================================
  // output: 'export', // Only for static hosting
  // distDir: 'dist',

  // ============================================
  // IMAGE OPTIMIZATION
  // ============================================
  images: {
    unoptimized: process.env.NODE_ENV === 'development',
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'zumrutvaditemizlik.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: '*.zumrutvaditemizlik.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      },
      // Vercel Blob (yüklenen dosyalar)
      {
        protocol: 'https',
        hostname: '*.public.blob.vercel-storage.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'via.placeholder.com',
        pathname: '/**',
      },
      // Google Fonts için
      {
        protocol: 'https',
        hostname: 'fonts.googleapis.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'fonts.gstatic.com',
        pathname: '/**',
      },
      // Development için localhost (uploads klasörü)
      ...(process.env.NODE_ENV === 'development' ? [
        {
          protocol: 'http',
          hostname: 'localhost',
          pathname: '/uploads/**',
        } as const,
      ] : []),
    ],
    minimumCacheTTL: 31536000, // 1 yıl cache - Google botları için hız
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },

  // ============================================
  // COMPRESSION
  // ============================================
  compress: true,

  // Netlify free build ~2GB heap: tsc during `next build` OOM oluyor.
  // Tip kontrolü CI/local: `npm run type-check`
  typescript: {
    ignoreBuildErrors: process.env.NETLIFY === "true",
  },

  // ============================================
  // TRAILING SLASH
  // ============================================
  trailingSlash: false,

  // ============================================
  // SECURITY HEADERS
  // ============================================
  async headers() {
    const securityHeaders = [
      // CORS Headers (API routes)
      {
        key: 'Access-Control-Allow-Origin',
        value: process.env.NODE_ENV === 'production'
          ? process.env.NEXT_PUBLIC_SITE_URL || 'https://www.zumrutvaditemizlik.com'
          : '*',
      },
      {
        key: 'Access-Control-Allow-Methods',
        value: 'GET, POST, PUT, DELETE, OPTIONS, PATCH',
      },
      {
        key: 'Access-Control-Allow-Headers',
        value: 'Content-Type, Authorization, X-CSRF-Token, X-API-Key, X-Correlation-ID',
      },
      {
        key: 'Access-Control-Max-Age',
        value: '86400',
      },
      // Security Headers
      {
        key: 'X-DNS-Prefetch-Control',
        value: 'on',
      },
      {
        key: 'X-XSS-Protection',
        value: '1; mode=block',
      },
      {
        key: 'X-Content-Type-Options',
        value: 'nosniff',
      },
      {
        key: 'Referrer-Policy',
        value: 'strict-origin-when-cross-origin',
      },
      {
        key: 'X-Frame-Options',
        value: 'DENY',
      },
      {
        key: 'Permissions-Policy',
        value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()',
      },
      // CSP Header (en üstte olmalı)
      {
        key: 'Content-Security-Policy',
        value: cspHeader,
      },
    ];

    return [
      // API Routes
      {
        source: '/api/(.*)',
        headers: securityHeaders,
      },
      // Admin Routes (extra strict)
      {
        source: '/admin/:path*',
        headers: [
          ...securityHeaders,
          {
            key: 'Cache-Control',
            value: 'no-store, max-age=0',
          },
        ],
      },
      // Static Assets (caching) — indekslenmesin; render için robots allow kalır
      {
        source: '/_next/static/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow',
          },
        ],
      },
      {
        source: '/_next/image',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow',
          },
        ],
      },
      // All other routes (CSP burada yoktu → canlı HTML’de header boş görünüyordu)
      {
        source: '/:path*',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: cspHeader,
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()',
          },
        ],
      },
      // llms dosyaları arama indeksine dahil edilmez (GEO / AI crawler)
      {
        source: '/llms.txt',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
      {
        source: '/llms-full.txt',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
      // RFC 9116 — Outrun security.txt (+ legacy /security.txt fallback)
      {
        source: '/.well-known/security.txt',
        headers: [
          { key: 'Content-Type', value: 'text/plain; charset=utf-8' },
          { key: 'Cache-Control', value: 'public, max-age=86400' },
          { key: 'X-Robots-Tag', value: 'noindex' },
        ],
      },
      {
        source: '/security.txt',
        headers: [
          { key: 'Content-Type', value: 'text/plain; charset=utf-8' },
          { key: 'Cache-Control', value: 'public, max-age=86400' },
          { key: 'X-Robots-Tag', value: 'noindex' },
        ],
      },
      {
        source: '/humans.txt',
        headers: [
          { key: 'Content-Type', value: 'text/plain; charset=utf-8' },
          { key: 'Cache-Control', value: 'public, max-age=86400' },
          { key: 'X-Robots-Tag', value: 'noindex' },
        ],
      },
      {
        source: '/manifest.webmanifest',
        headers: [
          { key: 'Content-Type', value: 'application/manifest+json; charset=utf-8' },
          { key: 'Cache-Control', value: 'public, max-age=86400' },
        ],
      },
    ];
  },

  // ============================================
  // REDIRECTS
  // ============================================
  async redirects() {
    return [
      // www ↔ apex yönlendirmesini Vercel Domains üzerinden tek taraflı tutun.
      // Burada www → apex tanımlanırsa ve Vercel'de apex → www varsa ERR_TOO_MANY_REDIRECTS oluşur.
      // HTTP to HTTPS redirect
      {
        source: '/:path*',
        has: [
          {
            type: 'header',
            key: 'x-forwarded-proto',
            value: 'http',
          },
        ],
        permanent: true,
        destination: 'https://www.zumrutvaditemizlik.com/:path*',
      },
      /**
       * `?_rsc=` strip — destination sonunda `?` query forward’ı keser (Vercel/Next).
       * Flight istekleri `rsc: 1` header ile missing kuralından düşer; proxy yedek.
       */
      {
        source: '/',
        has: [{ type: 'query', key: '_rsc' }],
        missing: [{ type: 'header', key: 'rsc', value: '1' }],
        destination: '/?',
        permanent: true,
      },
      {
        source: '/:path*',
        has: [{ type: 'query', key: '_rsc' }],
        missing: [{ type: 'header', key: 'rsc', value: '1' }],
        destination: '/:path*?',
        permanent: true,
      },
      // Legacy redirects (example)
      {
        source: '/hizmetlerimiz',
        destination: '/hizmetler',
        permanent: true,
      },
      // Old admin path redirect
      {
        source: '/admin-panel',
        destination: '/admin',
        permanent: true,
      },
    ];
  },

  // ============================================
  // REWRITES
  // ============================================
  async rewrites() {
    return [
      // API proxy (if needed for external APIs)
      // {
      //   source: '/api/external/:path*',
      //   destination: 'https://api.external-service.com/:path*',
      // },
    ];
  },

  // ============================================
  // WEBPACK CONFIGURATION
  // ============================================
  webpack: (config, { dev, isServer }) => {
    // Optimize bundle size in production
    if (!dev && !isServer) {
      // Split chunks more aggressively
      config.optimization.splitChunks = {
        chunks: 'all',
        cacheGroups: {
          vendor: {
            name: 'vendors',
            test: /[\\/]node_modules[\\/]/,
            priority: 10,
            reuseExistingChunk: true,
          },
          commons: {
            name: 'commons',
            minChunks: 2,
            priority: 5,
            reuseExistingChunk: true,
          },
        },
      };
    }

    // Handle SVG imports (if using @svgr/webpack)
    // config.module.rules.push({
    //   test: /\.svg$/,
    //   use: ['@svgr/webpack'],
    // });

    return config;
  },

  // ============================================
  // EXPERIMENTAL FEATURES
  // ============================================
  experimental: {
    serverActions: {
      bodySizeLimit: '2mb',
    },
    optimizePackageImports: [
      'lucide-react',
      '@radix-ui/react-icons',
      'framer-motion',
      'date-fns',
      'clsx',
      'tailwind-merge'
    ],
    // Core Web Vitals optimizasyonu
    optimizeCss: true,
    // Bundle size optimizasyonu
    optimizeServerReact: true,
  },

  // Server components optimizasyonu
  serverExternalPackages: ['sharp', 'canvas'],

  // ============================================
  // TURBOPACK CONFIG
  // ============================================
  turbopack: {},

  // ============================================
  // OTHER CONFIG
  // ============================================
  poweredByHeader: false,
  generateEtags: true,
  pageExtensions: ['tsx', 'ts', 'jsx', 'js'],
};

// ============================================
export default nextConfig;
