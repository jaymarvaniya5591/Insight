/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  eslint: {
    // ESLint isn't part of this project's deps; skip it during production builds.
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
