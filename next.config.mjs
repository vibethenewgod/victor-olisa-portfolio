/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  outputFileTracingExcludes: {
    "/*": ["./public/videos/**"],
  },
  images: {
    formats: ['image/avif', 'image/webp'],
  },
};

export default nextConfig;
