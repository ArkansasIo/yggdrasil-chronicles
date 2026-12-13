/** @type {import('next').NextConfig} */
const nextConfig = {
  // GitHub Pages serves this project from /yggdrasil-chronicles/.
  output: 'export',
  basePath: '/yggdrasil-chronicles',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
}

export default nextConfig
