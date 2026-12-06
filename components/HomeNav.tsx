'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function HomeNav() {
  const pathname = usePathname()
  const contactHref = pathname === '/meu-veiculo'
    ? '/solicitar?perfil=particular&interesse=onde-aplicar'
    : pathname === '/frotas'
    ? '/solicitar?perfil=frota&interesse=produto'
    : pathname === '/parceiros'
    ? '/solicitar?perfil=parceiro&interesse=parceria'
    : '/#caminhos'

  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [theme, setTheme] = useState('light')

  useEffect(() => {
    const saved = localStorage.getItem('flat_free_theme') || 'light'
    setTheme(saved)
    document.documentElement.setAttribute('data-theme', saved)
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light'
    setTheme(next)
    localStorage.setItem('flat_free_theme', next)
    document.documentElement.setAttribute('data-theme', next)
  }

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        background: scrolled ? 'rgba(10,15,30,0.98)' : 'rgba(10,15,30,0.95)',
        backdropFilter: 'blur(10px)',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.08)' : 'none',
        boxShadow: scrolled ? '0 8px 24px rgba(0,0,0,0.18)' : 'none',
        transition: 'all 0.3s',
      }}
    >
      <div className="container home-nav-inner" onKeyDown={e => { if (e.key === 'Escape') setMenuOpen(false) }}>
        <Link href="/" className="home-nav-brand" aria-label="Flat Free Brasil — início">
          <span className="brand-wordmark" aria-hidden="true">FLAT <span>FREE</span></span>
          <span className="brand-subtitle" aria-hidden="true">PROTEÇÃO PARA PNEUS</span>
        </Link>
        <nav id="public-navigation" aria-label="Navegação principal" className={`home-nav-menu${menuOpen ? ' is-open' : ''}`}>
          {[
            ['/produto', 'Produto'], ['/meu-veiculo', 'Meu veículo'], ['/frotas', 'Para frotas'],
            ['/conteudo', 'Guias'], ['/parceiros', 'Revenda e aplicação'],
          ].map(([href,label]) => <Link key={href} href={href} aria-current={pathname === href || pathname.startsWith(href + '/') ? 'page' : undefined} onClick={() => setMenuOpen(false)}>{label}</Link>)}
          <Link href="/calculadora" className="nav-mobile-only" onClick={() => setMenuOpen(false)}>Calculadora</Link>
          <button type="button" className="home-nav-theme nav-mobile-only" onClick={toggleTheme} aria-pressed={theme === 'dark'}>Alternar tema</button>
        </nav>

        <div className="home-nav-actions">
          <button onClick={toggleTheme} className="home-nav-theme" aria-label="Alternar tema" aria-pressed={theme === 'dark'}>
            <i className={theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon'} />
          </button>
          <Link href="/calculadora" className="btn btn-outline home-nav-secondary">
            Calcular Aplicação
          </Link>
          <Link href={contactHref} onClick={() => setMenuOpen(false)} className="btn btn-primary btn-sm">
            Quero Flat Free
          </Link>
          <button className="home-nav-toggle" onClick={() => setMenuOpen(open => !open)} aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menuOpen} aria-controls="public-navigation">
            <i className={menuOpen ? 'fas fa-xmark' : 'fas fa-bars'} />
          </button>
        </div>
      </div>
    </header>
  )
}
