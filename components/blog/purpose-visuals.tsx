"use client";

import { motion } from "framer-motion";
import { useT } from "@/components/blog/i18n";
import { P, P2, G, LINE, CARD, TXT, SUB, useSteps, T, tr } from "@/components/blog/prompt-visuals";

/* SVGs explicativos: cada um mostra um processo, comparação ou causa e efeito
   do trecho em que entra. Rodam em etapas em loop quando visíveis; com
   movimento reduzido mostram o estado final. Valores são ilustrativos. */

const RED = "#f87171";

/* 1. LGPD: cada campo do formulário precisa servir à pergunta da pesquisa. */
export function DataMinimization() {
  const F = [
    { l: "Primeiro nome", ok: true },
    { l: "E-mail", ok: true },
    { l: "CPF", ok: false },
    { l: "Cargo", ok: true },
    { l: "Endereço", ok: false },
    { l: "Renda", ok: false },
  ];
  const { ref, k, reduce } = useSteps(F.length, 1000);
  const t = useT();
  const kept = F.filter((f, i) => i >= k || f.ok).length;
  return (
    <svg ref={ref} viewBox="0 0 640 320" className="h-auto w-full" role="img" aria-label={t("Cada campo do formulário é checado contra a pergunta da pesquisa; o que não tem finalidade sai")}>
      <T x={20} y={26} c={P2}>{t("PERGUNTA DA PESQUISA")}</T>
      <rect x={20} y={40} width={180} height={96} rx={12} fill="rgba(98,47,253,0.14)" stroke={P2} />
      <T x={34} y={68} c={TXT} s={11}>{t("Por que as pessoas")}</T>
      <T x={34} y={88} c={TXT} s={11}>{t("abandonam o")}</T>
      <T x={34} y={108} c={TXT} s={11}>{t("cadastro?")}</T>
      <T x={20} y={170} s={10}>{t("CAMPOS QUE FICAM")}</T>
      <T x={20} y={214} c={kept <= 3 ? G : TXT} s={34} w={700}>{kept}</T>
      <T x={64} y={214} s={12}>{t("de 6")}</T>
      <T x={20} y={300} s={10}>{t("EXEMPLO ILUSTRATIVO")}</T>
      <path d="M210 88 H246" stroke={LINE} strokeDasharray="4 5" />
      <T x={260} y={26} c={P2}>{t("FORMULÁRIO")}</T>
      {F.map((f, i) => {
        const done = k > i;
        const cut = done && !f.ok;
        const y = 40 + i * 44;
        return (
          <g key={f.l}>
            <motion.rect x={260} y={y} width={190} height={34} rx={9} initial={false} animate={{ fill: done ? (f.ok ? "rgba(163,230,53,0.12)" : "rgba(248,113,113,0.06)") : CARD, stroke: done ? (f.ok ? G : "rgba(248,113,113,0.5)") : LINE, opacity: cut ? 0.5 : 1 }} transition={tr(reduce, 0.4)} />
            <T x={276} y={y + 22} c={cut ? SUB : TXT} s={11}>{t(f.l)}</T>
            {cut && <motion.line x1={274} x2={436} y1={y + 18} y2={y + 18} stroke={RED} strokeWidth={1.5} initial={{ pathLength: reduce ? 1 : 0 }} animate={{ pathLength: 1 }} transition={tr(reduce, 0.4)} />}
            <motion.g initial={false} animate={{ opacity: done ? 1 : 0 }} transition={tr(reduce, 0.3)}>
              <T x={466} y={y + 22} c={f.ok ? G : RED} s={10}>{f.ok ? t("serve à pergunta") : t("sem finalidade")}</T>
            </motion.g>
          </g>
        );
      })}
    </svg>
  );
}

/* 2. Protótipo com IA: o acabamento sobe sozinho, a evidência só sobe com teste. */
export function PolishVsValidation() {
  const S = ["ESBOÇO", "WIREFRAME", "PROTÓTIPO GERADO", "TESTE COM USUÁRIOS", "DECISÃO"];
  const { ref, k, reduce } = useSteps(S.length - 1, 1400);
  const t = useT();
  const polish = [0.2, 0.5, 1, 1, 1][k];
  const evidence = [0, 0, 0, 0.85, 0.85][k];
  const gap = k === 2;
  const W = 220;
  return (
    <svg ref={ref} viewBox="0 0 640 320" className="h-auto w-full" role="img" aria-label={t("O acabamento do protótipo sobe rápido, mas a evidência só aparece depois do teste com usuários")}>
      {/* Tela */}
      <rect x={20} y={30} width={240} height={250} rx={14} fill="#101016" stroke={LINE} />
      <motion.rect x={40} y={50} rx={6} initial={false} animate={{ width: 200, height: 22, fill: k >= 2 ? P : "rgba(255,255,255,0.10)", strokeOpacity: k === 0 ? 1 : 0 }} stroke={SUB} strokeDasharray="4 4" transition={tr(reduce)} />
      <motion.rect x={40} y={86} rx={6} initial={false} animate={{ width: 200, height: 90, fill: k >= 2 ? "#23233a" : "rgba(255,255,255,0.05)", strokeOpacity: k === 0 ? 1 : 0 }} stroke={SUB} strokeDasharray="4 4" transition={tr(reduce)} />
      <motion.rect x={40} y={190} rx={4} height={10} initial={false} animate={{ width: k >= 1 ? 160 : 120, fill: k >= 2 ? "rgba(255,255,255,0.4)" : "rgba(255,255,255,0.12)" }} transition={tr(reduce)} />
      <motion.rect x={40} y={208} rx={4} height={10} initial={false} animate={{ width: k >= 1 ? 120 : 90, fill: "rgba(255,255,255,0.12)" }} transition={tr(reduce)} />
      <motion.rect x={40} y={234} rx={9} height={30} initial={false} animate={{ width: 110, fill: k >= 2 ? G : "rgba(255,255,255,0.06)" }} transition={tr(reduce)} />
      <T x={140} y={304} a="middle" c={TXT} s={11} w={700}>{t(S[k])}</T>
      {/* Medidores */}
      {[
        { l: "ACABAMENTO", v: polish, c: P2, y: 80 },
        { l: "EVIDÊNCIA", v: evidence, c: G, y: 170 },
      ].map((m) => (
        <g key={m.l}>
          <T x={300} y={m.y - 12} c={TXT} s={11}>{t(m.l)}</T>
          <rect x={300} y={m.y} width={W} height={18} rx={9} fill="rgba(255,255,255,0.06)" />
          <motion.rect x={300} y={m.y} height={18} rx={9} fill={m.c} initial={false} animate={{ width: Math.max(4, W * m.v) }} transition={tr(reduce, 0.7)} />
        </g>
      ))}
      <motion.g initial={false} animate={{ opacity: gap ? 1 : 0 }} transition={tr(reduce, 0.4)}>
        <rect x={300} y={216} width={320} height={44} rx={10} fill="rgba(248,113,113,0.08)" stroke="rgba(248,113,113,0.5)" />
        <T x={314} y={243} c={RED} s={11}>{t("Parece pronto. Ninguém testou.")}</T>
      </motion.g>
      <motion.g initial={false} animate={{ opacity: k >= 4 ? 1 : 0 }} transition={tr(reduce, 0.4)}>
        <rect x={300} y={216} width={320} height={44} rx={10} fill="rgba(163,230,53,0.10)" stroke={G} />
        <T x={314} y={243} c={G} s={11}>{t("Agora dá para decidir.")}</T>
      </motion.g>
      <T x={300} y={304} s={10}>{t("NÍVEIS ILUSTRATIVOS")}</T>
    </svg>
  );
}

/* 3. Com IA, o tempo do designer migra da execução para as pontas. */
export function WorkShift() {
  const { ref, k, reduce } = useSteps(3, 1400);
  const t = useT();
  const BEFORE = [0.2, 0.6, 0.2];
  const AFTER = [
    [0.2, 0.6, 0.2],
    [0.2, 0.25, 0.2],
    [0.4, 0.25, 0.2],
    [0.4, 0.25, 0.35],
  ][k];
  const sum = AFTER.reduce((a, b) => a + b, 0);
  const SEG = ["DEFINIR", "EXECUTAR", "AVALIAR"];
  const COL = ["rgba(98,47,253,0.55)", "rgba(255,255,255,0.14)", "rgba(163,230,53,0.45)"];
  const X0 = 120, W = 490;
  const NOTES = ["", "A IA gera telas e código", "Mais tempo em problema e contexto", "Mais rigor ao avaliar o que veio"];
  const row = (vals: number[], y: number, total: number) => {
    let acc = 0;
    return vals.map((v, i) => {
      const x = X0 + (acc / total) * W;
      const w = (v / total) * W;
      acc += v;
      return (
        <g key={i}>
          <motion.rect y={y} height={44} rx={8} fill={COL[i]} stroke={LINE} initial={false} animate={{ x, width: w - 4 }} transition={tr(reduce, 0.7)} />
          <motion.text y={y + 27} fill={TXT} fontSize={10} fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace" textAnchor="middle" letterSpacing="0.05em" initial={false} animate={{ x: x + (w - 4) / 2 }} transition={tr(reduce, 0.7)}>{t(SEG[i])}</motion.text>
        </g>
      );
    });
  };
  return (
    <svg ref={ref} viewBox="0 0 640 280" className="h-auto w-full" role="img" aria-label={t("Antes, a execução ocupava a maior parte do trabalho; com IA, o peso vai para definir e avaliar")}>
      <T x={20} y={26} c={P2}>{t("ONDE VAI O TEMPO DO DESIGNER")}</T>
      <T x={20} y={84} c={TXT} s={11}>{t("ANTES")}</T>
      {row(BEFORE, 58, 1)}
      <T x={20} y={164} c={TXT} s={11}>{t("COM IA")}</T>
      {row(AFTER, 138, sum)}
      <motion.g key={k} initial={{ opacity: reduce ? 1 : 0, y: reduce ? 0 : 6 }} animate={{ opacity: 1, y: 0 }} transition={tr(reduce, 0.5)}>
        {k > 0 && <T x={X0} y={218} c={k === 1 ? SUB : k === 2 ? P2 : G} s={11}>{t(NOTES[k])}</T>}
      </motion.g>
      <T x={20} y={266} s={10}>{t("PROPORÇÕES ILUSTRATIVAS")}</T>
    </svg>
  );
}

/* 4. Dados mostram onde as pessoas caem; pesquisa mostra por quê. */
export function QuantQual() {
  const { ref, k, reduce } = useSteps(4, 1300);
  const t = useT();
  const STEPS = ["Carrinho", "Endereço", "Frete", "Pagamento"];
  const H = [150, 128, 60, 52];
  const base = 250;
  return (
    <svg ref={ref} viewBox="0 0 640 300" className="h-auto w-full" role="img" aria-label={t("O gráfico de funil mostra em que etapa as pessoas desistem; a entrevista explica o motivo")}>
      <T x={20} y={26} c={P2}>{t("DADOS: O QUÊ E ONDE")}</T>
      {STEPS.map((s, i) => {
        const x = 30 + i * 66;
        const drop = i === 2 && k >= 2;
        return (
          <g key={s}>
            <motion.rect x={x} width={46} rx={6} initial={false} animate={{ y: k >= 1 ? base - H[i] : base, height: k >= 1 ? H[i] : 0, fill: drop ? RED : "rgba(139,107,255,0.6)" }} transition={tr(reduce, 0.7)} />
            <T x={x + 23} y={base + 18} a="middle" s={10}>{t(s)}</T>
          </g>
        );
      })}
      <motion.g initial={false} animate={{ opacity: k >= 2 ? 1 : 0 }} transition={tr(reduce, 0.4)}>
        <T x={185} y={base - 140} a="middle" c={RED} s={11}>{t("muita gente sai aqui")}</T>
        <path d="M185 116 V176" stroke={RED} strokeDasharray="3 4" />
      </motion.g>
      <T x={30} y={290} s={10}>{t("VALORES ILUSTRATIVOS")}</T>
      <line x1={320} x2={320} y1={20} y2={280} stroke={LINE} />
      <T x={344} y={26} c={P2}>{t("PESQUISA: POR QUÊ")}</T>
      <motion.g initial={false} animate={{ opacity: k >= 3 ? 1 : 0, x: k >= 3 ? 0 : 10 }} transition={tr(reduce, 0.5)}>
        <rect x={344} y={50} width={276} height={74} rx={12} fill={CARD} stroke={P2} />
        <T x={360} y={78} c={TXT} s={11}>{t("“Só vi o valor do frete")}</T>
        <T x={360} y={98} c={TXT} s={11}>{t("no fim e desisti.”")}</T>
        <T x={360} y={142} s={10}>{t("ENTREVISTA, FALA FICTÍCIA")}</T>
      </motion.g>
      <motion.g initial={false} animate={{ opacity: k >= 4 ? 1 : 0 }} transition={tr(reduce, 0.5)}>
        <path d="M480 156 V184" stroke={G} strokeWidth={2} />
        <path d="M474 178 l6 8 l6 -8" stroke={G} strokeWidth={2} fill="none" />
        <rect x={344} y={196} width={276} height={64} rx={12} fill="rgba(163,230,53,0.12)" stroke={G} />
        <T x={360} y={222} c={G} s={10}>{t("DECISÃO DE DESIGN")}</T>
        <T x={360} y={244} c={TXT} s={11}>{t("Mostrar o frete no carrinho")}</T>
      </motion.g>
    </svg>
  );
}

/* 5. Atomic Research: um fato de um estudo antigo sustenta um insight novo. */
export function AtomReuse() {
  const { ref, k, reduce } = useSteps(4, 1300);
  const t = useT();
  const COLS = [{ x: 20, l: "EXPERIMENTO" }, { x: 175, l: "FATO" }, { x: 330, l: "INSIGHT" }, { x: 485, l: "CONCLUSÃO" }];
  const box = (x: number, y: number, label: string, on: boolean, accent: string, key: string) => (
    <motion.g key={key} initial={false} animate={{ opacity: on ? 1 : 0.15 }} transition={tr(reduce, 0.4)}>
      <rect x={x} y={y} width={135} height={46} rx={10} fill={CARD} stroke={on ? accent : LINE} />
      <T x={x + 12} y={y + 28} c={TXT} s={10}>{t(label)}</T>
    </motion.g>
  );
  const link = (x1: number, y1: number, x2: number, y2: number, on: boolean, c: string, key: string) => (
    <motion.path key={key} d={`M${x1} ${y1} C ${x1 + 10} ${y1}, ${x2 - 10} ${y2}, ${x2} ${y2}`} fill="none" stroke={c} strokeWidth={1.6} initial={false} animate={{ pathLength: on ? 1 : 0, opacity: on ? 1 : 0 }} transition={tr(reduce, 0.6)} />
  );
  const A = 70, B = 190;
  return (
    <svg ref={ref} viewBox="0 0 640 300" className="h-auto w-full" role="img" aria-label={t("Um fato registrado num estudo antigo se conecta a um estudo novo e reforça um insight")}>
      {COLS.map((c) => <T key={c.l} x={c.x} y={26} c={P2} s={10}>{t(c.l)}</T>)}
      <T x={20} y={A - 10} s={10}>{t("ESTUDO A")}</T>
      <T x={20} y={B - 10} s={10}>{t("ESTUDO B, MESES DEPOIS")}</T>
      {box(20, A, "Teste do checkout", true, P2, "ea")}
      {box(175, A, "Frete surpreende", true, P2, "fa")}
      {link(155, A + 23, 175, A + 23, true, P2, "l1")}
      {box(20, B, "Entrevistas", k >= 1, P2, "eb")}
      {box(175, B, "Pedem custo total", k >= 1, P2, "fb")}
      {link(155, B + 23, 175, B + 23, k >= 1, P2, "l2")}
      {box(330, 130, "Custo oculto trava", k >= 2, G, "in")}
      {link(310, B + 23, 330, 153, k >= 2, P2, "l3")}
      {link(310, A + 23, 330, 153, k >= 2, G, "l4")}
      {box(485, 130, "Total no carrinho", k >= 3, G, "co")}
      {link(465, 153, 485, 153, k >= 3, G, "l5")}
      <motion.g initial={false} animate={{ opacity: k >= 2 ? 1 : 0 }} transition={tr(reduce, 0.4)}>
        <T x={175} y={A + 66} c={G} s={10}>{t("fato reaproveitado")}</T>
      </motion.g>
      <T x={20} y={286} s={10}>{t("EXEMPLO FICTÍCIO")}</T>
    </svg>
  );
}

/* 6. Whiteboard: quem avalia observa o caminho, não só a tela final. */
export function ProcessOverAnswer() {
  const S = [
    { b: "Perguntas sobre o contexto", e: "Faz perguntas antes de desenhar" },
    { b: "Para quem é", e: "Define o usuário" },
    { b: "Fluxo em caixas", e: "Explica cada escolha" },
    { b: "Rabisca e corrige", e: "Corrige a rota sem travar" },
    { b: "Tela final", e: "Chega a uma proposta" },
  ];
  const { ref, k, reduce } = useSteps(S.length, 1200);
  const t = useT();
  return (
    <svg ref={ref} viewBox="0 0 640 320" className="h-auto w-full" role="img" aria-label={t("Cada passo no quadro corresponde a algo que a banca avalia; a tela final é só o último")}>
      <T x={20} y={26} c={P2}>{t("NO QUADRO")}</T>
      <T x={350} y={26} c={P2}>{t("O QUE A BANCA OBSERVA")}</T>
      <rect x={20} y={38} width={270} height={262} rx={12} fill="#f4f4f6" fillOpacity={0.06} stroke={LINE} />
      {S.map((s, i) => {
        const on = k > i;
        const y = 50 + i * 49;
        const last = i === S.length - 1;
        return (
          <g key={s.b}>
            <motion.g initial={false} animate={{ opacity: on ? 1 : 0, x: on ? 0 : -8 }} transition={tr(reduce, 0.4)}>
              <rect x={34} y={y} width={242} height={36} rx={8} fill="none" stroke={last ? G : "rgba(255,255,255,0.4)"} strokeDasharray={last ? undefined : "5 4"} />
              <T x={48} y={y + 23} c={TXT} s={11}>{t(s.b)}</T>
              {i === 3 && <line x1={210} x2={262} y1={y + 12} y2={y + 26} stroke={RED} strokeWidth={1.5} />}
            </motion.g>
            {on && <motion.path d={`M282 ${y + 18} H344`} stroke={last ? G : P2} strokeDasharray="3 4" initial={{ pathLength: reduce ? 1 : 0 }} animate={{ pathLength: 1 }} transition={tr(reduce, 0.4)} />}
            <motion.rect x={350} y={y} width={270} height={36} rx={9} initial={false} animate={{ fill: on ? (last ? "rgba(163,230,53,0.12)" : "rgba(98,47,253,0.2)") : CARD, stroke: on ? (last ? G : P2) : LINE }} transition={tr(reduce, 0.4)} />
            <T x={364} y={y + 23} c={on ? TXT : SUB} s={11}>{t(s.e)}</T>
          </g>
        );
      })}
    </svg>
  );
}

/* 7. Definição: muitas descobertas viram um único problema bem formulado. */
export function ProblemFraming() {
  const N = [
    { l: "Formulário longo", g: 0, c: [40, 60], o: [30, 70] },
    { l: "Erro no CEP", g: 0, c: [230, 40], o: [30, 116] },
    { l: "Abandono no cadastro", g: 0, c: [110, 170], o: [30, 162] },
    { l: "Dúvida sobre preço", g: 1, c: [270, 140], o: [230, 70] },
    { l: "Suporte lotado", g: 1, c: [60, 240], o: [230, 116] },
    { l: "Pedem login social", g: 0, c: [220, 230], o: [30, 208] },
  ];
  const { ref, k, reduce } = useSteps(3, 1500);
  const t = useT();
  return (
    <svg ref={ref} viewBox="0 0 640 320" className="h-auto w-full" role="img" aria-label={t("Descobertas soltas são agrupadas, um grupo é escolhido e vira uma pergunta de problema")}>
      <T x={20} y={26} c={P2}>{t("DESCOBERTAS")}</T>
      {N.map((n) => {
        const [x, y] = k >= 1 ? n.o : n.c;
        const dim = k >= 2 && n.g !== 0;
        return (
          <motion.g key={n.l} initial={false} animate={{ x, y, opacity: dim ? 0.25 : 1 }} transition={tr(reduce, 0.7)}>
            <rect width={180} height={36} rx={8} fill={k >= 2 && n.g === 0 ? "rgba(98,47,253,0.22)" : CARD} stroke={k >= 2 && n.g === 0 ? P2 : LINE} />
            <T x={12} y={23} c={TXT} s={10}>{t(n.l)}</T>
          </motion.g>
        );
      })}
      <motion.g initial={false} animate={{ opacity: k >= 1 ? 1 : 0 }} transition={tr(reduce, 0.4)}>
        <T x={30} y={262} s={10}>{t("GRUPO: CADASTRO")}</T>
        <T x={230} y={170} s={10}>{t("GRUPO: PREÇO")}</T>
      </motion.g>
      <motion.g initial={false} animate={{ opacity: k >= 3 ? 1 : 0, x: k >= 3 ? 0 : -10 }} transition={tr(reduce, 0.6)}>
        <path d="M418 160 H438" stroke={G} strokeWidth={2} />
        <path d="M432 154 l8 6 l-8 6" stroke={G} strokeWidth={2} fill="none" />
        <rect x={446} y={92} width={178} height={136} rx={12} fill="rgba(163,230,53,0.10)" stroke={G} />
        <T x={460} y={116} c={G} s={10}>{t("PROBLEMA DEFINIDO")}</T>
        <T x={460} y={142} c={TXT} s={11}>{t("Como podemos")}</T>
        <T x={460} y={162} c={TXT} s={11}>{t("encurtar o cadastro")}</T>
        <T x={460} y={182} c={TXT} s={11}>{t("sem perder dados")}</T>
        <T x={460} y={202} c={TXT} s={11}>{t("essenciais?")}</T>
      </motion.g>
      <T x={20} y={306} s={10}>{t("EXEMPLO FICTÍCIO")}</T>
    </svg>
  );
}

/* 8. Etapas do Design Thinking encaixadas no Double Diamond, com volta do teste. */
export function DtOnDiamond() {
  const PH = ["DESCOBERTA", "DEFINIÇÃO", "DESENVOLVIMENTO", "ENTREGA"];
  const C = [
    { l: "Empatia", x: 90, y: 120 },
    { l: "Definição", x: 230, y: 120 },
    { l: "Ideação", x: 400, y: 104 },
    { l: "Prototipação", x: 400, y: 140 },
    { l: "Teste", x: 540, y: 120 },
  ];
  const { ref, k, reduce } = useSteps(C.length + 1, 1100);
  const t = useT();
  return (
    <svg ref={ref} viewBox="0 0 640 300" className="h-auto w-full" role="img" aria-label={t("As etapas do Design Thinking encaixadas nas quatro fases do Double Diamond, com o teste podendo reabrir a definição")}>
      <path d="M20 122 L160 42 L300 122 L160 202 Z" fill="rgba(98,47,253,0.08)" stroke={LINE} />
      <path d="M300 122 L460 42 L620 122 L460 202 Z" fill="rgba(98,47,253,0.08)" stroke={LINE} />
      <line x1={160} x2={160} y1={42} y2={202} stroke={LINE} strokeDasharray="3 5" />
      <line x1={460} x2={460} y1={42} y2={202} stroke={LINE} strokeDasharray="3 5" />
      {PH.map((p, i) => <T key={p} x={[90, 230, 380, 540][i]} y={30} a="middle" s={10} c={SUB}>{t(p)}</T>)}
      {C.map((c, i) => {
        const on = k > i;
        const w = c.l.length * 7.4 + 20;
        return (
          <motion.g key={c.l} initial={false} animate={{ opacity: on ? 1 : 0, scale: on ? 1 : 0.8 }} transition={tr(reduce, 0.4)} style={{ transformBox: "fill-box", transformOrigin: "center" }}>
            <rect x={c.x - w / 2} y={c.y - 14} width={w} height={26} rx={13} fill={i === 4 ? "rgba(163,230,53,0.18)" : "rgba(98,47,253,0.35)"} stroke={i === 4 ? G : P2} />
            <T x={c.x} y={c.y + 3} a="middle" c={TXT} s={10}>{t(c.l)}</T>
          </motion.g>
        );
      })}
      <motion.path d="M540 210 C 540 262, 230 262, 230 210" fill="none" stroke={G} strokeWidth={1.8} strokeDasharray="5 5" initial={false} animate={{ pathLength: k > C.length ? 1 : 0, opacity: k > C.length ? 1 : 0 }} transition={tr(reduce, 0.8)} />
      <motion.path d="M224 216 l6 -8 l6 8" stroke={G} strokeWidth={1.8} fill="none" initial={false} animate={{ opacity: k > C.length ? 1 : 0 }} transition={tr(reduce, 0.3)} />
      <motion.g initial={false} animate={{ opacity: k > C.length ? 1 : 0 }} transition={tr(reduce, 0.4)}>
        <T x={385} y={284} a="middle" c={G} s={11}>{t("o teste pode reabrir o problema")}</T>
      </motion.g>
    </svg>
  );
}

export const PURPOSE_VISUALS: Record<string, React.FC> = {
  "data-minimization": DataMinimization,
  "polish-vs-validation": PolishVsValidation,
  "work-shift": WorkShift,
  "quant-qual": QuantQual,
  "atom-reuse": AtomReuse,
  "process-over-answer": ProcessOverAnswer,
  "problem-framing": ProblemFraming,
  "dt-on-diamond": DtOnDiamond,
};
