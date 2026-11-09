import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Fully static site – the build output (out/) can go to any static host.
  output: 'export',
  // /aktualnosci/ → aktualnosci/index.html – works on plain Apache/nginx shared hosting.
  trailingSlash: true,
  images: {
    loader: 'custom',
    loaderFile: './src/sanity/imageLoader.ts',
  },
  poweredByHeader: false,
  turbopack: {
    rules: { '*.css': { loaders: ['@tailwindcss/turbopack'], as: '*.css' } },
  },
  reactStrictMode: true,
}

export default nextConfig
