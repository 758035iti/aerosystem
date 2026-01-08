/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    turbo: {
      rules: {
        // disable turbopack completely
      }
    }
  }
}

module.exports = nextConfig
