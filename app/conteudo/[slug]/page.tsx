import { notFound } from 'next/navigation'
import Link from 'next/link'
import PublicArticle from '@/components/PublicArticle'
import { guides } from '@/lib/guides'
import { publicMetadata } from '@/lib/site-metadata'

export function generateStaticParams() { return guides.map(g => ({ slug: g.slug })) }
export const dynamicParams = false
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const guide = guides.find(g => g.slug === slug)
  if (!guide) return {}
  const metadata = publicMetadata(guide.title, guide.description, `/conteudo/${guide.slug}`)
  return { ...metadata, openGraph: { ...metadata.openGraph, type: 'article' } }
}
export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const guide = guides.find(g => g.slug === slug)
  if (!guide) notFound()
  const site = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://flatfreebrasil.com.br'
  const url = `${site}/conteudo/${guide.slug}`
  const data = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Article', headline: guide.title, description: guide.description, mainEntityOfPage: url, datePublished: '2026-12-06', dateModified: '2026-12-06', author: { '@type': 'Organization', name: 'Flat Free Brasil', url: `${site}/sobre` }, publisher: { '@type': 'Organization', name: 'Flat Free Brasil', url: site } },
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Início', item: site }, { '@type': 'ListItem', position: 2, name: 'Guias', item: `${site}/conteudo` }, { '@type': 'ListItem', position: 3, name: guide.title, item: url }] },
  ] }
  return <PublicArticle title={guide.title} intro={guide.description} category={guide.category}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
    <p className="editorial-note">Conteúdo editorial Flat Free Brasil · Publicado em <time dateTime="2026-12-06">6 de dezembro de 2026</time></p>
    {guide.sections.map(section => <section key={section.title}><h2>{section.title}</h2>{section.paragraphs.map(p => <p key={p}>{p}</p>)}</section>)}
    <p className="editorial-note">Referências de dose: catálogo consolidado do projeto e documentação histórica de aplicação. <Link href="/produto/referencias">Consulte os critérios e as limitações</Link>.</p>
    <div className="action-row"><Link className="btn btn-outline" href="/produto">Conhecer o produto</Link><Link className="btn btn-outline" href="/conteudo">Ver todos os guias</Link></div>
  </PublicArticle>
}
