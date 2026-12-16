/* Artigo do blog a partir do case de portfólio Clint Acquire (/cases/acquire).
   Números e fatos vêm de lib/i18n/dictionaries/acquire.ts (parte pt). */
import type { Post } from "./posts";

export const acquireArticle: Post = {
  "slug": "clint-acquire-landing-page-conversa-whatsapp",
  "title": "Clint Acquire: a landing page que virou conversa no WhatsApp e concentrou 79% da demanda",
  "description": "Como uma landing page e um agente de IA no WhatsApp geraram 10.722 conversas, 37% de conversão e 79% da demanda da operação comercial da Clint.",
  "date": "2026-12-14",
  "category": "growth",
  "tags": [
    "Growth",
    "CRO",
    "Landing Page",
    "WhatsApp"
  ],
  "cover": "/blog/clint-acquire-landing-page-conversa-whatsapp.webp",
  "readMinutes": 6,
  "summary": [
    "No case Clint Acquire, desenhei uma landing page e um fluxo de conversa no WhatsApp para transformar tráfego pago em conversas qualificadas com o time comercial.",
    "As decisões principais foram mostrar o benefício antes da tecnologia, demonstrar a IA em vez de explicá-la, trocar o formulário pelo WhatsApp e colocar um botão logo depois de cada objeção respondida.",
    "Depois do clique, um agente de IA no Typebot qualificava o lead por perfil, faturamento e necessidade e o levava ao vendedor certo dentro do CRM.",
    "Em um mês de uma campanha específica, foram 10.722 conversas iniciadas, 37% de conversão, R$ 1,27 por conversa e 79% de toda a demanda da operação, números acompanhados por tráfego pago, dados e design."
  ],
  "related": {
    "href": "/cases/whatsapp-next",
    "title": "WhatsApp Next",
    "body": "O mesmo raciocínio em escala maior: no WhatsApp Next, identidade, blog, landing page e anúncios formam uma única jornada até a conversa."
  },
  "blocks": [
    {
      "type": "p",
      "text": "A Clint precisava explicar um produto complexo, um agente de IA para vendas no WhatsApp, para pessoas que chegavam de anúncios e decidiam em segundos. A página tinha que fazer mais do que apresentar o produto: tinha que transformar tráfego pago em conversas qualificadas com o time comercial."
    },
    {
      "type": "p",
      "text": "Neste artigo eu conto como fizemos isso, quais decisões tomei e por quê, e o que os números mostraram depois."
    },
    {
      "type": "case",
      "id": "acquire-path",
      "caption": "O caminho que desenhei, do anúncio ao vendedor."
    },
    {
      "type": "h2",
      "text": "O contexto e o problema"
    },
    {
      "type": "p",
      "text": "A Clint atua no encontro entre CRM, vendas, marketing, automação e aquisição. CRM é o sistema em que o time comercial organiza contatos e negociações. Nesse cenário, uma página não pode só listar funcionalidades. Ela precisa ajudar a pessoa a entender o valor, perceber que aquilo é para ela e dar o próximo passo."
    },
    {
      "type": "p",
      "text": "Eu trabalhei como Senior Product Designer, num time de dois product designers. O foco era produto, UX, CRO e growth. CRO é a otimização da taxa de conversão: fazer com que mais gente que chega à página realize a ação que importa."
    },
    {
      "type": "p",
      "text": "Por que isso importava para o negócio? Cada visita vinha de mídia paga. Se a pessoa não entende o valor nos primeiros segundos, o dinheiro do anúncio se perde. E a meta não era gerar visitas. Era gerar conversas qualificadas, com pessoas que tinham perfil para comprar."
    },
    {
      "type": "p",
      "text": "A leitura inicial do funil mostrava quatro atritos, confirmados depois na pesquisa:"
    },
    {
      "type": "case",
      "id": "acquire-friction",
      "caption": "Onde a página travava a decisão. Desenho esquemático, não é a página original."
    },
    {
      "type": "p",
      "text": "Quando a proposta de valor não é clara, cada etapa do funil precisa trabalhar mais para compensar."
    },
    {
      "type": "h2",
      "text": "Antes do Figma: entender a decisão"
    },
    {
      "type": "p",
      "text": "Antes de desenhar qualquer tela, eu e o outro designer juntamos cinco fontes: as objeções que o time comercial ouve todos os dias, o que gera confiança em concorrentes, onde o funil perdia gente, como as pessoas navegavam de verdade e as hipóteses que saíram disso. Tudo para responder quatro perguntas."
    },
    {
      "type": "case",
      "id": "acquire-discovery",
      "caption": "Toque em cada fonte para ver o que ela trouxe."
    },
    {
      "type": "p",
      "text": "As respostas viraram três princípios. Daí em diante, cada insight virou uma hipótese clara, que dava para medir e revisar."
    },
    {
      "type": "visual",
      "data": {
        "kind": "cards",
        "items": [
          {
            "title": "Clareza",
            "body": "A pessoa entende o valor rápido, antes de decidir.",
            "icon": "eye"
          },
          {
            "title": "Hierarquia",
            "body": "O conteúdo segue a ordem das dúvidas, não a ordem técnica do produto.",
            "icon": "layers"
          },
          {
            "title": "Conversão",
            "body": "O botão é consequência da informação, não interrupção.",
            "icon": "target"
          }
        ]
      },
      "caption": "Os três princípios que guiaram a página."
    },
    {
      "type": "h2",
      "text": "O que eu fiz e por quê"
    },
    {
      "type": "p",
      "text": "O trabalho não foi só o layout. Eu desenhei o comportamento do agente de IA que recebe o lead (a pessoa interessada que chega pela página), a estrutura, o texto e os componentes da landing page, editei os vídeos que aparecem nela e criei as animações que mostram o produto funcionando. Estas foram as decisões principais."
    },
    {
      "type": "case",
      "id": "acquire-video",
      "caption": "Vídeo usado na landing page. Edição: Jhon Camilo Rios."
    },
    {
      "type": "p",
      "lead": "1. Benefício antes da tecnologia.",
      "text": "A primeira dobra da página, o que aparece antes de rolar, passou a falar do resultado que o vendedor quer, fechar mais vendas, e não de como a IA funciona. A hipótese: com uma abertura mais simples, mais gente entenderia a proposta em poucos segundos."
    },
    {
      "type": "p",
      "lead": "2. Resultados no lugar de funcionalidades.",
      "text": "Cada benefício descreve um ganho concreto na operação, sem jargão técnico. Uma lista de recursos obriga a pessoa a traduzir sozinha o que aquilo significa para ela. Um resultado já chega traduzido."
    },
    {
      "type": "p",
      "lead": "3. Mostrar a IA em vez de explicar.",
      "text": "Em vez de um texto sobre como o agente conversa, a página traz uma simulação de chat com a IA conversando de verdade, além dos vídeos e das animações. Ver o produto funcionando exige menos esforço do que ler sobre ele."
    },
    {
      "type": "case",
      "id": "acquire-annotated",
      "caption": "A primeira dobra real da landing page, com as decisões marcadas em cima."
    },
    {
      "type": "p",
      "lead": "4. Prova específica antes do pedido.",
      "text": "Depoimentos com contexto de negócio, números reais e nomes reais. Antes do botão final, elementos de credibilidade como parceiros, resultados e presença de mercado. Prova genérica convence pouco. Quanto mais específica, mais ela reduz o risco que a pessoa sente ao decidir."
    },
    {
      "type": "case",
      "id": "acquire-sections",
      "caption": "Toque em cada parte da página para ver a decisão e a hipótese por trás dela."
    },
    {
      "type": "p",
      "lead": "5. WhatsApp no lugar do formulário.",
      "text": "Esta foi a decisão que mais pesou no resultado. O formulário tradicional deu lugar a uma conversa imediata no WhatsApp, porque conversar parece dar menos trabalho do que preencher campos. Os botões de WhatsApp foram distribuídos ao longo da página, sempre logo depois de um trecho que responde uma objeção: depois da abertura, dos benefícios, da prova social e da autoridade."
    },
    {
      "type": "case",
      "id": "acquire-cta",
      "caption": "Cada trecho responde uma dúvida. O botão aparece logo depois."
    },
    {
      "type": "quote",
      "text": "O usuário nunca precisa procurar um canal de contato. O próximo passo está sempre disponível."
    },
    {
      "type": "p",
      "lead": "6. A experiência continua depois do clique.",
      "text": "O clique abria uma nova etapa. No Typebot, uma ferramenta de fluxos de conversa, um agente de IA atendia o lead como um SDR, o pré-vendedor que faz as primeiras perguntas. Ele qualificava por perfil, faturamento e necessidade, oferecia a agenda do vendedor pelo Calendly e mandava a conversa para o vendedor certo dentro do CRM. Eu defini as perguntas, o tom e o momento de passar para o time humano. Para o lead, era uma conversa, não um cadastro."
    },
    {
      "type": "case",
      "id": "acquire-typebot",
      "caption": "Cada resposta preenche um dado do lead. Conversa de exemplo, baseada no fluxo real."
    },
    {
      "type": "case",
      "id": "acquire-flow",
      "caption": "O fluxo real no Typebot: cada bloco é uma pergunta ou um caminho até o vendedor certo."
    },
    {
      "type": "p",
      "lead": "7. Uma página que nunca ficou pronta.",
      "text": "Depois do lançamento, a página seguiu mudando com base no comportamento real. O ciclo era sempre o mesmo: observar, criar uma hipótese, implementar, medir e aprender. Os ajustes foram de texto, de posição dos elementos e de hierarquia visual, e nenhum partiu de opinião."
    },
    {
      "type": "case",
      "id": "acquire-loop",
      "caption": "O ciclo que repetimos depois do lançamento. Gráfico e mapa de calor ilustrativos."
    },
    {
      "type": "h2",
      "text": "O resultado"
    },
    {
      "type": "p",
      "text": "Os números abaixo foram medidos no Google Analytics e no Meta Ads, em um mês de uma campanha específica de IA no WhatsApp. Eles não são só do design: o gestor de tráfego acompanhava tudo toda semana, e todo mês os números eram revisados em reunião com tráfego pago, dados e os designers."
    },
    {
      "type": "case",
      "id": "acquire-results",
      "caption": "Um mês de uma campanha específica. Fonte: Google Analytics e Meta Ads."
    },
    {
      "type": "p",
      "text": "A landing page virou o principal ativo de aquisição da operação. Os botões de WhatsApp, cada um no momento certo, sustentaram esse resultado, e a otimização contínua manteve o número subindo depois do lançamento."
    },
    {
      "type": "h2",
      "text": "O que aprendi"
    },
    {
      "type": "ul",
      "items": [
        "Clareza converte mais do que complexidade. Explicar menos, e melhor, rendeu mais do que mostrar tudo.",
        "A conversão começa muito antes do botão. Cada botão funcionou porque vinha depois de uma objeção respondida.",
        "A jornada não termina no clique. Desenhar a conversa depois dele foi tão importante quanto desenhar a página.",
        "Dados corrigem opiniões. O que vimos no Clarity e no Analytics orientou melhorias mais eficazes do que qualquer debate de gosto.",
        "A métrica certa é a que mede o objetivo. Conversas iniciadas diziam mais sobre o negócio do que o número de visitas."
      ]
    },
    {
      "type": "p",
      "text": "Se eu tivesse que resumir: o design deste projeto não foi a página. Foi o caminho inteiro, do anúncio até a conversa com o vendedor certo, e cada decisão nesse caminho tinha um motivo e um número para conferir."
    }
  ]
};
