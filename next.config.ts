import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Transições animadas entre páginas (miniatura → vídeo)
    viewTransition: true,
  },
};

export default nextConfig;
