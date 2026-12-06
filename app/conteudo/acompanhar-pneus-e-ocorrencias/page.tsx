import Link from 'next/link'
import HomeNav from '@/components/HomeNav'
import PublicFooter from '@/components/PublicFooter'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://flatfreebrasil.com.br'
const articleData = { '@context': 'https://schema.org', '@type': 'Article', headline: 'Por que acompanhar pneus e ocorrências na operação', mainEntityOfPage: `${siteUrl}/conteudo/acompanhar-pneus-e-ocorrencias`, dateModified: '2026-12-06', author: { '@type': 'Organization', name: 'Flat Free Brasil', url: `${siteUrl}/sobre` } }
export default function AcompanharPneusEOcorrenciasPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleData) }} />
      <HomeNav />
      <main id="conteudo-principal" tabIndex={-1}>
        <article className="section">
          <div className="container" style={{ maxWidth: '820px' }}>
            <nav className="breadcrumbs" aria-label="Caminho da página"><Link href="/">Início</Link><span>/</span><Link href="/conteudo">Guias</Link></nav>
            <span className="section-tag">Operação &amp; prevenção</span>
            <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', lineHeight: 1.12, margin: '1rem 0' }}>
              Por que acompanhar pneus e ocorrências na operação
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: 1.75, marginBottom: '2rem' }}>
              Um pneu passa por diferentes posições, veículos, leituras, reparos e ciclos de uso. Registrar esses eventos ajuda a transformar uma sequência de ocorrências isoladas em um histórico que pode ser analisado.
            </p>

            <div className="card" style={{ marginBottom: '1.5rem' }}>
              <h2 style={{ fontSize: '1.35rem', marginBottom: '.75rem' }}>Ocorrências contam parte da história</h2>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.75 }}>
                Perfurações, perdas de pressão, reparos, recapagens e mudanças de posição interferem na leitura do desempenho do pneu. Quando esses eventos ficam registrados junto com datas e quilometragem, é possível interpretar melhor o que aconteceu durante o uso.
              </p>
            </div>

            <div className="card" style={{ marginBottom: '1.5rem' }}>
              <h2 style={{ fontSize: '1.35rem', marginBottom: '.75rem' }}>Leituras permitem acompanhar evolução</h2>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.75 }}>
                Sulco, quilometragem e pressão, quando disponíveis, ajudam a observar a evolução do pneu ao longo do tempo. O valor de uma leitura aumenta quando ela pode ser comparada com registros anteriores do mesmo pneu e do mesmo ciclo de uso.
              </p>
            </div>

            <div className="card" style={{ marginBottom: '1.5rem' }}>
              <h2 style={{ fontSize: '1.35rem', marginBottom: '.75rem' }}>Posição e veículo também importam</h2>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.75 }}>
                Um mesmo pneu pode mudar de posição ou de veículo. Manter esse histórico evita que medições sejam analisadas fora de contexto e ajuda a entender em que condição cada trecho de uso aconteceu.
              </p>
            </div>

            <div className="card" style={{ marginBottom: '2rem' }}>
              <h2 style={{ fontSize: '1.35rem', marginBottom: '.75rem' }}>Tratado e controle precisam de contexto comparável</h2>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.75 }}>
                Em testes com Flat Free, separar pneus tratados e pneus de controle permite acompanhar diferenças de ocorrências, desgaste e quilometragem observada. A comparação é mais útil quando os grupos têm registros consistentes e condições de uso conhecidas.
              </p>
            </div>

            <section className="callout reading-content"><h2>Exemplo ilustrativo de registro</h2><p>Os dados abaixo são fictícios e não representam um resultado do Flat Free.</p><dl className="definition-cards"><div><dt>Condição inicial — pneu PN-EXEMPLO</dt><dd>1º de novembro: 100.000 km no veículo, sulco de 12,0 mm, pressão registrada conforme a especificação da operação.</dd></div><div><dt>Segunda leitura</dt><dd>15 de novembro: 104.000 km no mesmo veículo, sulco de 11,6 mm. Percurso observado: 4.000 km; desgaste observado: 0,4 mm.</dd></div></dl><p>Registre também posição, instrumento, responsável, condições de uso e ocorrências entre as leituras. Mudança de veículo, recapagem ou inconsistência de medição exige contextualizar o intervalo.</p><h2>O que comparar em um piloto</h2><p>Defina previamente período, tipo de pneu e operação. Registre tratados e controles em condições comparáveis e documente diferenças de carga, percurso e manutenção. Uma diferença isolada não demonstra, por si só, efeito do produto.</p><p><Link href="/produto/referencias">Entenda também os critérios de dosagem →</Link></p><p className="editorial-note">Conteúdo editorial Flat Free Brasil · Atualizado em 6 de dezembro de 2026.</p></section>
            <div className="home-tech-journey-cta">
              <div className="home-tech-cta-copy">
                <h4>Tem uma frota?</h4>
                <p>Conheça a jornada de teste, acompanhamento e comparação de pneus com Flat Free.</p>
              </div>
              <div className="home-tech-cta-actions">
                <Link href="/frotas" className="btn btn-primary">
                  Flat Free para frotas
                </Link>
                <Link href="/conteudo" className="btn btn-outline">
                  Ver outros conteúdos
                </Link>
              </div>
            </div>
          </div>
        </article>
      </main>
      <PublicFooter />
    </>
  )
}
