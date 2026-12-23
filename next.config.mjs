/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // All photography is served from /public/images, so no remote image hosts
    // are allowed. Local images still go through Next.js optimization.
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [360, 390, 430, 640, 750, 828, 1080, 1200, 1920, 2048],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
}
export default nextConfig
