/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Modern formats for smaller payloads on slow connections.
    formats: ["image/avif", "image/webp"],
    // Demo product photos are served from Unsplash. When you switch to your
    // own photos placed in /public/products/, you can leave this as-is —
    // local images need no remotePatterns entry.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
