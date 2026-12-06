import AppNav from '@/components/AppNav'
import DemoBanner from '@/components/DemoBanner'

export const metadata = {
  title: 'Plataforma Flat Free - Modo Demonstração',
  robots: {
    index: false,
    follow: false,
  },
}

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <DemoBanner />
      <div className="app-layout">
        <AppNav />
        <main id="conteudo-principal" tabIndex={-1} className="app-main">{children}</main>
      </div>
    </>
  )
}
