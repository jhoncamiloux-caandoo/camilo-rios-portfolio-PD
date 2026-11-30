/* Visuais da série "Produto, design e IA em 2026" (4 artigos).
   node scripts/article-visuals/ia-2026.mjs */
import { fileURLToPath } from "node:url";
import { build, backdrop, C, S, esc, pill, mixed, headline, tw } from "./lib.mjs";

const OUT = (dir) => fileURLToPath(new URL(`../../public/images/articles/${dir}/`, import.meta.url));
const caps = (x, y, t, fill = C.purple, anchor = "start") => `<text x="${x}" y="${y}" font-size="14" font-weight="700" letter-spacing=".14em" text-anchor="${anchor}" fill="${fill}">${esc(t)}</text>`;
const txt = (x, y, t, size = 19, fill = C.muted, anchor = "start", weight = 400) => `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" fill="${fill}">${esc(t)}</text>`;

/* wireframe de uma tela simples */
const wire = (x, y, w, h, s = 1) => `<g transform="translate(${x},${y})">
<rect width="${w}" height="${h}" rx="${16 * s}" fill="#fff" stroke="${C.hair}" stroke-width="1.5"/>
<rect x="${16 * s}" y="${16 * s}" width="${w - 32 * s}" height="${14 * s}" rx="${7 * s}" fill="${C.bg2}"/>
<rect x="${16 * s}" y="${46 * s}" width="${w * 0.55}" height="${12 * s}" rx="${6 * s}" fill="${C.ink}" opacity=".85"/>
<rect x="${16 * s}" y="${70 * s}" width="${w - 48 * s}" height="${9 * s}" rx="${4.5 * s}" fill="${C.hair2}"/>
<rect x="${16 * s}" y="${88 * s}" width="${w * 0.6}" height="${9 * s}" rx="${4.5 * s}" fill="${C.hair2}"/>
<rect x="${16 * s}" y="${h - 46 * s}" width="${110 * s}" height="${30 * s}" rx="${15 * s}" fill="${C.purple}"/></g>`;

/* ───────────── Artigo 1: do design ao produto em funcionamento ───────────── */
function bridge() {
  const name = "design-to-code-bridge", W = 720, H = 960;
  const bg = backdrop(name, W, H, [{ x: 600, y: 120, r: 280, o: 0.35 }, { x: 140, y: 820, r: 260, o: 0.25 }]);
  let body = bg.body;
  body += headline(40, 80, "Da intenção de design", "ao produto ", "em funcionamento", 34, 0);

  // tela desenhada
  body += `<g ${S("rise", 0.05, 0.12)}>${pill(40, 196, "Intenção de design", { kind: "light", size: 17, h: 34 }).svg}${wire(40, 228, 300, 176)}</g>`;
  body += `<g ${S("wipeR", 0.14, 0.1)}>${txt(388, 276, "No desenho, a tela", 20, C.text)}${txt(388, 304, "costuma ter um estado só:", 20, C.text)}${txt(388, 332, "o ideal.", 20, C.ink, "start", 700)}</g>`;

  // ponte que se abre: a tela estática vira um produto maior
  const n = 11;
  let lines = "";
  for (let i = 0; i < n; i++) {
    const x0 = 60 + i * (260 / (n - 1)), x1 = 56 + i * (608 / (n - 1));
    lines += `<path d="M${x0.toFixed(1)} 406C${x0.toFixed(1)} 520 ${x1.toFixed(1)} 540 ${x1.toFixed(1)} 640" fill="none" stroke="${C.purple2}" stroke-width="1.3" pathLength="1" ${S("drawL", 0.26 + i * 0.01, 0.2)}/>`;
  }
  body += `<g opacity=".8">${lines}</g>`;
  const parts = [["componente", 92, 470], ["estado", 300, 500], ["regra", 446, 540], ["conteúdo", 528, 588]];
  parts.forEach(([t, x, y], i) => {
    const pl = pill(x, y, t, { kind: i === 1 ? "lime" : "dark", size: 18, h: 38 });
    // cada peça sai de dentro da tela desenhada (centro da tela) e desce até seu lugar
    body += `<g ${S("from", 0.3 + i * 0.06, 0.18, { dx: Math.round(190 - (x + pl.w / 2)), dy: 316 - y })}>${pl.svg}</g>`;
  });
  body += `<!--mv--><g class="mv">${[2, 5, 8].map((i, k) => {
    const x0 = 60 + i * 26, x1 = 56 + i * 60.8;
    return `<circle r="6" fill="${C.lime}" stroke="${C.ink}" stroke-width="2" class="loop tok" style="offset-path:path('M${x0} 406C${x0} 520 ${x1} 540 ${x1} 640');animation-delay:calc(var(--t0) + ${k * 0.7}s)"/>`;
  }).join("")}</g><!--/mv-->`;

  // produto em funcionamento
  body += `<rect x="40" y="644" width="640" height="282" rx="24" fill="#fff" stroke="${C.lav}" stroke-width="1.6" ${S("wipeDown", 0.54, 0.16)}/>`;
  body += `<g ${S("wipeR", 0.6, 0.1)}>${pill(64, 680, "Produto em funcionamento", { kind: "dark", size: 17, h: 34 }).svg}${wire(64, 716, 272, 186, 0.92)}</g>`;
  const st = [
    { t: "carregando", x: 364, y: 668, g: (x, y) => `<rect x="${x}" y="${y}" width="80" height="9" rx="4.5" fill="${C.hair2}"/><rect x="${x}" y="${y + 16}" width="56" height="9" rx="4.5" fill="${C.hair2}"/><path d="M${x + 108} ${y + 2}a12 12 0 1 1-12 12" fill="none" stroke="${C.purple}" stroke-width="3" stroke-linecap="round"/>` },
    { t: "erro", x: 524, y: 668, g: (x, y) => `<circle cx="${x + 13}" cy="${y + 12}" r="13" fill="none" stroke="${C.ink}" stroke-width="2.4"/><path d="M${x + 13} ${y + 5}v8m0 5v.5" stroke="${C.ink}" stroke-width="2.6" stroke-linecap="round"/><rect x="${x + 36}" y="${y + 8}" width="70" height="9" rx="4.5" fill="${C.hair2}"/>` },
    { t: "vazio", x: 364, y: 796, g: (x, y) => `<rect x="${x}" y="${y - 4}" width="46" height="34" rx="6" fill="none" stroke="${C.purple}" stroke-width="2" stroke-dasharray="4 4"/><path d="M${x + 23} ${y + 5}v16m-8-8h16" stroke="${C.purple}" stroke-width="2.2" stroke-linecap="round"/>` },
    { t: "sucesso", x: 524, y: 796, g: (x, y) => `<circle cx="${x + 13}" cy="${y + 12}" r="13" fill="${C.lime}" stroke="${C.ink}" stroke-width="2"/><path d="M${x + 7} ${y + 12}l4.5 4.5 8-9" fill="none" stroke="${C.ink}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>` },
  ];
  st.forEach((s, i) => {
    body += `<g ${S("rise", 0.68 + i * 0.05, 0.08)}><rect x="${s.x}" y="${s.y + 8}" width="148" height="112" rx="16" fill="${C.bg}" stroke="${C.hair2}" stroke-width="1.5"/>${s.g(s.x + 18, s.y + 30)}${txt(s.x + 18, s.y + 102, s.t, 19, C.ink, "start", 600)}</g>`;
  });
  body += `<g ${S("wipeL", 0.9, 0.1)}>${txt(680, 952, "estados que o desenho não mostrava", 18, C.muted, "end")}</g>`;

  build({
    file: OUT("designer-code") + name + ".svg", name, w: W, h: H, body, defs: bg.defs,
    title: "Do design ao produto em funcionamento: a tela vira componentes, estados, regras e conteúdo",
    desc: "No topo, a intenção de design: uma tela desenhada com um estado só, o ideal. Linhas finas saem dessa tela e se abrem para baixo, carregando quatro elementos: componente, estado, regra e conteúdo. Embaixo, o produto em funcionamento ocupa uma área maior: a mesma tela, agora com os estados carregando, erro, vazio e sucesso, que o desenho não mostrava.",
    loop: `@keyframes tok{0%{opacity:0;offset-distance:0%}10%{opacity:1}80%{opacity:1;offset-distance:100%}100%{opacity:0;offset-distance:100%}}
#R .tok{offset-rotate:0deg;animation:tok 2.6s cubic-bezier(.55,0,.25,1) 2 both}`,
  });
}

/* ───────────── Artigo 2: Design System como infraestrutura ───────────── */
function infra() {
  const name = "design-system-as-infrastructure", W = 720, H = 980;
  const bg = backdrop(name, W, H, [{ x: 620, y: 110, r: 280, o: 0.35 }]);
  const defs = bg.defs + `<linearGradient id="${name}-l4" x1="0" x2="1"><stop offset="0" stop-color="#7C5CFF"/><stop offset="1" stop-color="#4A1FD8"/></linearGradient>`;
  let body = bg.body;
  body += headline(40, 80, "Pessoas e agentes,", "a mesma ", "fonte de regras", 34, 0);

  const SX = 300; // espinha: a fonte única
  const layers = [
    { y: 820, n: "Tokens", d: "cor · espaço · tipo · raio", fill: "#F1ECFF", ink: C.ink, s: 0.04 },
    { y: 716, n: "Componentes", d: "botão · campo · menu · modal", fill: "#E1D8FF", ink: C.ink, s: 0.2 },
    { y: 612, n: "Comportamento", d: "estados · regras · quando usar", fill: "#C2AEFF", ink: C.ink, s: 0.36 },
    { y: 508, n: "Interfaces", d: "telas e fluxos do produto", fill: `url(#${name}-l4)`, ink: "#fff", s: 0.5 },
  ];
  layers.forEach((l) => {
    body += `<g ${S("wipeR", l.s, 0.14)}><rect x="40" y="${l.y}" width="640" height="88" rx="20" fill="${l.fill}"${l.ink === C.ink ? ` stroke="${C.hair}" stroke-width="1.2"` : ""}/>
${txt(64, l.y + 53, l.n, 24, l.ink, "start", 600)}${txt(656, l.y + 52, l.d, 18, l.ink === "#fff" ? "#EDE7FF" : C.muted, "end")}</g>`;
  });
  // tokens e componentes: peças pequenas que formam a camada de cima
  const tk = [C.purple, C.lav, C.lime, C.ink, C.purple2, C.lav2];
  const scatter = [[-60, -70], [40, -110], [-20, -40], [90, -80], [-90, -120], [30, -60]];
  body += `<g>${tk.map((f, i) => `<g ${S("from", 0.08 + i * 0.015, 0.12, { dx: scatter[i][0], dy: scatter[i][1] })}><rect x="${330 + i * 24}" y="${886}" width="14" height="14" rx="3" fill="${f}" ${f === C.lav2 ? `stroke="${C.ink}" stroke-width="1"` : ""}/></g>`).join("")}</g>`;
  // espinha e nós
  // a espinha sobe dos tokens até o topo e acende cada camada ao passar
  const sp0 = 0.6, spl = 0.14, yTop = 470, yBot = 884;
  body += `<path d="M${SX} ${yBot}V${yTop}" stroke="${C.ink}" stroke-width="1.6" pathLength="1" ${S("drawL", sp0, spl)}/>`;
  layers.forEach((l) => {
    const f = (yBot - (l.y + 44)) / (yBot - yTop);
    body += `<circle cx="${SX}" cy="${l.y + 44}" r="7" fill="${C.lime}" stroke="${C.ink}" stroke-width="2" ${S("pop", sp0 + spl * f - 0.01, 0.04)}/>`;
  });

  // dois caminhos de consumo
  const card = (x, t, d1, d2, ai, s) => `<g ${S("rise", s, 0.12)}><rect x="${x}" y="196" width="300" height="196" rx="22" fill="#fff" stroke="${ai ? C.purple : C.hair}" stroke-width="1.6"${ai ? ' stroke-dasharray="7 6"' : ""}/>
${ai ? `<path d="M${x + 40} 228l5 13 13 5-13 5-5 13-5-13-13-5 13-5z" fill="${C.purple}"/>` : `<g transform="translate(${x + 26},224)" fill="none" stroke="${C.ink}" stroke-width="2.4"><circle cx="9" cy="9" r="7"/><circle cx="31" cy="9" r="7"/><path d="M-2 34c0-8 5-12 11-12s11 4 11 12M20 34c0-8 5-12 11-12s11 4 11 12"/></g>`}
${txt(x + 24, 302, t, 26, C.ink, "start", 600)}${txt(x + 24, 336, d1, 19)}${txt(x + 24, 362, d2, 19)}</g>`;
  body += card(40, "Equipe de produto", "lê, decide e", "projeta com o sistema", false, 0.72);
  body += card(380, "Agente de IA", "gera interface a partir", "das mesmas regras", true, 0.78);
  body += `<path d="M190 392C190 440 ${SX} 430 ${SX} 470" fill="none" stroke="${C.ink}" stroke-width="1.6" pathLength="1" ${S("draw", 0.8, 0.1)}/>`;
  body += `<path d="M530 392C530 440 ${SX} 430 ${SX} 470" fill="none" stroke="${C.purple}" stroke-width="1.6" stroke-dasharray="6 6" ${S("fade", 0.84, 0.1)}/>`;
  body += `<circle cx="${SX}" cy="470" r="5" fill="${C.ink}" ${S("pop", 0.86, 0.05)}/>`;
  body += `<g ${S("fade", 0.9, 0.1)}>${txt(680, 946, "a IA consome o sistema; não o substitui", 18, C.muted, "end")}</g>`;
  body += `<!--mv--><g class="mv">${[0, 1].map((k) => `<circle r="6" fill="${C.lime}" stroke="${C.ink}" stroke-width="2" class="loop tok" style="offset-path:path('M${SX} 884V470C${SX} 430 ${k ? 530 : 190} 440 ${k ? 530 : 190} 392');animation-delay:calc(var(--t0) + ${k * 1.1}s)"/>`).join("")}</g><!--/mv-->`;

  build({
    file: OUT("design-system-ai") + name + ".svg", name, w: W, h: H, defs, body,
    title: "Design System como infraestrutura: pessoas e agentes de IA usam a mesma fonte de regras",
    desc: "Quatro camadas empilhadas de baixo para cima: Tokens (cor, espaço, tipo, raio), Componentes (botão, campo, menu, modal), Comportamento (estados, regras, quando usar) e Interfaces (telas e fluxos do produto). Uma linha vertical atravessa todas as camadas como fonte única. No topo, dois caminhos de consumo se ligam a essa mesma linha: a equipe de produto, que lê, decide e projeta com o sistema, e um agente de IA, que gera interface a partir das mesmas regras. A IA consome o sistema; não o substitui.",
    loop: `@keyframes tok{0%{opacity:0;offset-distance:0%}10%{opacity:1}82%{opacity:1;offset-distance:100%}100%{opacity:0;offset-distance:100%}}
#R .tok{offset-rotate:0deg;animation:tok 2.8s cubic-bezier(.55,0,.25,1) 2 both}`,
  });
}

/* ───────────── Artigo 3: da evidência ao insight ───────────── */
function research() {
  const name = "research-evidence-to-insight", W = 720, H = 1030;
  const bg = backdrop(name, W, H, [{ x: 620, y: 100, r: 280, o: 0.35 }]);
  let body = bg.body;
  body += headline(40, 80, "A IA organiza.", "A equipe ", "interpreta.", 34, 0);

  const qcard = (x, y, p, w = 140, hl = false) => `<g transform="translate(${x},${y})"><rect width="${w}" height="56" rx="12" fill="#fff" stroke="${hl ? C.ink : C.hair}" stroke-width="${hl ? 2 : 1.4}"/>
<text x="14" y="24" font-size="15" font-weight="700" fill="${C.purple}">${p}</text><rect x="44" y="15" width="${w - 60}" height="8" rx="4" fill="${C.hair2}"/><rect x="14" y="34" width="${w - 40}" height="8" rx="4" fill="${C.hair2}"/></g>`;

  // 01 evidência real
  body += `<g ${S("fade", 0.04, 0.08)}>${caps(40, 182, "01 · EVIDÊNCIA REAL")}${txt(680, 182, "trechos de entrevistas", 18, C.muted, "end")}</g>`;
  const src = { P1: [40, 200], P2: [200, 200], P3: [360, 200], P4: [520, 200], P5: [120, 268], P6: [440, 268] };

  // 02 agrupamento sugerido pela IA
  const clA = { P1: [64, 452], P2: [224, 452], P4: [64, 516], P6: [224, 516] }, clB = { P3: [484, 452], P5: [484, 516] };
  // rastreabilidade (por baixo): cada cartão agrupado aponta para o trecho original
  Object.entries({ ...clA, ...clB }).forEach(([p, [x, y]], i) => {
    const [sx, sy] = src[p], hl = p === "P4";
    body += `<path d="M${sx + 70} ${sy + 56}C${sx + 70} ${sy + 110} ${x + 70} ${y - 50} ${x + 70} ${y}" fill="none" stroke="${hl ? C.ink : C.lav}" stroke-width="${hl ? 2.2 : 1.4}" pathLength="1" ${S("drawL", 0.38 + i * 0.025, 0.14)}/>`;
  });
  Object.entries(src).forEach(([p, [x, y]], i) => (body += `<g ${S("pop", 0.06 + i * 0.025, 0.06)}>${qcard(x, y, p, 140, p === "P4")}</g>`));
  body += `<g ${S("fade", 0.26, 0.08)}>${caps(40, 378, "02 · AGRUPAMENTO SUGERIDO PELA IA")}</g>`;
  body += `<g ${S("bloom", 0.3, 0.1)}><rect x="40" y="396" width="400" height="190" rx="22" fill="#FBFAFF" stroke="${C.purple}" stroke-width="1.6" stroke-dasharray="7 6"/>${caps(64, 428, "TEMA", C.muted)}${txt(126, 429, "navegação", 22, C.ink, "start", 600)}</g>`;
  body += `<g ${S("bloom", 0.34, 0.1)}><rect x="460" y="396" width="220" height="190" rx="22" fill="#FBFAFF" stroke="${C.purple}" stroke-width="1.6" stroke-dasharray="7 6"/>${caps(484, 428, "TEMA", C.muted)}${txt(546, 429, "busca", 22, C.ink, "start", 600)}</g>`;
  Object.entries({ ...clA, ...clB }).forEach(([p, [x, y]], i) => {
    const [sx, sy] = src[p];
    body += `<g ${S("from", 0.38 + i * 0.025, 0.14, { dx: sx - x, dy: sy - y })}>${qcard(x, y, p, 140, p === "P4")}</g>`;
  });
  // lupa sobre P4
  body += `<g ${S("from", 0.54, 0.08, { dx: 120, dy: -60 })}><circle cx="140" cy="544" r="40" fill="none" stroke="${C.ink}" stroke-width="2.4"/><path d="M168 572l22 22" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/></g>`;

  // 03 revisão da equipe
  body += `<g ${S("fade", 0.58, 0.08)}>${caps(40, 640, "03 · REVISÃO DA EQUIPE")}</g>`;
  const acts = [["confirmar", "light"], ["dividir", "lime"], ["rejeitar", "light"]];
  let ax = 92;
  body += `<g ${S("rise", 0.6, 0.08)}><g transform="translate(40,662)" fill="none" stroke="${C.ink}" stroke-width="2.4"><circle cx="16" cy="9" r="8"/><path d="M2 34c0-9 6-14 14-14s14 5 14 14"/></g>`;
  acts.forEach(([t, k]) => { const p = pill(ax, 680, t, { kind: k, size: 18, h: 38 }); body += p.svg; ax += p.w + 10; });
  body += `</g>`;
  // dividir: um bloco só se separa em dois problemas
  body += `<g ${S("from", 0.68, 0.1, { dx: 165, dy: 0 })}><rect x="40" y="718" width="310" height="78" rx="18" fill="#fff" stroke="${C.hair}" stroke-width="1.4"/>${txt(60, 752, "onde a função está", 19, C.ink, "start", 600)}${txt(60, 780, "P1 · P2", 17, C.purple, "start", 700)}</g>
<g ${S("from", 0.68, 0.1, { dx: -165, dy: 0 })}><rect x="370" y="718" width="310" height="78" rx="18" fill="#fff" stroke="${C.ink}" stroke-width="2"/>${txt(390, 752, "nome que o público não usa", 19, C.ink, "start", 600)}${txt(390, 780, "P4 · P6", 17, C.purple, "start", 700)}</g>`;
  body += `<g ${S("wipeL", 0.76, 0.08)}>${txt(680, 828, "um tema da IA virou dois problemas diferentes", 18, C.muted, "end")}</g>`;

  // 04 insight
  body += `<rect x="40" y="852" width="640" height="148" rx="24" fill="${C.ink}" ${S("wipeDown", 0.8, 0.1)}/><g ${S("wipeR", 0.86, 0.1)}>
${caps(68, 890, "04 · INSIGHT COM EVIDÊNCIAS", C.lime)}
${txt(68, 930, "O nome da função não corresponde", 24, "#fff", "start", 600)}${txt(68, 962, "à linguagem do público.", 24, "#fff", "start", 600)}
${pill(652, 960, "hipótese para testar", { kind: "lime", size: 16, h: 32, anchor: "end" }).svg}</g>`;

  body += `<!--mv--><g class="mv"><circle r="6" fill="${C.lime}" stroke="${C.ink}" stroke-width="2" class="loop tok" style="offset-path:path('M134 516C134 466 590 366 590 256')"/></g><!--/mv-->`;

  build({
    file: OUT("ai-user-research") + name + ".svg", name, w: W, h: H, body, defs: bg.defs,
    title: "Da evidência ao insight: a IA organiza, a equipe interpreta",
    desc: "Exemplo hipotético em quatro etapas. 01, evidência real: seis trechos de entrevistas, de P1 a P6. 02, agrupamento sugerido pela IA: um tema chamado navegação com P1, P2, P4 e P6, e outro chamado busca com P3 e P5; cada cartão agrupado tem uma linha que volta ao trecho original, e uma lupa destaca P4. 03, revisão da equipe, com as ações confirmar, dividir e rejeitar: a equipe escolhe dividir, e o tema da IA vira dois problemas diferentes, onde a função está (P1, P2) e nome que o público não usa (P4, P6). 04, insight com evidências: o nome da função não corresponde à linguagem do público, marcado como hipótese para testar.",
    loop: `@keyframes tok{0%{opacity:0;offset-distance:0%}10%{opacity:1}80%{opacity:1;offset-distance:100%}100%{opacity:0;offset-distance:100%}}
#R .tok{offset-rotate:0deg;animation:tok 2.4s cubic-bezier(.55,0,.25,1) 2 both;animation-delay:var(--t0)}`,
  });
}

/* ───────────── Artigo 4: modelo operacional com IA ───────────── */
function operating() {
  const name = "ai-product-operating-model", W = 720, H = 1020;
  const bg = backdrop(name, W, H, [{ x: 360, y: 560, r: 360, o: 0.3 }]);
  const cx = 360, r = 160, yT = 410, yB = 690; // pista: semicírculos em cima/embaixo, retas nas laterais
  const track = `M${cx} ${yT - r}A${r} ${r} 0 0 1 ${cx + r} ${yT}V${yB}A${r} ${r} 0 0 1 ${cx - r} ${yB}V${yT}A${r} ${r} 0 0 1 ${cx} ${yT - r}`;
  const arcPt = (yc, deg) => [cx + r * Math.cos((deg * Math.PI) / 180), yc + r * Math.sin((deg * Math.PI) / 180)].map((v) => +v.toFixed(1));
  let body = bg.body;
  body += headline(40, 80, "A IA acelera etapas.", "As decisões ", "fecham o ciclo.", 34, 0);

  // faixa translúcida "IA como apoio" sobre as etapas que ela acelera
  // caneta percorre a pista; tudo acende na fração do trajeto em que fica
  const q = (Math.PI * r) / 2, Ls = yB - yT, L = 4 * q + 2 * Ls;
  const P0 = 0.1, PL = 0.62, at = (len) => P0 + PL * (len / L);
  const band = (d, from, to) => `<path d="${d}" fill="none" stroke="${C.purple2}" stroke-opacity=".22" stroke-width="40" stroke-linecap="round" pathLength="1" ${S("drawL", at(from), Math.max(0.01, at(to) - at(from)))}/>`;
  const [t1x, t1y] = arcPt(yT, -140), [t2x, t2y] = arcPt(yT, -40), [t0x, t0y] = arcPt(yT, -90);
  const deg = (dg) => (Math.PI * r * dg) / 180;
  body += band(`M${t0x} ${t0y}A${r} ${r} 0 0 1 ${t2x} ${t2y}`, 0, deg(50));
  body += band(`M${t1x} ${t1y}A${r} ${r} 0 0 1 ${t0x} ${t0y}`, L - deg(50), L);
  body += band(`M${cx + r} ${yT + 150}V${yB}A${r} ${r} 0 0 1 ${cx - r} ${yB}V${yB - 10}`, q + 150, 3 * q + 2 * Ls - Ls + 10);

  body += `<path d="${track}" fill="none" stroke="${C.hair}" stroke-width="2" stroke-dasharray="2 7" stroke-linecap="round" ${S("fade", 0.04, 0.05)}/>`;
  body += `<path d="${track}" fill="none" stroke="${C.purple}" stroke-width="2.8" stroke-linecap="round" pathLength="1" ${S("drawL", P0, PL)}/>`;

  const stages = [
    { n: "Descoberta", p: [cx, yT - r], at: "top" },
    { n: "Definição", p: [cx + r, yT], at: "right" },
    { n: "Exploração", p: [cx + r, yB], at: "right" },
    { n: "Validação", p: [cx, yB + r], at: "bottom" },
    { n: "Entrega", p: [cx - r, yB], at: "left" },
    { n: "Aprendizado", p: [cx - r, yT], at: "left" },
  ];
  const stageLen = [0, q, q + Ls, 2 * q + Ls, 3 * q + Ls, 3 * q + 2 * Ls];
  stages.forEach((s, k) => {
    const [x, y] = s.p, st = at(stageLen[k]) - 0.005;
    body += `<g ${S("pop", st, 0.06)}><circle cx="${x}" cy="${y}" r="10" fill="#fff" stroke="${C.purple}" stroke-width="2.8"/></g>`;
    let tx = x, ty = y, an = "middle";
    if (s.at === "top") ty = y - 56;
    if (s.at === "bottom") ty = y + 34;
    if (s.at === "right") { tx = x + 26; ty = y - 14; an = "start"; }
    if (s.at === "left") { tx = x - 26; ty = y - 14; an = "end"; }
    body += `<g ${S(an === "end" ? "wipeL" : "wipeR", st + 0.01, 0.07)}>${caps(tx, ty, `0${k + 1}`, C.purple, an)}${txt(tx, ty + 28, s.n, 23, C.ink, an, 600)}</g>`;
  });

  // pontos de decisão humana
  const diamond = (x, y) => `<rect x="${x - 11}" y="${y - 11}" width="22" height="22" rx="3" transform="rotate(45 ${x} ${y})" fill="${C.lime}" stroke="${C.ink}" stroke-width="2.4"/>`;
  const [ex, ey] = arcPt(yT, -45), [cx2, cy2] = arcPt(yB, 45);
  const dec = [
    { t: "Evidência", p: [ex, ey], l: [ex - 26, ey + 40], an: "end", len: deg(45) },
    { t: "Critério", p: [cx2, cy2], l: [cx2 - 26, cy2 - 26], an: "end", len: q + Ls + deg(45) },
    { t: "Responsabilidade", p: [cx - r, (yT + yB) / 2], l: [cx - r + 28, (yT + yB) / 2 + 7], an: "start", len: 3 * q + Ls + Ls / 2 },
  ];
  dec.forEach((d, i) => {
    body += `<!--mv--><g class="mv"><circle cx="${d.p[0]}" cy="${d.p[1]}" r="16" fill="none" stroke="${C.ink}" stroke-width="1.6" class="loop ping" style="animation-delay:calc(var(--t0) + ${(0.4 + i * 0.5).toFixed(1)}s)"/></g><!--/mv-->`;
    const t = at(d.len) - 0.005;
    body += `<circle cx="${d.p[0]}" cy="${d.p[1]}" r="24" fill="${C.lime}" opacity=".35" ${S("bloom", t, 0.06)}/><g ${S("pop", t, 0.05)}>${diamond(d.p[0], d.p[1])}</g><g ${S(d.an === "end" ? "wipeL" : "wipeR", t + 0.02, 0.06)}>${txt(d.l[0], d.l[1], d.t, 20, C.ink, d.an, 700)}</g>`;
  });

  // centro
  body += `<g ${S("wipeR", 0.74, 0.1)}>${caps(cx + 20, 616, "CICLO CONTÍNUO", C.muted, "middle")}${txt(cx + 20, 646, "o que se aprende", 19, C.text, "middle")}${txt(cx + 20, 672, "volta para a descoberta", 19, C.text, "middle")}</g>`;

  // legenda
  body += `<g ${S("fade", 0.9, 0.1)} font-size="18" fill="${C.muted}">
<g transform="translate(40,978)"><path d="M0 0H30" stroke="${C.purple}" stroke-width="2.6"/><text x="42" y="6">etapa do ciclo</text></g>
<g transform="translate(232,978)"><path d="M6 0H24" stroke="${C.purple2}" stroke-opacity=".3" stroke-width="18" stroke-linecap="round"/><text x="42" y="6">IA como apoio</text></g>
<g transform="translate(440,978)">${diamond(12, 0)}<text x="34" y="6">decisão humana</text></g></g>`;

  body += `<g ${S("fade", P0 - 0.02, 0.03)}><circle r="10" fill="${C.lime}" stroke="${C.ink}" stroke-width="2.4" class="s along" style="--s:${P0};--l:${PL};offset-path:path('${track}')"/></g>`;

  build({
    file: OUT("ai-product-workflow") + name + ".svg", name, w: W, h: H, defs: bg.defs, body, build: 3,
    title: "Modelo operacional de produto com IA: seis etapas, a IA como apoio e três decisões humanas",
    desc: "Um ciclo em forma de pista com seis etapas em sentido horário: 01 Descoberta, 02 Definição, 03 Exploração, 04 Validação, 05 Entrega e 06 Aprendizado, que volta para a Descoberta. Uma faixa translúcida chamada IA como apoio cobre os trechos da Descoberta e de Exploração a Entrega, onde a IA pode acelerar tarefas. Três losangos marcam decisões humanas que ligam o ciclo: Evidência, entre Descoberta e Definição; Critério, entre Exploração e Validação; e Responsabilidade, entre Entrega e Aprendizado.",
    loop: `@keyframes ping{0%{opacity:0;transform:scale(1)}30%{opacity:.8}100%{opacity:0;transform:scale(2)}}
#R .ping{transform-box:fill-box;transform-origin:center;animation:ping 1.8s ease-out 3 both}`,
  });
}

bridge();
infra();
research();
operating();
