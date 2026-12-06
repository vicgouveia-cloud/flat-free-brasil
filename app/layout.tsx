import type { Metadata } from 'next'
import './globals.css'
import './fonts.css'
import Analytics from '@/components/Analytics'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://flatfreebrasil.com.br'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Flat Free Brasil | Selante preventivo para pneus',
    template: '%s | Flat Free Brasil',
  },
  description: 'Flat Free é aplicado no interior dos pneus para proteção contra perfurações compatíveis, preservação da pressão e melhor aproveitamento dos pneus em veículos e frotas.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: '/',
    siteName: 'Flat Free Brasil',
    title: 'Flat Free Brasil | Selante preventivo para pneus',
    description: 'Flat Free é aplicado no interior dos pneus para proteção contra perfurações compatíveis, preservação da pressão e melhor aproveitamento dos pneus.',
    images: [
      {
        url: '/images/flat-free-product-hero.png',
        alt: 'Flat Free Brasil',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Flat Free Brasil | Selante preventivo para pneus',
    description: 'Proteção contra perfurações compatíveis, preservação da pressão e melhor aproveitamento dos pneus.',
    images: ['/images/flat-free-product-hero.png'],
  },
  keywords: [
    'Flat Free',
    'selante de pneus',
    'proteção contra perfurações',
    'proteção de pneus',
    'aplicação em pneus',
    'Flat Free para frotas',
    'dosagem de selante para pneus',
  ],
  icons: {
    icon: '/icon.svg',
    shortcut: '/icon.svg',
  },
  other: {
    'google-site-verification': 'google1f0a646a60421833',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preload" href="/fonts/inter-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body>
        <a href="#conteudo-principal" className="skip-link">Pular para o conteúdo</a>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
