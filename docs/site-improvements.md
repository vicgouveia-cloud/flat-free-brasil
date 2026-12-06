# Lotes de melhoria — 6 de dezembro de 2026

1. Atendimento por perfil: nome único para particular, rótulos e campos complementares opcionais.
2. Calculadora: entrada mobile, resultados por medida, estimativas e pendências preservadas.
3. Home: categoria explícita e texto/ação antes da imagem no celular.
4. Produto: indicação, cuidados, perguntas frequentes, referências de dose e atendimento institucional.
5. UI compartilhada: marca legível, navegação, contraste, foco, redução de movimento e pulo de conteúdo.
6. Plataforma: menu mobile recolhível, alvos de posição maiores, legenda e ações com nomes acessíveis.
7. SEO e conteúdo: três guias novos, artigo de acompanhamento ampliado, sitemap, metadados e dados estruturados.
8. Desempenho: fontes locais, subconjunto de ícones e negociação de imagens AVIF/WebP.

## Limites de conteúdo

A página de referências usa a consolidação registrada em docs/dosage-sources.md. Não publica arquivos originais ausentes, laudos, certificações, endereços, CNPJ, percentuais de economia, pontos de atendimento ou condições comerciais não confirmados. Os exemplos operacionais estão identificados como fictícios. O acesso de gestão continua sendo demonstração com dados locais.

## Fontes e ícones

Fontes Inter e Montserrat variáveis provenientes do repositório oficial google/fonts, reduzidas para caracteres latinos e pontuação usados no site. Ícones Font Awesome Free 6.4.0 reduzidos às classes presentes em app e components. Licenças em public/licenses; lista em docs/font-subsets.json. Novos ícones exigem atualizar o subconjunto. A classe fa-tire usa o símbolo circle-dot da coleção gratuita.

## Medição

A tentativa de obter o baseline pela API pública do PageSpeed Insights retornou HTTP 429 (limite de requisições). Não há nota Lighthouse nem declaração de aprovação dos Core Web Vitals baseada nessa chamada. Os tamanhos de recursos e as verificações de interface são registrados separadamente após o build.

## Verificação da integração

- Build de produção e validação TypeScript sem erros.
- Testes existentes de dosagem e aceitação: todos passaram, incluindo doses canônicas, conflitos, estimativas e transferência de itens.
- Inspeção HTTP de 18 páginas e 26 destinos internos: respostas corretas, um H1 por página, canonicals públicos esperados, JSON-LD válido e ausência de folhas de fonte externas.
- Navegador: home em desktop e 390 px; produto e FAQ; guias e tema escuro; plataforma em 390 e 360 px, menu recolhível, desenho e formulário de montagem. Alvos de posição livre: 44 × 64 px.
- Ajustes encontrados no navegador: marca mobile e largura do cabeçalho; contraste da introdução dos guias.
- Imagem principal testada a 640 px: 76.814 bytes (WebP q75 publicado antes) para 24.872 bytes (AVIF q65 local), redução de cerca de 68% nessa amostra. Formatos e qualidade diferentes; não é uma medida de tempo de carregamento.
- Fontes de ícones: 258.144 bytes na distribuição original para 5.384 bytes no subconjunto local. Fontes de texto variáveis locais: 111.360 bytes no total.
- Nenhum e-mail real foi enviado durante estas verificações.

- A suíte de e-mail continha uma comparação byte a byte com o formulário e a API de um commit anterior à troca para Formspree. A comparação foi removida; as verificações de segurança privadas foram preservadas. A nova suíte test:contact verifica a API pública com provedor simulado: campos obrigatórios, honeypot, destino permitido, nome único com itens calculados e falha do provedor. Nenhuma chamada de teste envia mensagem real.
