import Link from 'next/link'
import Image from 'next/image'
import HomeNav from '@/components/HomeNav'
import PublicFooter from '@/components/PublicFooter'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://flatfreebrasil.com.br'

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: siteUrl,
      name: 'Flat Free Brasil',
      inLanguage: 'pt-BR',
    },
    {
      '@type': 'Product',
      '@id': `${siteUrl}/#flat-free`,
      name: 'Flat Free',
      brand: {
        '@type': 'Brand',
        name: 'Flat Free',
      },
      image: `${siteUrl}/images/flat-free-product-hero.png`,
      description: 'Produto aplicado no interior dos pneus para proteção contra perfurações compatíveis, preservação da pressão e melhor aproveitamento dos pneus.',
      category: 'Proteção para pneus',
      url: `${siteUrl}/produto`,
    },
    { '@type': 'Organization', '@id': `${siteUrl}/#organization`, name: 'Flat Free Brasil', url: siteUrl, email: 'contato@flatfreebrasil.com.br' },
  ],
}

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <HomeNav />
      <main id="conteudo-principal" tabIndex={-1}>
        {/* HERO */}
        <section id="inicio" className="home-product-hero" aria-labelledby="home-hero-title">
          <div className="container home-product-hero-grid">
            <div className="home-product-hero-copy">
              <span className="home-product-hero-eyebrow">Flat Free Brasil · Selante preventivo</span>
              <h1 id="home-hero-title">Selante para pneus, <span>do veículo à frota.</span></h1>
              <p className="home-product-hero-description">
                Flat Free atua no interior do pneu para vedar perfurações compatíveis na banda de rodagem. Consulte a indicação para seu veículo, a dosagem e o atendimento na sua região.
              </p>
              <div className="home-product-hero-actions">
                <a href="#caminhos" className="btn btn-primary btn-lg">Encontrar atendimento <i className="fas fa-arrow-right" aria-hidden="true" /></a>
                <a href="https://www.youtube.com/@flatfreebrasil" className="btn btn-secondary btn-lg" target="_blank" rel="noreferrer">
                  <i className="fab fa-youtube" aria-hidden="true" /> Ver demonstrações
                </a>
              </div>
              <nav className="hero-shortcuts" aria-label="Encontre sua solução"><Link href="/meu-veiculo">Meu veículo</Link><Link href="/frotas">Minha frota</Link><Link href="/parceiros">Revenda e aplicação</Link></nav>
            </div>
            <figure className="home-product-hero-visual">
              <Image src="/images/flat-free-product-hero.png" alt="Apresentação comercial do balde azul Flat Free com bomba e mangueira de aplicação, ao lado da identidade da marca." width={1536} height={1024} sizes="(max-width: 900px) calc(100vw - 48px), (max-width: 1280px) 55vw, 660px" quality={65} priority />
              <figcaption><span>Balde azul · 5 US gal / 18,9 L</span><span>Apresentação ilustrativa com equipamento de aplicação</span></figcaption>
            </figure>
          </div>
        </section>

        {/* BENEFITS */}
        <section id="produto" className="section" aria-labelledby="home-beneficios-title">
          <div className="container">
            <div className="section-header">
              <span className="section-tag">Conheça o Flat Free</span>
              <h2 id="home-beneficios-title" className="section-title">Proteção, pressão e maior aproveitamento do pneu.</h2>
              <p className="section-description">Aplicado no interior do pneu, Flat Free permanece disponível durante a rodagem para atuar em perfurações compatíveis e ajudar a preservar a condição de uso do pneu.</p>
            </div>
            <p className="section-link"><Link href="/produto">Funcionamento, indicação e cuidados com o produto →</Link></p>
            <div className="grid-3">
              {[
                { icon: 'fa-shield-halved', title: 'Proteção contra perfurações', desc: 'Atua em perfurações compatíveis na banda de rodagem. A indicação depende do pneu, do tipo de dano e das condições de uso.', tag: 'Proteção' },
                { icon: 'fa-gauge-high', title: 'Manutenção da pressão', desc: 'Ao vedar perfurações compatíveis, Flat Free ajuda a preservar a calibragem e a condição de rodagem do pneu.', tag: 'Calibragem' },
                { icon: 'fa-road', title: 'Maior vida útil e eficiência', desc: 'A manutenção da pressão e a distribuição interna do produto ajudam a reduzir fatores associados ao desgaste prematuro e à resistência ao rolamento.', tag: 'Durabilidade' },
              ].map(card => (
                <div key={card.title} className="card" style={{ transition: 'transform 0.2s', cursor: 'default' }}>
                  <div style={{ width: '3rem', height: '3rem', background: 'rgba(255,92,0,0.1)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
                    <i className={`fas ${card.icon}`} style={{ fontSize: '1.2rem', color: 'var(--color-safety-orange)' }} />
                  </div>
                  <h3 style={{ fontWeight: 700, marginBottom: '0.75rem', fontSize: '1.05rem' }}>{card.title}</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1rem', lineHeight: 1.6 }}>{card.desc}</p>
                  <span style={{ background: 'rgba(132,204,22,0.15)', color: 'var(--color-industrial-lime)', padding: '0.25rem 0.75rem', borderRadius: '50px', fontSize: '0.8rem', fontWeight: 700 }}>{card.tag}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PRODUCT HIGHLIGHTS */}
        <section id="caracteristicas" className="section home-tech-section" aria-labelledby="home-highlights-title">
          <div className="container">
            <div className="section-header">
              <span className="section-tag">Destaques do produto</span>
              <h2 id="home-highlights-title" className="section-title">Características do Flat Free</h2>
              <p className="section-description">Pontos práticos sobre aplicação e comportamento do produto dentro do pneu.</p>
            </div>

            <div className="grid-4">
              {[
                {
                  icon: 'fa-droplet',
                  title: 'Aplicação fácil pela válvula',
                  desc: 'É aplicado pela haste da válvula com o pneu montado, sem necessidade de desmontar a roda.',
                },
                {
                  icon: 'fa-hourglass-half',
                  title: 'Dose conforme o pneu',
                  desc: 'Consulte a medida completa e a dose de referência antes de solicitar o produto.',
                },
                {
                  icon: 'fa-fire-flame-curved',
                  title: 'Orientação para aplicar',
                  desc: 'Confirme o procedimento, o equipamento e a documentação vigente com o atendimento.',
                },
                {
                  icon: 'fa-temperature-half',
                  title: 'Indicação conforme a operação',
                  desc: 'Confirme a compatibilidade do pneu e as condições de aplicação com a equipe antes de usar.',
                },
              ].map(item => (
                <article key={item.title} className="card">
                  <div className="home-journey-icon">
                    <i className={`fas ${item.icon}`} aria-hidden="true" />
                  </div>
                  <h3 style={{ fontSize: '1rem', fontWeight: 800, marginBottom: '.55rem' }}>{item.title}</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '.86rem', lineHeight: 1.6 }}>{item.desc}</p>
                </article>
              ))}
            </div>

            <div className="home-tech-journey-cta" style={{ marginTop: '2rem' }}>
              <div className="home-tech-cta-copy">
                <h4>Veja o Flat Free na prática</h4>
                <p>Demonstrações de aplicação e funcionamento estão disponíveis no canal Flat Free Brasil.</p>
              </div>
              <div className="home-tech-cta-actions">
                <a href="https://www.youtube.com/@flatfreebrasil" className="btn btn-primary" target="_blank" rel="noreferrer">
                  <i className="fab fa-youtube" aria-hidden="true" /> Ver demonstrações
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* AUDIENCES */}
        <section id="caminhos" className="section home-audiences-section" aria-labelledby="home-audiences-title">
          <div className="container">
            <div className="section-header">
              <span className="section-tag">Para você, sua empresa ou seu negócio</span>
              <h2 id="home-audiences-title" className="section-title">Como você quer usar o Flat Free?</h2>
              <p className="section-description">Escolha a opção que corresponde ao seu perfil para ver informações, atendimento e próximos passos.</p>
            </div>
            <div className="home-audiences-grid">
              {[
                {
                  badge: 'Uso no dia a dia',
                  icon: 'fa-car-side',
                  title: 'Meu veículo',
                  desc: 'Conheça os benefícios, consulte a dosagem e veja como seguir para compra e aplicação.',
                  href: '/meu-veiculo',
                  cta: 'Ver para meu veículo',
                  isPrimary: true,
                },
                {
                  badge: 'Gestão e histórico',
                  icon: 'fa-truck',
                  title: 'Frotas e empresas',
                  desc: 'Conheça a aplicação para frotas, testes piloto e a área de acompanhamento dos pneus.',
                  href: '/frotas',
                  cta: 'Ver solução para frotas',
                  isPrimary: false,
                },
                {
                  badge: 'Rede de atendimento',
                  icon: 'fa-screwdriver-wrench',
                  title: 'Revenda e instalação',
                  desc: 'Conheça o produto, a aplicação e como conversar com a Flat Free Brasil sobre fornecimento e parceria.',
                  href: '/parceiros',
                  cta: 'Quero revender',
                  isPrimary: false,
                },
              ].map(item => (
                <div key={item.title} className={`home-journey-card${item.isPrimary ? ' home-journey-card-primary' : ''}`}>
                  <span className="home-journey-badge">{item.badge}</span>
                  <div className="home-journey-icon">
                    <i className={`fas ${item.icon}`} aria-hidden="true" />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                  <Link href={item.href} className={`btn ${item.isPrimary ? 'btn-primary' : 'btn-outline'} home-journey-cta`}>
                    {item.cta} <i className="fas fa-arrow-right" aria-hidden="true" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTENT */}
        <section className="section" style={{ padding: '2.25rem 0' }} aria-label="Conteúdo e demonstrações">
          <div className="container">
            <div className="home-tech-journey-cta">
              <div className="home-tech-cta-copy">
                <h4>Conteúdo e demonstrações</h4>
                <p>Vídeos e artigos sobre aplicação, pneus, operação e uso do Flat Free.</p>
              </div>
              <div className="home-tech-cta-actions">
                <Link href="/conteudo" className="btn btn-outline">Acessar conteúdo <i className="fas fa-arrow-right" aria-hidden="true" /></Link>
              </div>
            </div>
          </div>
        </section>

      </main>

      <PublicFooter />
    </>
  )
}
