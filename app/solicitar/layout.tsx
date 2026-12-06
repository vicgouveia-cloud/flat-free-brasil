import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Quero Flat Free',
  description: 'Solicite atendimento para sua frota, veículo particular ou para instalar e revender Flat Free.',
  alternates: { canonical: '/solicitar' },
  openGraph: { title: 'Atendimento Flat Free Brasil', url: '/solicitar', description: 'Consulte indicação, dosagem e atendimento para seu veículo, frota ou estabelecimento.' },
  robots: {
    index: false,
    follow: true,
  },
}

export default function SolicitarLayout({ children }: { children: React.ReactNode }) {
  return children
}
