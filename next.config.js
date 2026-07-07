/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Explicit placeholder host — no wildcards.
    // Picsum is used as a reliable, royalty-free placeholder source for this mockup.
    // A real client would swap image URLs in lib/data/*.ts and update these patterns.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "picsum.photos",
      },
      {
        protocol: "https",
        hostname: "fastly.picsum.photos",
      },
    ],
  },
};

module.exports = nextConfig;
