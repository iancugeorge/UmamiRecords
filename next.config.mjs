/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async rewrites() { return [{ source: '/puneStop', destination: '/puneStop.html' }]; },
};
export default nextConfig;
