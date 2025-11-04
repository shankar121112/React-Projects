/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  basePath: '/React-Projects',
  assetPrefix: '/React-Projects/',
}

module.exports = nextConfig