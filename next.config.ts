import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/guide",
        destination: "/guide/two-roads-to-america.pdf",
        permanent: false,
      },
    ]
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
      {
        source: "/guide/two-roads-to-america.pdf",
        headers: [
          {
            key: "Content-Disposition",
            value: 'inline; filename="two-roads-to-america.pdf"',
          },
        ],
      },
    ]
  },
}

export default nextConfig
