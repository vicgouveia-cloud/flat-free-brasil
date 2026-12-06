import Link from 'next/link'
import HomeNav from './HomeNav'
import PublicFooter from './PublicFooter'

export default function PublicArticle({ title, intro, category = 'Produto e aplicação', children }: { title: string; intro: string; category?: string; children: React.ReactNode }) {
  return <><HomeNav /><main id="conteudo-principal"><article className="section"><div className="container reading-content">
    <nav aria-label="Caminho da página" className="breadcrumbs"><Link href="/">Início</Link><span aria-hidden="true">/</span><Link href="/conteudo">Guias</Link></nav>
    <span className="section-tag">{category}</span><h1>{title}</h1><p className="reading-intro">{intro}</p>
    {children}
    <aside className="callout"><h2>Precisa de orientação para sua aplicação?</h2><p>Informe medida dos pneus, veículo, cidade e tipo de uso. A equipe orienta sobre indicação, dosagem e fornecimento.</p><div className="action-row"><Link className="btn btn-primary" href="/solicitar">Falar com a Flat Free</Link><Link className="btn btn-outline" href="/calculadora">Consultar dosagem</Link></div></aside>
  </div></article></main><PublicFooter /></>
}
