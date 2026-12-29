import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Project thật thường để bật.
  // Ở đây tắt để đếm request cho dễ.
  reactStrictMode: false,
};

export default nextConfig;
