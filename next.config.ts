import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Domain gambar eksternal yang diizinkan untuk <Image>.
    // Foto produk demo memakai Unsplash; picsum.photos dipakai sebagai foto bawaan produk dari halaman toko.
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "picsum.photos" },
    ],
  },
};

export default nextConfig;
