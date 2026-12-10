// Static export served by an assets-only Worker at oriz.in/blog/travel/ (wrangler.jsonc assets.base_path).
// basePath must stay equal to BASE_PATH in lib/site.ts and assets.base_path in wrangler.jsonc.
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath: '/blog/travel',
  images: {
    unoptimized: true,
  },
  experimental: {
    optimizePackageImports: ['lucide-react'],
  },
};

export default nextConfig;
