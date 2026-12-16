/* Artigo derivado do case Clint Scale (lib/i18n/dictionaries/scale.ts e scale-lab.ts). */
import type { Post } from "./posts";

export const scaleArticle: Post = {
  slug: "clint-scale-design-system-para-experimentos",
  title: "Clint Scale: como criamos um design system para acelerar os experimentos de Growth",
  description:
    "A história do Scale, o design system da Clint: tokens, componentes, IA e governança para cada campanha nova nascer mais rápido e consistente.",
  date: "2026-12-14",
  category: "ds",
  tags: ["Design System", "Growth", "IA", "Tokens"],
  cover: "/blog/clint-scale-design-system-para-experimentos.webp",
  coverInCards: true,
  readMinutes: 6,
  summary: [
    "O Scale é o design system que criamos na Clint, num time de dois product designers, para o time de Growth lançar páginas e campanhas sem redesenhar tudo a cada experimento.",
    "As decisões centrais foram tokens em três camadas (primitivo, semântico e componente), uma escala fixa de espaçamento, componentes reais em todos os estados e contraste calculado a partir dos tokens.",
    "A IA entrou de dois jeitos: componentes próprios para explicar os produtos de IA da Clint e um sistema organizado para que agentes de IA gerem interfaces dentro das mesmas decisões.",
    "Os números do case pedem contexto: os 47% mais rápido vêm de um estudo controlado da Sparkbox, e os 70 a 85% menos tokens de IA são uma estimativa nossa, não um estudo publicado.",
  ],
  related: {
    href: "/cases/clint-site",
    title: "Site Clint 2026",
    body: "O mesmo raciocínio aplicado de ponta a ponta: o novo site da Clint, desenhado e implementado com design system próprio, do Figma ao código.",
  },
  blocks: [
    {
      type: "case",
      id: "scale-hero",
      caption: "Valores soltos viram tokens, e os tokens viram produto."
    },
    {
      type: "p",
      text: "Quando uma empresa cresce, ela cria mais páginas, mais campanhas e mais testes. Na Clint, cada página nova chegava com o seu próprio botão, o seu próprio card e o seu próprio campo de formulário. Somadas, essas pequenas diferenças viravam retrabalho."
    },
    {
      type: "p",
      text: "Este artigo conta como criamos o Scale, um design system feito para o time de Growth testar ideias mais rápido sem perder a consistência do produto. O time do projeto era de dois product designers, e eu fui um deles."
    },
    {
      type: "h2",
      text: "O contexto: crescer sem multiplicar o retrabalho"
    },
    {
      type: "p",
      text: "A Clint faz produtos de IA para times de vendas, com boa parte da história acontecendo no WhatsApp. O time de Growth vive de experimentos: uma landing page nova, uma campanha, uma variação de oferta. Cada experimento é uma página nova."
    },
    {
      type: "p",
      text: "O problema não era um botão feio. Era a soma de detalhes: uma cor um pouco diferente, um raio de borda diferente, um espaçamento diferente, uma tipografia diferente. Crescimento aumenta o número de experiências. Sem sistema, também aumenta o retrabalho."
    },
    {
      type: "case",
      id: "scale-before",
      caption: "A mesma interface antes e depois do sistema."
    },
    {
      type: "p",
      text: "Para o negócio, isso significava campanhas mais lentas. Para o time, significava repetir as mesmas decisões visuais a cada página, em vez de focar no que estava sendo testado."
    },
    {
      type: "p",
      text: "Antes de seguir, três termos que aparecem bastante no texto:"
    },
    {
      type: "ul",
      items: [
        "Design system: o conjunto de regras, valores e peças prontas que um time usa para construir interfaces do mesmo jeito.",
        "Token: um valor de design com nome, guardado num lugar só, como a cor do botão principal. Quando o valor muda, tudo que usa o token muda junto.",
        "Componente: uma peça de interface pronta e reutilizável, como um botão, um campo de formulário ou um balão de conversa."
      ]
    },
    {
      type: "h2",
      text: "As decisões principais"
    },
    {
      type: "p",
      lead: "1. Tokens em três camadas.",
      text: "Os primitivos guardam o valor bruto, como um tom de roxo. Os semânticos dizem para que esse valor serve, como “fundo do botão principal”. Os de componente aplicam a decisão na peça. O porquê: trocar o tema vira mudar uma camada, não caçar códigos de cor espalhados pelo projeto. O designer escolhe um token e o produto inteiro herda a decisão."
    },
    {
      type: "case",
      id: "scale-tokens",
      caption: "Toque em um token e siga a decisão até a peça final."
    },
    {
      type: "case",
      id: "scale-live",
      caption: "Mude uma regra e veja a interface inteira responder."
    },
    {
      type: "p",
      lead: "2. Uma escala, não um palpite.",
      text: "Toda distância vem da mesma escala, de 4 em 4 pixels. O container tem no máximo 1200px, o espaço entre colunas é de 24px e o respiro entre seções é de 96px. A tipografia é a Poppins, com uma escala definida do título principal ao texto de apoio. O porquê: qualquer página nova nasce consistente, sem decisão improvisada."
    },
    {
      type: "case",
      id: "scale-spacing",
      caption: "Passe pelos valores da escala para ver onde cada um aparece."
    },
    {
      type: "p",
      lead: "3. Componentes reais, em todos os estados.",
      text: "Os componentes partem do que já estava em produção: o botão de chamada para ação, a barra de prompt, o chip de sugestão de agente e o balão de conversa. Cada um vive num arquivo só e aparece nos estados padrão, hover, foco, desabilitado, carregando e erro. O porquê: quem edita esse arquivo muda todas as páginas que usam o componente, e cada campanha nova herda isso sem esperar o handoff, que é a passagem do design para o desenvolvimento."
    },
    {
      type: "case",
      id: "scale-components",
      caption: "Escolha um componente e troque o estado."
    },
    {
      type: "p",
      lead: "4. Acessibilidade calculada desde o token.",
      text: "O contraste entre texto e fundo é calculado a partir dos tokens, não conferido no fim. Foi assim que vimos que o roxo da marca não passa como cor de texto sobre fundo escuro. Por isso existe um token de texto separado. O texto do botão principal tem contraste de 6,28:1, acima dos 4,5:1 que a norma WCAG AA pede para texto normal. A regra que ficou: cor da marca não é automaticamente cor de texto."
    },
    {
      type: "case",
      id: "scale-contrast",
      caption: "Teste uma combinação e veja se ela passa na norma."
    },
    {
      type: "h2",
      text: "A IA dentro do sistema"
    },
    {
      type: "p",
      text: "A IA entrou no Scale de dois jeitos. O primeiro é no próprio produto. Cada produto de IA da Clint precisa comunicar a mesma promessa de formas diferentes, e não queríamos que tudo parecesse um chatbot genérico. Em vez de reinventar a cada página, o sistema ganhou três peças reutilizáveis:"
    },
    {
      type: "ul",
      items: [
        "Assinatura de IA: a frase que resume a promessa antes de qualquer prova. A pessoa descreve, a Clint executa.",
        "Nuvem de comandos: trilhas de comandos reais que mostram a amplitude da IA sem empilhar cards, feita só com CSS, sem JavaScript.",
        "Inteligência de reuniões: transcrição, score e insight juntos, para transformar “a IA analisa suas reuniões” em algo visível sem depender de vídeo."
      ]
    },
    {
      type: "p",
      text: "Prompt, status, resposta, agente, ação e insight também viraram peças do sistema, não telas soltas. Quando alguém pede um agente, a interface se monta com elas."
    },
    {
      type: "case",
      id: "scale-agent",
      caption: "Um pedido vira um agente, montado com as peças do sistema."
    },
    {
      type: "p",
      text: "O segundo jeito é a IA como quem constrói. Agentes de IA que geram código também desenham interface. Sem tokens e componentes, cada geração inventa cores, espaçamentos e componentes diferentes. Com o sistema, o pedido deixa de ser “crie uma landing page” e passa a ser “use os tokens e componentes do produto”. A IA gera dentro das mesmas decisões."
    },
    {
      type: "case",
      id: "scale-context",
      caption: "O mesmo pedido, sem e com o sistema."
    },
    {
      type: "h2",
      text: "Regras para o sistema não se perder"
    },
    {
      type: "p",
      text: "Um design system não é só interface. É a regra de quem pode mudar o quê. No Scale, cada componente tem um estado:"
    },
    {
      type: "case",
      id: "scale-rules",
      caption: "As três regras: o estado de cada peça, os critérios de pronto e a dívida que só pode cair."
    },
    {
      type: "p",
      text: "Toda mudança passa por seis critérios antes de subir. Entre eles: usar tokens e componentes existentes ou explicar por que algo novo é necessário, atualizar a implementação de verdade e não só a demonstração, e registrar no histórico de mudanças tudo o que afeta quem usa o sistema."
    },
    {
      type: "p",
      text: "Também tratamos a dívida técnica de forma aberta. Cor escrita à mão no código, em vez de token, é dívida. Uma linha de base congelou os números atuais: no arquivo principal de componentes eram 15 cores escritas à mão e 23 valores primitivos usados direto, e outros dois arquivos somavam mais 11 cores. Esse número nunca pode aumentar, e cada redução vira uma linha no histórico."
    },
    {
      type: "p",
      text: "Por fim, a ponte com o desenvolvimento. Tokens e variantes nascem no Figma e viram a referência que o time de desenvolvimento consulta no Storybook, a ferramenta onde os componentes ficam documentados em código. É colaboração entre pessoas, não uma integração automática entre as ferramentas."
    },
    {
      type: "case",
      id: "scale-flow",
      caption: "Do Figma ao produto: uma decisão, uma única fonte."
    },
    {
      type: "h2",
      text: "Resultado"
    },
    {
      type: "p",
      text: "Os números do case precisam de contexto, e prefiro deixar isso claro."
    },
    {
      type: "p",
      lead: "47% mais rápido.",
      text: "Esse número não foi medido na Clint. Vem de um estudo controlado da Sparkbox: 8 desenvolvedores construíram o mesmo formulário duas vezes, uma do zero e outra reutilizando o design system Carbon, da IBM. Do zero, levou 4h12. Com o design system, 2h. Uso como referência do que um sistema compartilhado faz com o tempo de construção."
    },
    {
      type: "p",
      lead: "70 a 85% menos tokens de IA.",
      text: "Aqui “token” tem outro sentido: é a unidade de texto que um modelo de IA lê e escreve. É uma estimativa nossa, não um estudo publicado. Escrever uma seção do zero, com cores, espaçamento, estados e versão responsiva, custa de 1.200 a 2.000 tokens. Importar um componente pronto custa de 150 a 300."
    },
    {
      type: "case",
      id: "scale-results",
      caption: "Os dois números com a origem de cada um."
    },
    {
      type: "p",
      lead: "7 componentes.",
      text: "São as peças centrais documentadas no case: quatro componentes de interface (botão de chamada, barra de prompt, chip de agente e balão de conversa) e os três componentes de IA."
    },
    {
      type: "p",
      text: "Além dos números, o que mudou para cada área:"
    },
    {
      type: "ul",
      items: [
        "Design: menos decisões repetidas a cada página nova.",
        "Engenharia: uma referência compartilhada para implementar.",
        "Growth: mais velocidade para criar campanhas e experimentos.",
        "IA: mais contexto para gerar interfaces consistentes.",
        "Produto: uma linguagem visual comum."
      ]
    },
    {
      type: "case",
      id: "scale-campaign",
      caption: "Monte uma campanha trocando peças do sistema."
    },
    {
      type: "p",
      text: "Nada disso foi trabalho solo. O Scale foi feito por dois product designers, em colaboração com o time de desenvolvimento."
    },
    {
      type: "h2",
      text: "O que aprendi"
    },
    {
      type: "p",
      lead: "Um design system só importa se acelera o próximo experimento.",
      text: "O objetivo nunca foi ter uma biblioteca bonita. Foi fazer cada campanha nova começar na metade do caminho."
    },
    {
      type: "p",
      lead: "A regra vale mais que a paleta.",
      text: "Estados, critérios de pronto e auditoria são o que se estende a qualquer produto novo. A paleta muda; a disciplina fica."
    },
    {
      type: "p",
      lead: "Mostrar a inconsistência é melhor que escondê-la.",
      text: "Congelar a dívida num número que só pode cair transformou um problema vago em algo que o time acompanha."
    },
    {
      type: "p",
      lead: "IA precisa de contexto de design.",
      text: "Sem tokens e componentes, cada geração inventa uma interface nova. Com eles, a IA trabalha dentro das decisões do time."
    },
    {
      type: "quote",
      text: "O Scale é mais do que uma biblioteca. É uma linguagem compartilhada entre Design, Engenharia, Growth e Produto."
    }
  ],
};
