const nextConfig = {
  images: {
    // Serve AVIF first (~50% smaller than WebP), fall back to WebP.
    // Cuts the 8MB hero banner and multi-MB product shots down to <500 KB.
    formats: ["image/avif", "image/webp"],
    // Cache optimized images for 31 days — huge repeat-visit win.
    minimumCacheTTL: 60 * 60 * 24 * 31,
  },
};

export default nextConfig;