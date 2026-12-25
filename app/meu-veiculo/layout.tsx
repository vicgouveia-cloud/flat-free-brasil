import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Selante para pneus de carro',
  description: 'Conheça o selante preventivo Flat Free para pneus de carro, consulte a dosagem e encontre atendimento para compra e aplicação na sua região.',
  alternates: {
    canonical: '/meu-veiculo',
  },
  openGraph: {
    type: 'website',
    url: '/meu-veiculo',
    title: 'Selante para pneus de carro',
    description: 'Conheça o selante preventivo Flat Free para pneus de carro, consulte a dosagem e encontre atendimento para compra e aplicação na sua região.',
    images: [
      {
        url: '/images/flat-free-product-hero.png',
        alt: 'Flat Free Brasil',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Selante para pneus de carro',
    description: 'Conheça o selante preventivo Flat Free para pneus de carro, consulte a dosagem e encontre atendimento para compra e aplicação na sua região.',
    images: ['/images/flat-free-product-hero.png'],
  },
}

export default function MeuVeiculoLayout({ children }: { children: React.ReactNode }) {
  return children
}
