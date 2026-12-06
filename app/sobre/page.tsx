import Link from 'next/link'
import PublicArticle from '@/components/PublicArticle'
import { publicMetadata } from '@/lib/site-metadata'
export const metadata = publicMetadata('Sobre e atendimento', 'Conheça os caminhos de atendimento da Flat Free Brasil para veículos, frotas, revenda e aplicação.', '/sobre')
export default function SobrePage() { return <PublicArticle category="Flat Free Brasil" title="Produto, orientação e acompanhamento." intro="Este site reúne informações sobre Flat Free, consulta de dosagem e atendimento para quem utiliza, aplica ou fornece o produto.">
<h2>Como podemos orientar</h2><ul><li><Link href="/meu-veiculo">Veículo particular:</Link> indicação, dose e consulta de atendimento na sua região.</li><li><Link href="/frotas">Frotas:</Link> fornecimento e definição de teste com acompanhamento.</li><li><Link href="/parceiros">Revenda e aplicação:</Link> consulta de fornecimento, equipamentos e orientações de uso.</li></ul>
<h2>Canais de atendimento</h2><p>Use o <Link href="/solicitar">formulário de atendimento</Link> ou o e-mail <a href="mailto:contato@flatfreebrasil.com.br">contato@flatfreebrasil.com.br</a>. Informe cidade, perfil e medida dos pneus, quando disponível. Preço, estoque, prazo e disponibilidade regional são confirmados durante o atendimento.</p>
<h2>Informações técnicas</h2><p>Consulte a <Link href="/produto">página do produto</Link> e as <Link href="/produto/referencias">referências da calculadora</Link>. Para instruções específicas, peça a documentação vigente antes da aplicação.</p>
<h2>Gestão em demonstração</h2><p>A <Link href="/app">plataforma demonstrativa</Link> usa dados fictícios armazenados no navegador. Ela permite conhecer os registros e as telas; não representa uma conta de produção nem armazenamento em servidor.</p>
</PublicArticle> }
