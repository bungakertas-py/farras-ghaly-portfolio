import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Next.js 16 restricts the quality prop to an allow-list. Documentation
    // photos request 95 for crisper renders on retina screens.
    qualities: [75, 95],
  },
};

export default nextConfig;
