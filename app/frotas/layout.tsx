import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Selante para pneus de caminhão e frotas',
  description: 'Conheça Flat Free para caminhões, ônibus e frotas: consulte dosagem, solicite um teste piloto e acompanhe os resultados com a gestão de pneus.',
  alternates: {
    canonical: '/frotas',
  },
  openGraph: {
    type: 'website',
    url: '/frotas',
    title: 'Selante para pneus de caminhão e frotas',
    description: 'Conheça Flat Free para caminhões, ônibus e frotas: consulte dosagem, solicite um teste piloto e acompanhe os resultados com a gestão de pneus.',
    images: [
      {
        url: '/images/flat-free-product-hero.png',
        alt: 'Flat Free Brasil',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Selante para pneus de caminhão e frotas',
    description: 'Conheça Flat Free para caminhões, ônibus e frotas: consulte dosagem, solicite um teste piloto e acompanhe os resultados com a gestão de pneus.',
    images: ['/images/flat-free-product-hero.png'],
  },
}

export default function FrotasLayout({ children }: { children: React.ReactNode }) {
  return children
}
