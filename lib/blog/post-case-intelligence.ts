/* Artigo a partir do case /cases/intelligence. Métricas: médias comunicadas pela própria plataforma Clint a seus clientes. */
import type { Post } from "./posts";

export const intelligenceArticle: Post = {
  slug: "clint-intelligence-agentes-de-ia-atendimento",
  title: "Clint Intelligence: agentes de IA no atendimento sem tirar o controle de quem usa",
  description:
    "Como desenhamos agentes de IA para o atendimento da Clint em que a IA recomenda, a pessoa decide e o controle não vira carga cognitiva.",
  date: "2026-12-14",
  category: "ai",
  tags: ["IA", "Agentes", "UX", "Case"],
  cover: "/blog/clint-intelligence-agentes-de-ia-atendimento.webp",
  coverInCards: true,
  readMinutes: 6,
  summary: [
    "Na Clint, o desafio era colocar agentes de IA dentro do atendimento pelo WhatsApp sem deixar o produto mais complicado.",
    "A regra central do projeto foi simples: a IA recomenda e a pessoa decide, podendo aprovar, editar ou rejeitar antes de qualquer coisa chegar ao cliente.",
    "Cada estado da IA ganhou uma decisão de interface, e a autonomia de cada agente varia com o risco: rotina segue direto, decisões de maior risco passam por uma pessoa.",
    "As médias que a própria Clint comunica a seus clientes incluem 21x mais chance de qualificar e +30% de reuniões marcadas na conversa, resultado de um trabalho de designers, engenharia e configuração por cliente.",
  ],
  related: {
    href: "/cases/binamik",
    title: "Binamik Xpert & Orb",
    body: "Outro case com IA no centro da experiência: um e-commerce de turismo em que a IA monta roteiros sem conflito de horário.",
  },
  blocks: [
    {
      type: "case",
      id: "intelligence-crm",
      caption: "O agente acompanha as conversas e move os negócios no funil."
    },
    {
      type: "p",
      text: "Colocar IA num produto é fácil. Difícil é fazer isso sem deixar o produto mais complicado do que era antes. Esse foi o problema que enfrentei na Clint, como um dos dois product designers do projeto: levar agentes de IA para dentro do atendimento sem tirar das pessoas o controle sobre o que chega ao cliente."
    },
    {
      type: "h2",
      text: "O contexto: vendas que acontecem no WhatsApp"
    },
    {
      type: "p",
      text: "A Clint é uma plataforma de CRM, o sistema onde a empresa organiza contatos, conversas e negócios. Ela atende empresas que vendem pelo WhatsApp: clínicas, imobiliárias, escolas, academias e muitos outros tipos de negócio."
    },
    {
      type: "p",
      text: "O projeto era trazer agentes de IA para essa operação. Um agente de IA, aqui, é um assistente que lê a conversa, entende em que momento o cliente está e sugere ou executa o próximo passo. Éramos dois product designers definindo o comportamento desses agentes, lado a lado com o time de engenharia."
    },
    {
      type: "h2",
      text: "O problema: IA que complica em vez de simplificar"
    },
    {
      type: "p",
      text: "O jeito mais comum de colocar IA num produto segue um caminho curto. O usuário escreve um prompt, que é uma instrução em texto. A IA processa. Sai um resultado. Entre a IA e o resultado fica um ponto de interrogação: ninguém sabe por que veio aquela resposta, nem o que acontece se ela estiver errada."
    },
    {
      type: "case",
      id: "intelligence-problem",
      caption: "O caminho comum e a sequência que desenhamos, com a pessoa validando antes da ação."
    },
    {
      type: "p",
      text: "Isso pesa para os dois lados. Para o negócio, cada conversa no WhatsApp é uma venda possível, e uma resposta errada enviada sem revisão vai direto para o cliente. Para quem usa, como a recepção de uma clínica ou um vendedor, uma ferramenta que pede instruções bem escritas e exige conferir tudo depois vira mais trabalho, não menos."
    },
    {
      type: "quote",
      text: "IA não deve adicionar complexidade ao produto que deveria simplificar."
    },
    {
      type: "p",
      text: "Essa frase resume o critério do projeto. Cada decisão abaixo parte dela."
    },
    {
      type: "h2",
      text: "O que eu fiz: as decisões principais"
    },
    {
      type: "p",
      text: "Em vez de usuário, prompt, IA e resultado, desenhamos uma sequência mais longa, mas mais clara: intenção, contexto, IA, recomendação, validação humana, ação e feedback. Cada etapa existe para tirar uma dúvida da cabeça do usuário. Estas são as decisões que sustentam essa sequência, com o porquê de cada uma."
    },
    {
      type: "p",
      lead: "1. Cada estado da IA tem uma decisão de interface.",
      text: "Mapeamos oito estados, da intenção do usuário até o feedback que melhora o próximo ciclo. Quando a interface não mostra em que estado a IA está, o usuário fica adivinhando. E adivinhar é carga cognitiva, o esforço mental de entender o que está acontecendo. Os oito estados ficaram assim:"
    },
    {
      type: "case",
      id: "intelligence-states",
      caption: "Toque em um estado para ver o que aparece na tela. Exemplo ilustrativo."
    },
    {
      type: "p",
      lead: "2. A IA recomenda. O usuário decide.",
      text: "Esse é o princípio que o mercado chama de human in the loop: uma pessoa continua no circuito da decisão. Nenhuma automação age sozinha em nome do vendedor. A IA acelera a decisão, mas não substitui o julgamento humano. Na prática, isso virou três caminhos claros para cada sugestão: aprovar, editar ou rejeitar. Editar é o que faz a diferença, porque a pessoa aproveita o que a IA acertou sem precisar começar do zero."
    },
    {
      type: "case",
      id: "intelligence-approve",
      caption: "Experimente: aprove, edite ou rejeite. Conversa fictícia."
    },
    {
      type: "p",
      lead: "3. Mostrar o porquê, não só o quê.",
      text: "Uma recomendação sem explicação pede um ato de fé. Por isso a interface mostra por que a sugestão apareceu. Quando dá para conferir o raciocínio, a pessoa confia mais rápido e também percebe mais rápido quando a IA errou."
    },
    {
      type: "case",
      id: "intelligence-why",
      caption: "Cada motivo aponta para a mensagem que o gerou. Conversa fictícia."
    },
    {
      type: "p",
      lead: "4. Autonomia proporcional ao risco.",
      text: "Pedir confirmação para tudo também cansa. Então o nível de autonomia de cada agente depende da situação: tarefas de rotina seguem direto, decisões de maior risco continuam passando por uma pessoa. Seis critérios guiaram esse equilíbrio: controle, transparência, confiança, feedback, erro e reversibilidade, ou seja, a possibilidade de desfazer."
    },
    {
      type: "case",
      id: "intelligence-autonomy",
      caption: "Rotina segue direto. Risco maior espera uma pessoa. Tarefas de exemplo."
    },
    {
      type: "p",
      lead: "5. Tudo acontece na mesma tela.",
      text: "Trocar de ferramenta é onde a informação se perde, então a ideia foi eliminar essas trocas. Pense numa clínica: a conversa, o card no CRM, a próxima tarefa, o agendamento e os indicadores vivem juntos. Quem prepara a próxima tarefa é a Aura, o copiloto de IA da Clint. Role e acompanhe uma paciente do primeiro oi até o indicador."
    },
    {
      type: "case",
      id: "intelligence-demo",
      caption: "Demonstração do produto com dados fictícios."
    },
    {
      type: "p",
      lead: "6. Uma arquitetura, dez papéis.",
      text: "O mesmo sistema que acompanha a conversa de vendas cobre outras nove frentes da operação: atendente, pré-vendedor, vendedor, consultor, cobrança, suporte, recepção, follow-up, pós-venda e pesquisa de satisfação. Todos seguem o mesmo controle humano em cada decisão, e cada agente é testado e configurado antes de ir para produção. Um padrão único de controle significa que quem aprende a usar um agente já entende os outros."
    },
    {
      type: "case",
      id: "intelligence-agents",
      caption: "Recriação da tela de criação de agentes e os dez papéis."
    },
    {
      type: "case",
      id: "intelligence-real",
      caption: "Tela real: um agente sendo testado antes de ir para produção."
    },
    {
      type: "h2",
      text: "O resultado"
    },
    {
      type: "p",
      text: "Antes dos números, uma ressalva importante. Eles são médias comunicadas pela própria plataforma Clint a seus clientes, não uma medição minha. E não são resultado de uma pessoa só: o comportamento de cada agente foi desenhado pelos designers, programado pelo time de engenharia e configurado caso a caso com os dados que cada cliente trazia na implantação. Com essa origem clara, estas são as médias:"
    },
    {
      type: "case",
      id: "intelligence-metrics",
      caption: "Médias comunicadas pela própria plataforma Clint. Qualificar é confirmar se o contato tem interesse e perfil para comprar."
    },
    {
      type: "p",
      text: "Minha parte nessa história foi a experiência: fazer com que a IA fosse compreensível, acionável e controlável por quem usa todos os dias."
    },
    {
      type: "h2",
      text: "O que aprendi"
    },
    {
      type: "p",
      lead: "IA boa se explica.",
      text: "Uma resposta certa que ninguém entende vale menos do que uma recomendação clara que a pessoa consegue conferir."
    },
    {
      type: "p",
      lead: "Controle não é atrito.",
      text: "Aprovar, editar ou rejeitar leva segundos. Corrigir uma mensagem errada que já chegou ao cliente leva muito mais."
    },
    {
      type: "p",
      lead: "O risco define a autonomia.",
      text: "A pergunta certa não é se a IA pode agir sozinha, mas em quais situações ela pode. Rotina e decisões de risco pedem tratamentos diferentes."
    },
    {
      type: "p",
      lead: "Design de IA é trabalho de time.",
      text: "O comportamento de um agente nasce no design, ganha vida na engenharia e só funciona de verdade quando é ajustado aos dados de cada cliente. Nenhuma dessas partes resolve sozinha."
    },
    {
      type: "p",
      text: "Se eu tivesse que resumir o projeto numa linha, seria esta: a IA deve tirar trabalho das pessoas, nunca tirar delas a decisão."
    }
  ],
};
