import type { NextConfig } from 'next'

// Only public entry points move off the original production alias.
// Keep existing app/mail sessions, API clients, assets and preview deployments intact.
const publicLegacyPaths = [
  '/', '/produto', '/produto/:path+', '/sobre', '/meu-veiculo', '/frotas', '/parceiros',
  '/calculadora', '/conteudo', '/conteudo/:path+', '/privacidade', '/termos', '/solicitar',
  '/sitemap.xml',
]

const nextConfig: NextConfig = {
  output: 'standalone',
  images: { formats: ['image/avif', 'image/webp'], qualities: [65, 75] },
  // Mail middleware owns its redirect and noindex header. Reproduce the default
  // 308 redirect for every public path, keeping public canonical behavior.
  skipTrailingSlashRedirect: true,
  async headers() {
    return [{ source: '/fonts/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' }] }, {
      source: '/mail/:path*',
      headers: [
        { key: 'X-Robots-Tag', value: 'noindex, nofollow, noarchive' },
        { key: 'Cache-Control', value: 'no-store' },
      ],
    }]
  },
  async redirects() {
    return [
      ...publicLegacyPaths.map(source => ({
        source,
        has: [{ type: 'host' as const, value: 'flat-free-brasil\\.vercel\\.app' }],
        destination: `https://flatfreebrasil.com.br${source}`,
        permanent: true,
      })),
      {
        source: '/:path((?!mail(?:/|$)).+)/',
        destination: '/:path',
        permanent: true,
      },
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.flatfreebrasil.com.br' }],
        destination: 'https://flatfreebrasil.com.br/:path*',
        permanent: true,
      },
    ]
  },
}

export default nextConfig
