import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Domain gambar eksternal yang diizinkan (mock data memakai picsum.photos)
    remotePatterns: [{ protocol: "https", hostname: "picsum.photos" }],
  },
};

export default nextConfig;
