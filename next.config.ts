import type { NextConfig } from "next";

const gone = ["/partnership", "/investment", "/comingsoon", "/applications/clinical", "/applications/research"];

const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return [
      { source: "/about/team", destination: "/#team", permanent: true },
      { source: "/team", destination: "/#team", permanent: true },
      ...gone.map((source) => ({ source, destination: "/", permanent: true })),
    ];
  },
};

export default nextConfig;
