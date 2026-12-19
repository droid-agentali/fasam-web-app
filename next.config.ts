import type { NextConfig } from "next";

const securityHeaders = [
  {
    key: "X-Content-Type-Options",
    value: "nosniff", // Prevents the browser from "guessing" the file type
  },
  {
    key: "X-Frame-Options",
    value: "DENY", // Anti-Clickjacking: Prevents your site from being embedded in an iframe
  },
  {
    key: "X-XSS-Protection",
    value: "1; mode=block", // Anti-XSS: Stops the page from loading if an attack is detected
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin", // Protects your internal URL data
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()", // Disables hardware access for better privacy
  },
];

const nextConfig: NextConfig = {
  // ── SECURITY HEADERS ──────────────────────────────────────────────────
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },

  // ── IMAGE OPTIMIZATION ────────────────────────────────────────────────
  // Ensures images from your own domain and reliable sources are allowed
  images: {
    formats: ["image/webp"], // High compression with ultra-fast encoding
    minimumCacheTTL: 2592000, // 30 days cache: avoids CPU re-compression on subsequent visits
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    qualities: [75, 85, 90, 95],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "fasam-international.vercel.app",
      },
    ],
  },

  // ── PERFORMANCE & DEV ORIGINS ─────────────────────────────────────────
  allowedDevOrigins: ["192.168.1.4", "192.168.1.*", "10.170.93.95", "localhost:3000"],
  poweredByHeader: false, // Security: Hides that you are using Next.js
  reactStrictMode: true, // Helps catch bugs early in development
};

export default nextConfig;
