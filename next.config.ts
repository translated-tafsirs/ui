import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Security headers for every page. The sign-in flow redirects the whole tab to Quran Foundation, so no framing is needed.
  async headers() {
    return [{ source: "/(.*)", headers: [
      { key: "X-Frame-Options", value: "DENY" },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    ] }];
  },
};

export default nextConfig;
