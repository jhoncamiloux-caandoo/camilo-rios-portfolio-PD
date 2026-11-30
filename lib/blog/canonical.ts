/* Endereço oficial (canônico) de cada artigo do blog.

   O blog principal fica no outro portfólio, publicado no GitHub Pages:
   https://jhoncamiloux-caandoo.github.io/portfolio/blog/pt/<slug>
   (a cópia na Vercel desse site, jhon-camilo-portfolio-product-designer.vercel.app, já declara
   esse mesmo endereço como canônico, então apontamos direto para ele, sem cadeia).

   Os artigos da lista abaixo existem lá em português: aqui eles continuam no ar, mas dizem ao
   Google que o original é o de lá, e saem do sitemap deste site. Artigos fora da lista
   (ainda não publicados lá) seguem com o canônico neste site.
   Ao publicar um artigo novo lá, acrescente o slug aqui. */

const SITE = "https://camilo-rios-portfolio.vercel.app";
export const PRIMARY_BLOG = "https://jhoncamiloux-caandoo.github.io/portfolio/blog/pt";

export const ON_PRIMARY = new Set<string>([
  "12-metricas-de-ux",
  "acessibilidade-digital-melhora-a-experiencia-de-todos",
  "acessibilidade-qualidade-de-produto",
  "atomic-ux-research",
  "carrossel-vivo-do-briefing-a-batida",
  "claude-md-regras-para-ia-animar-bem",
  "como-a-ia-faz-video-carrossel-animado",
  "como-o-ux-traz-retorno-para-o-negocio",
  "contexto-novo-material-do-design",
  "criatividade-e-estrategia-no-design-de-produto",
  "cro-2026-investigar-decisoes",
  "cro-transformar-duvidas-em-experimentos",
  "dados-precisam-de-historia",
  "dados-sao-valiosos-o-que-fazer-com-eles",
  "dashboard-bonito-nao-basta",
  "dashboard-metricas-em-prioridades",
  "descoberta-de-produtos-pesquisa-com-ia",
  "design-alem-do-design-produto-growth-negocio",
  "design-centrado-no-usuario-novo-paradigma",
  "design-e-credibilidade-da-empresa",
  "design-systems-como-criar-e-manter",
  "design-thinking-resolver-problemas",
  "do-ux-ao-ceo-designers-na-lideranca",
  "double-diamond-papel-do-ux-designer",
  "funcionalidade-de-ia-uso-nao-e-valor",
  "gastar-menos-tokens-habilidade-de-design",
  "habilidades-mais-procuradas-designer-ux",
  "ia-acelera-mas-ate-que-ponto",
  "ia-agentes-ux-desenhar-limites",
  "ia-cria-interface-quem-decide-se-e-boa",
  "ia-na-gestao-de-produtos",
  "ia-na-user-interface-futuro-do-design",
  "ia-transformando-prototipagem-e-design-de-interfaces",
  "ia-vai-transformar-seu-trabalho-como-ux-designer",
  "landing-page-entender-por-que-nao-converte",
  "landing-page-promessa-experiencia-acao",
  "lgpd-nas-pesquisas-ux",
  "licoes-de-nao-me-faca-pensar",
  "movimento-com-peso-linear-suave-mola",
  "novo-skill-do-designer-dizer-o-que-quer",
  "o-diretor-e-o-critico-ia-com-rodadas-de-critica",
  "olhar-critico-vale-mais-que-ferramentas",
  "pergunta-generica-interface-generica",
  "personalizacao-sem-contexto-piora-experiencia",
  "pesquisa-com-usuarios-na-era-da-ia",
  "product-designer-que-conversa-com-codigo",
  "prompt-virou-parte-do-processo-de-design",
  "provar-impacto-de-ux-sem-roi",
  "quando-a-ia-age-desenhar-controle",
  "referencia-sem-copia-identidade-da-marca",
  "rive-e-phase-movimento-no-design",
  "transformar-dados-em-decisao",
  "ux-e-growth-nao-deveriam-trabalhar-separados",
  "whiteboard-challenge-ux-product-design",
  "design-system-preparado-para-ia",
  "ia-resume-entrevistas-entender-usuarios",
  "processo-de-design-nao-e-receita",
  "product-designer-precisa-entender-codigo",
  "time-adotou-ia-mudou-forma-de-construir-produto",
]);

export const isOnPrimary = (slug: string) => ON_PRIMARY.has(slug);

/** URL canônica absoluta do artigo. */
export const canonicalUrl = (slug: string) => (isOnPrimary(slug) ? `${PRIMARY_BLOG}/${slug}` : `${SITE}/blog/${slug}`);
