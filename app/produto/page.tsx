import Link from 'next/link'
import Image from 'next/image'
import HomeNav from '@/components/HomeNav'
import PublicFooter from '@/components/PublicFooter'
import { publicMetadata } from '@/lib/site-metadata'

export const metadata = publicMetadata('Selante preventivo para pneus Flat Free', 'Entenda como o Flat Free é aplicado, consulte indicação, cuidados e dosagem e solicite orientação para seu veículo ou frota.', '/produto')
const questions = [
  ['O que é Flat Free?', 'É um selante aplicado no interior do pneu para atuar em perfurações compatíveis na banda de rodagem e ajudar a reduzir a perda de pressão associada a esses eventos.'],
  ['Vacina de pneu é a mesma coisa que selante preventivo?', 'Vacina de pneu é um nome popular usado para selantes preventivos aplicados no interior do pneu. Flat Free pertence a essa categoria e atua em perfurações compatíveis na banda de rodagem. Isso não torna o pneu imune a furos nem dispensa inspeções, calibragem e avaliação de danos.'],
  ['Serve para qualquer pneu ou perfuração?', 'A indicação deve considerar o pneu, o veículo, o tipo de dano e a operação. A atuação descrita é na banda de rodagem; não presuma cobertura para cortes, laterais ou danos estruturais. Confirme a aplicação com a equipe.'],
  ['Como saber a quantidade por pneu?', 'Consulte a medida completa na lateral do pneu e use a calculadora. Doses de referência, estimativas e itens que exigem confirmação são apresentados separadamente. Uma medida pendente não entra no total calculado.'],
  ['A aplicação dispensa a calibragem e a inspeção?', 'Não. Continue seguindo as orientações do fabricante do pneu e do veículo para pressão, inspeção, manutenção e avaliação de danos. A indicação do selante não substitui esses cuidados.'],
  ['Como comprar ou encontrar aplicação?', 'Informe seu perfil e sua cidade no atendimento. Disponibilidade de produto, ponto de aplicação, equipamento, prazo e condições comerciais são confirmados pela equipe.'],
  ['Há garantia de economia ou aumento da vida útil?', 'Esta apresentação não estabelece um percentual garantido. Em frotas, o teste deve registrar condição inicial, aplicação, leituras e ocorrências em condições comparáveis antes de avaliar resultados.'],
]
export default function ProdutoPage() {
  const site = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://flatfreebrasil.com.br'
  // Commercial terms are confirmed by quote; don't claim product-rich-result eligibility with invented offers or ratings.
  const data = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${site}/produto#webpage`,
    url: `${site}/produto`,
    name: 'Selante preventivo para pneus Flat Free',
    description: 'Entenda como o Flat Free é aplicado, consulte indicação, cuidados e dosagem e solicite orientação para seu veículo ou frota.',
    inLanguage: 'pt-BR',
    isPartOf: { '@id': `${site}/#website` },
  }
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} /><HomeNav /><main id="conteudo-principal">
    <section className="home-product-hero"><div className="container home-product-hero-grid"><div className="home-product-hero-copy"><span className="home-product-hero-eyebrow">Conheça o produto</span><h1>Flat Free: <span>selante preventivo para pneus.</span></h1><p className="home-product-hero-description">Aplicado no interior do pneu, atua em perfurações compatíveis na banda de rodagem. A escolha começa pela indicação correta e pela dose adequada à sua aplicação.</p><div className="home-product-hero-actions"><Link href="/calculadora" className="btn btn-primary">Consultar dosagem</Link><Link href="/solicitar" className="btn btn-secondary">Consultar indicação</Link></div></div><figure className="home-product-hero-visual"><Image src="/images/flat-free-product-hero.png" width={1536} height={1024} alt="Balde Flat Free com equipamento ilustrativo de aplicação" quality={65} priority sizes="(max-width:900px) 90vw, 660px" /><figcaption>Balde industrial de 5 galões US, aproximadamente 18,9 litros. Consulte disponibilidade e equipamento no atendimento.</figcaption></figure></div></section>
    <section className="section"><div className="container reading-content"><h2>Da escolha à aplicação</h2><ol className="steps-list"><li><strong>Identifique o pneu e o uso.</strong> Informe medida completa, modelo do veículo e condições da operação.</li><li><strong>Consulte a dose.</strong> A calculadora distingue referências do catálogo de estimativas e medidas que precisam de revisão.</li><li><strong>Confirme a aplicação.</strong> Combine com o atendimento a indicação, o procedimento e o equipamento adequado. A aplicação é orientada pela válvula, conforme o conjunto utilizado.</li><li><strong>Mantenha o acompanhamento.</strong> Registre aplicação e dose e continue as inspeções e a manutenção dos pneus.</li></ol>
    <div className="callout"><h2>Antes de decidir</h2><p>Não trate o selante como solução para qualquer dano. Pneus com perda de pressão, cortes ou deformações precisam de avaliação adequada. Para compatibilidades específicas e instruções completas, solicite a documentação técnica vigente à equipe.</p></div>
    <h2>Uma jornada para cada necessidade</h2><div className="action-row"><Link className="btn btn-outline" href="/meu-veiculo">Meu veículo</Link><Link className="btn btn-outline" href="/frotas">Frotas e testes</Link><Link className="btn btn-outline" href="/parceiros">Revenda e aplicação</Link></div>
    <h2>Perguntas frequentes</h2><div className="faq-list">{questions.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
    <h2>Referências e dosagem</h2><p>O catálogo da calculadora foi consolidado a partir de tabelas históricas e documentos de aplicação registrados no projeto. Essas referências de dose não são um laudo de desempenho.</p><p><Link href="/produto/referencias">Veja as referências, os critérios e as limitações da calculadora →</Link></p>
    <p><Link href="/solicitar">Solicitar documentação técnica e orientação de aplicação →</Link></p></div></section>
  </main><PublicFooter /></>
}
