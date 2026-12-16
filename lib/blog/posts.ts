/* Blog próprio: o site é a fonte original; o Medium é canal de distribuição.
   Cada artigo é uma lista de blocos. Blocos "visual" apontam para um SVG
   animado em components/blog/visuals.tsx que explica a ideia do trecho. */

import type { Category } from "./categories";
export { CATEGORIES, type Category } from "./categories";

export type Block =
  | { type: "h2"; text: string }
  | { type: "p"; text: string; lead?: string }
  | { type: "ul"; items: string[] }
  | { type: "quote"; text: string }
  | { type: "code"; text: string; label?: string }
  | { type: "link"; slug: string; text: string }
  | { type: "video"; items: import("@/components/blog/blog-video").VideoItem[]; caption?: string }
  | { type: "scene"; id: string; data: Record<string, unknown> }
  | { type: "visual"; id?: string; data?: import("@/components/blog/visuals-kit").VisualData; caption: string }
  /** Visual interativo de um case (components/blog/case-visuals). */
  | { type: "case"; id: string; caption?: string }
  /** SVG editorial em public/images/articles/<artigo>/ (versão animada + -static.svg). */
  | ({ type: "figure" } & import("@/components/blog/article-figure").FigureBlock);

export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string;
  category: Category;
  tags: string[];
  cover?: string;
  coverArt?: { icons: string[] };
  /** A capa aparece só nos cards e no compartilhamento; no artigo, o primeiro bloco é a versão animada dela. */
  coverInCards?: boolean;
  updateNote?: string;
  /** Data da última revisão (AAAA-MM-DD), usada em dateModified e no sitemap. */
  updated?: string;
  /** Laboratório de motion: título cinético e cenas em tela cheia. */
  lab?: boolean;
  sources?: string[];
  /** "Em resumo": 3 a 4 frases que respondem o artigo sozinhas (GEO). */
  summary?: string[];
  /** Título e resumo só para buscadores, quando os da página são longos demais. */
  seoTitle?: string;
  seoDescription?: string;
  mediumUrl?: string;
  readMinutes: number;
  related: { href: string; title: string; body: string };
  blocks: Block[];
};

import { mediumPosts } from "./posts-medium";
import { POST_EXTRAS } from "./post-extras";
import { promptPosts } from "./posts-prompt";
import { croPosts } from "./posts-cro";
import { advancedPosts } from "./posts-advanced";
import { trendPosts } from "./posts-2026";
import { tutorialPosts } from "./posts-tutoriais";
import { processPosts } from "./posts-processo";
import { aiProductPosts } from "./posts-ia-produto";
import { acquireArticle } from "./post-case-acquire";
import { intelligenceArticle } from "./post-case-intelligence";
import { scaleArticle } from "./post-case-scale";

const basePosts: Post[] = [
{
  "slug": "como-o-ux-traz-retorno-para-o-negocio",
  "title": "Como o UX traz retorno para o negócio e como demonstrar isso",
  "description": "UX não é custo, é estratégia de crescimento. As métricas de negócio que o UX move (conversão, retenção e CAC), como medir cada uma e como apresentar o resultado para gestores.",
  "date": "2025-02-23",
  "updated": "2026-11-05",
  "category": "growth",
  "tags": [
    "UX",
    "Métricas",
    "Product Design",
    "Growth"
  ],
  "cover": "/blog/ux-retorno-negocio.webp",
  "mediumUrl": "https://medium.com/@jhoncamiloux/como-o-ux-traz-retorno-para-o-neg%C3%B3cio-e-como-demonstrar-isso-59d1dedd0b6c",
  "readMinutes": 6,
  "updateNote": "Revisado em novembro de 2026: corrigi a origem do “botão de 300 milhões” (Jared Spool, não a Amazon), troquei números sem fonte por exemplos ilustrativos e incluí o que muda com a IA.",
  "summary": [
    "UX gera retorno quando está ligado a métricas de negócio: conversão, retenção e custo de aquisição de cliente.",
    "O caso do “botão de 300 milhões”, contado por Jared Spool em 2009, envolve um grande e-commerce não nomeado, não a Amazon: trocar “Registrar” por “Continuar” tirou um obstáculo do checkout.",
    "Cada métrica tem seu jeito de medir: teste A/B e funil para conversão, coortes e ativação para retenção, origem dos novos usuários para CAC.",
    "Com a IA, produzir telas ficou barato; o valor do designer está em escolher o problema certo e provar o efeito com o mesmo KPI antes e depois."
  ],
  "sources": [
    "Jared Spool (User Interface Engineering), The $300 Million Button, 2009.",
    "Drew Houston, Dropbox: Startup Lessons Learned (apresentação), 2010.",
    "Baymard Institute, pesquisa de usabilidade de checkout em e-commerce (contínua)."
  ],
  "seoDescription": "O que o UX move no negócio (conversão, retenção e CAC), como medir cada métrica e como mostrar o resultado para gestores, com exemplos reais e a IA.",
  "related": {
    "href": "/cases/acquire",
    "title": "Clint Acquire",
    "body": "Na prática: uma landing page e um fluxo conversacional que concentraram 79% da demanda comercial."
  },
  "blocks": [
    {
      "type": "h2",
      "text": "UX não é apenas estética: é estratégia de crescimento"
    },
    {
      "type": "p",
      "text": "Muitos gestores ainda veem UX como um custo, um “extra” na construção do produto. Mas um bom UX mexe direto em conversão, retenção e receita. O exemplo mais famoso é o “botão de 300 milhões de dólares”, contado por Jared Spool (UIE, 2009). Muita gente atribui o caso à Amazon, mas não é: Spool fala de um grande e-commerce que ele não nomeia."
    },
    {
      "type": "p",
      "text": "A história: o checkout pedia login ou cadastro antes do pagamento. Nos testes, quem já era cliente esquecia a senha e quem era novo não queria criar conta só para comprar. A equipe trocou o botão “Registrar” por “Continuar” e avisou que dava para comprar sem cadastro. Segundo Spool, o número de clientes que concluíam a compra subiu 45% e a receita cresceu 300 milhões de dólares no primeiro ano. Nenhuma tela nova, nenhuma feature nova. Só um obstáculo a menos."
    },
    {
      "type": "p",
      "text": "Se você é UX Designer ou Product Manager e quer mostrar o impacto real do UX para o negócio, este artigo traz as métricas que importam, como medir cada uma e como apresentar o resultado de um jeito que convence. Vamos nessa?"
    },
    {
      "type": "h2",
      "text": "Como UX impacta as principais métricas de negócio"
    },
    {
      "type": "p",
      "text": "UX não pode ser só sobre “melhorar a experiência”. Ele precisa estar ligado a KPIs de negócio e ajudar a empresa a crescer. Estas são as métricas que o UX mais move:"
    },
    {
      "type": "visual",
      "id": "ux-kpi-map",
      "caption": "Uma melhoria de UX não fica na tela: ela chega em conversão, retenção e custo de aquisição, e daí na receita."
    },
    {
      "type": "h2",
      "text": "1. Conversão (taxa de conversão, CR)"
    },
    {
      "type": "p",
      "text": "Toda jornada precisa ser pensada para conversão. Vale para e-commerce, app, landing page e trial de SaaS."
    },
    {
      "type": "p",
      "lead": "Exemplo ilustrativo:",
      "text": "imagine um e-commerce em que muita gente abandona o carrinho na etapa de pagamento. A análise de UX mostra que o formulário de checkout pede dados demais, alguns repetidos. A equipe corta os campos que não são necessários para entregar o pedido e testa a versão curta contra a longa. É o tipo de problema que o Baymard Institute documenta há anos nas pesquisas de usabilidade de checkout: campo a mais é atrito a mais. O tamanho do ganho só o seu teste diz."
    },
    {
      "type": "visual",
      "id": "checkout-fields",
      "caption": "Exemplo ilustrativo: menos campos, menos atrito. O formulário encolhe e a conversão tende a subir."
    },
    {
      "type": "p",
      "lead": "Como medir:",
      "text": ""
    },
    {
      "type": "ul",
      "items": [
        "Teste A/B de versões diferentes de formulários e botões.",
        "Análise de funil, etapa por etapa, para achar onde as pessoas saem.",
        "Mapas de calor e gravação de sessão (Hotjar, Microsoft Clarity).",
        "Testes de usabilidade com usuários reais."
      ]
    },
    {
      "type": "h2",
      "text": "2. Retenção e engajamento"
    },
    {
      "type": "p",
      "text": "Um bom UX faz as pessoas quererem voltar. Se o produto é complicado ou frustrante, ele é abandonado, e todo o dinheiro gasto para trazer aquele usuário vai junto."
    },
    {
      "type": "p",
      "lead": "Exemplo ilustrativo:",
      "text": "pense num SaaS em que muita gente cria a conta e não volta na segunda semana. As entrevistas mostram que a pessoa não chega ao primeiro resultado útil sozinha. A equipe redesenha o onboarding: preenche o que já sabe, sugere o primeiro passo e mostra valor antes de pedir configuração. Se funcionar, aparece na curva de retenção: menos gente indo embora nas primeiras semanas."
    },
    {
      "type": "visual",
      "id": "retention-curve",
      "caption": "A curva de retenção: com um onboarding melhor, menos pessoas vão embora nas primeiras semanas."
    },
    {
      "type": "p",
      "lead": "Como medir:",
      "text": ""
    },
    {
      "type": "ul",
      "items": [
        "Análise de coorte para ver se quem entrou em cada período continua voltando.",
        "Taxa de ativação: quantos chegam ao primeiro resultado útil.",
        "Frequência de uso das funções principais."
      ]
    },
    {
      "type": "h2",
      "text": "3. Redução do CAC (Custo de Aquisição de Cliente)"
    },
    {
      "type": "p",
      "text": "Melhor UX significa mais gente indicando o produto por conta própria e menos dependência de mídia paga."
    },
    {
      "type": "p",
      "lead": "Exemplo real:",
      "text": "o Dropbox é o caso clássico. Drew Houston, cofundador, contou em 2010 (Startup Lessons Learned) que o programa de indicação, que dava espaço extra de armazenamento para quem indicava e para quem era indicado, virou um dos principais motores de crescimento da empresa, mais eficiente que a publicidade paga que eles tinham testado. O ponto de UX: indicar era simples, estava no fluxo e as duas partes ganhavam."
    },
    {
      "type": "visual",
      "id": "referral-loop",
      "caption": "O ciclo de indicação: cada usuário satisfeito traz o próximo, e o custo por cliente cai."
    },
    {
      "type": "p",
      "lead": "Como medir:",
      "text": ""
    },
    {
      "type": "ul",
      "items": [
        "Comparar o custo de aquisição antes e depois das melhorias de UX.",
        "Acompanhar a porcentagem de novos usuários vindos por indicação ou canal orgânico."
      ]
    },
    {
      "type": "h2",
      "text": "O que mudou com a IA: produzir ficou barato, provar valor continua sendo trabalho seu"
    },
    {
      "type": "p",
      "text": "Quando escrevi a primeira versão deste texto, uma tela nova levava dias. Hoje, com Figma Make, Claude ou Cursor, uma pessoa sai do contexto para um protótipo navegável, ou até para código, em poucas horas. Isso muda a conversa sobre retorno de UX: o custo de produzir caiu, então o que diferencia o trabalho de design é escolher o problema certo e provar que a mudança moveu um número do negócio."
    },
    {
      "type": "ul",
      "items": [
        "Use a IA para ler em escala o que antes ficava parado: transcrições de entrevistas, tickets de suporte, comentários de NPS. Ela agrupa e resume, você confere e decide.",
        "Gere mais variações para testar, mas deixe o teste A/B decidir. Variação gerada rápido não é variação validada.",
        "Não confunda velocidade de entrega com resultado. “Entregamos o dobro de telas” não é KPI de negócio; conversão, retenção e CAC são."
      ]
    },
    {
      "type": "h2",
      "text": "Como demonstrar o valor do UX para os gestores"
    },
    {
      "type": "p",
      "text": "Agora que você sabe que UX impacta o negócio, como convencer quem decide? Algumas estratégias que funcionam:"
    },
    {
      "type": "p",
      "lead": "Fale a língua do negócio:",
      "text": "evite termos técnicos e foque no impacto financeiro."
    },
    {
      "type": "p",
      "lead": "Mostre dados antes e depois:",
      "text": "apresente o mesmo KPI antes e depois, medido do mesmo jeito, e explique o que mais mudou no período."
    },
    {
      "type": "p",
      "lead": "Conecte UX aos KPIs da empresa:",
      "text": "se o objetivo é aumentar vendas, mostre como o UX melhora conversão e retenção."
    },
    {
      "type": "visual",
      "id": "before-after",
      "caption": "O que convence gestores: o mesmo KPI, antes e depois, ligado à mudança de UX que explica a diferença."
    },
    {
      "type": "h2",
      "text": "Conclusão: UX não é custo, é investimento"
    },
    {
      "type": "p",
      "text": "Bem feito, UX gera crescimento, reduz custos e melhora a satisfação dos clientes. Não se trata de deixar o site bonito, e sim de tirar obstáculos entre a pessoa e o que ela veio fazer. Com a IA acelerando a produção, essa habilidade de escolher o obstáculo certo e provar o efeito vale ainda mais."
    },
    {
      "type": "p",
      "text": "Agora me conta: você já conseguiu provar o valor do UX na sua empresa?"
    }
  ]
},
  ...mediumPosts,
  ...promptPosts,
  ...tutorialPosts,
  ...croPosts,
  ...trendPosts,
  ...advancedPosts,
  ...processPosts,
  ...aiProductPosts,
  // Cases que viraram artigo (Intelligence, Acquire, Scale)
  acquireArticle,
  intelligenceArticle,
  scaleArticle,
];

/* Resumo "Em resumo" e título/descrição só para buscadores ficam em post-extras.ts. */
export const posts: Post[] = basePosts.map((p) => ({ ...POST_EXTRAS[p.slug], ...p }));

export const allPosts = posts;

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

/* O que um card do blog precisa; o texto do artigo não vai para o navegador. */
export type PostCard = Pick<Post, "slug" | "title" | "description" | "date" | "category" | "cover" | "coverArt" | "readMinutes" | "mediumUrl">;
export const toCard = ({ slug, title, description, date, category, cover, coverArt, readMinutes, mediumUrl }: Post): PostCard => ({ slug, title, description, date, category, cover, coverArt, readMinutes, mediumUrl });
