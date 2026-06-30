/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // External hero/section/product imagery is hotlinked from public CDNs and must
  // never hard-fail the page, so we skip the optimizer and render plain <img>.
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'images.pexels.com' },
    ],
  },
  // Lint is run separately; never let it block a production build.
  eslint: { ignoreDuringBuilds: true },
}

export default nextConfig
