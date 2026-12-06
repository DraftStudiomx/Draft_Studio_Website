import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  reactStrictMode: false,
  // Canonical host is draftstudio.mx (no www): 308 everything from www.
  async redirects() {
    return [
      {
        source:      "/:path*",
        has:         [{ type: "host", value: "www.draftstudio.mx" }],
        destination: "https://draftstudio.mx/:path*",
        permanent:   true,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
    ],
  },
};

export default withNextIntl(nextConfig);
