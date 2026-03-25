const withBundleAnalyzer = require("@next/bundle-analyzer")({
  enabled: process.env.ANALYZE === "true",
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  // 避免 build 卡在 ESLint；发版前请运行 npm run lint
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "p.ipic.vip",
      },
      {
        protocol: "https",
        hostname: "media.licdn.com",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "images.squarespace-cdn.com",
      },
      {
        protocol: "https",
        hostname: "www.google.com",
      },
      {
        protocol: "https",
        hostname: "www.gstatic.com",
      },
      {
        protocol: "https",
        hostname: "fonts.googleapis.com",
      },
      {
        protocol: "https",
        hostname: "fonts.gstatic.com",
      },
      {
        protocol: "https",
        hostname: "www.recaptcha.net",
      },
      {
        protocol: "https",
        hostname: "recaptcha.net",
      },
      {
        protocol: "https",
        hostname: "google.com",
      },
      {
        protocol: "https",
        hostname: "p1.music.126.net",
      },
      {
        protocol: "https",
        hostname: "p2.music.126.net",
      },
      {
        protocol: "http",
        hostname: "p1.music.126.net",
      },
      {
        protocol: "http",
        hostname: "p2.music.126.net",
      },
    ],
  },
  experimental: {
    serverActions: {
      allowedOrigins: [
        "localhost:3000",
        "127.0.0.1:3000",
        "localhost",
        "127.0.0.1",
        "fonts.googleapis.com",
        "www.google.com",
        "www.gstatic.com",
        "www.recaptcha.net",
        "recaptcha.net",
      ],
    },
    // 网易云 API 路由使用 CommonJS 包，需排除出 Server Components 打包图
    serverComponentsExternalPackages: ["NeteaseCloudMusicApi"],
  },
  async rewrites() {
    return [
      {
        source: "/recaptcha/api.js",
        destination: "https://www.google.com/recaptcha/api.js",
      },
      {
        source: "/recaptcha/api2.js",
        destination: "https://www.google.com/recaptcha/api2.js",
      },
    ];
  },
  onDemandEntries: {
    maxInactiveAge: 25 * 1000,
    pagesBufferLength: 5,
  },
  poweredByHeader: false,
  cacheMaxMemorySize: 50,
};

module.exports = withBundleAnalyzer(nextConfig);
