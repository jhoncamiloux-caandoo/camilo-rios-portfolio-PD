/* Visuais do artigo "Processo não é receita" → public/images/articles/design-process/
   node scripts/article-visuals/design-process.mjs */
import { fileURLToPath } from "node:url";
import { build, backdrop, C, S, esc, pill, mixed, headline, illustrativeTag } from "./lib.mjs";

const OUT = fileURLToPath(new URL("../../public/images/articles/design-process/", import.meta.url));

/* pessoas: a forma diz o papel (não só a cor) */
const person = (kind, x, y, s = 1) =>
  kind === "d" ? `<circle cx="${x}" cy="${y}" r="${8 * s}" fill="${C.ink}"/>`
  : kind === "l" ? `<circle cx="${x}" cy="${y}" r="${8 * s}" fill="none" stroke="${C.ink}" stroke-width="2.4"/><circle cx="${x}" cy="${y}" r="${2.6 * s}" fill="${C.ink}"/>`
  : `<rect x="${x - 7 * s}" y="${y - 7 * s}" width="${14 * s}" height="${14 * s}" rx="2" transform="rotate(45 ${x} ${y})" fill="${C.lime}" stroke="${C.ink}" stroke-width="2"/>`;

/* ───────────── 1. Três camadas: arcos aninhados ───────────── */
function layers() {
  const name = "design-system-layers", W = 720, H = 900, B = 860;
  const bg = backdrop(name, W, H, [{ x: 620, y: 90, r: 300, o: 0.4 }]);
  const arch = (x1, x2, top) => {
    const r = (x2 - x1) / 2;
    return `M${x1} ${B}V${top + r}A${r} ${r} 0 0 1 ${x2} ${top + r}V${B}Z`;
  };
  const defs = bg.defs + `
<linearGradient id="${name}-a1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E3DAFF"/><stop offset="1" stop-color="#F4F0FF"/></linearGradient>
<linearGradient id="${name}-a2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C6B4FF"/><stop offset="1" stop-color="#E4DBFF"/></linearGradient>
<linearGradient id="${name}-a3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8462FF"/><stop offset="1" stop-color="#4A1FD8"/></linearGradient>`;

  const center = (y, t, size, fill, s) => `<text x="360" y="${y}" font-size="${size}" text-anchor="middle" fill="${fill}" ${S("wipeR", s, 0.1)}>${esc(t)}</text>`;
  let body = bg.body;
  body += headline(40, 78, "Do que se repete", "ao que se ", "decide", 34, 0);
  body += `<g ${S("fade", 0.86, 0.12)}><text x="680" y="70" font-size="17" text-anchor="end" fill="${C.muted}">cada camada</text><text x="680" y="94" font-size="17" text-anchor="end" fill="${C.muted}">sustenta a de dentro</text></g>`;

  // arcos (crescem a partir do chão)
  body += `<path d="${arch(40, 680, 150)}" fill="url(#${name}-a1)" stroke="${C.hair}" stroke-width="1.5" ${S("wipeUp", 0.04, 0.24)}/>`;
  body += `<path d="${arch(130, 590, 350)}" fill="url(#${name}-a2)" stroke="${C.lav}" stroke-width="1.5" ${S("wipeUp", 0.3, 0.24)}/>`;
  body += `<path d="${arch(215, 505, 570)}" fill="url(#${name}-a3)" ${S("wipeUp", 0.56, 0.24)}/>`;
  body += `<path d="M24 ${B}H696" stroke="${C.hair}" stroke-width="1.5" ${S("fade", 0, 0.1)}/>`;

  // loop: um contorno converge da base para o núcleo (estrutura e repertório alimentam a decisão)
  body += `<!--mv--><g class="mv">${[0, 1, 2].map((i) => `<path d="${arch(40, 680, 150)}" fill="none" stroke="${C.lime}" stroke-width="3" class="loop conv" style="animation-delay:calc(var(--t0) + ${i * 0.9}s)"/>`).join("")}</g><!--/mv-->`;

  // rótulos
  const p1 = pill(360, 205, "Estrutura", { num: "01", anchor: "middle" });
  const p2 = pill(360, 405, "Repertório", { num: "02", anchor: "middle" });
  const p3 = pill(360, 622, "Autonomia", { num: "03", anchor: "middle", kind: "lime" });
  body += `<g ${S("pop", 0.18, 0.1)}>${p1.svg}</g>`;
  body += center(258, "arquivos · Design System · handoff", 19, C.text, 0.22);
  body += center(288, "decisões registradas · papéis", 19, C.text, 0.26);
  body += `<g ${S("pop", 0.44, 0.1)}>${p2.svg}</g>`;
  body += center(456, "entrevista · dados · JTBD · jornada", 19, C.text, 0.48);
  body += center(486, "protótipo · teste · experimento", 19, C.text, 0.52);
  body += `<g ${S("pop", 0.72, 0.1)}>${p3.svg}</g>`;
  body += center(684, "propor caminhos", 21, "#fff", 0.77);
  body += center(716, "questionar premissas", 21, "#fff", 0.81);
  body += center(748, "assumir a escolha", 21, "#fff", 0.85);
  body += `<g ${S("wipeR", 0.9, 0.1)}><text x="360" y="812" font-size="15" font-weight="700" letter-spacing=".14em" text-anchor="middle" fill="#E7E0FF">DECISÃO DO TIME</text></g>`;

  build({
    file: OUT + name + ".svg", name, w: W, h: H, defs, body,
    title: "Três camadas do trabalho de design: Estrutura, Repertório e Autonomia",
    desc: "Três arcos aninhados sobre a mesma base. O maior, Estrutura, reúne o que funciona igual para todos: arquivos, Design System, handoff, decisões registradas e papéis. Dentro dele, Repertório reúne os métodos que o time domina: entrevista, dados, JTBD, jornada, protótipo, teste e experimento. No núcleo, Autonomia: propor caminhos, questionar premissas e assumir a escolha, que é a decisão do time. Cada camada sustenta a de dentro.",
    css: `#R .conv{transform-box:view-box;transform-origin:360px 860px}`,
    loop: `@keyframes conv{0%{opacity:0;transform:scale(1)}15%{opacity:.9}85%{opacity:.6}100%{opacity:0;transform:scale(.46)}}
#R .conv{animation:conv 2.6s cubic-bezier(.45,0,.2,1) 2 both}`,
  });
}

/* ───────────── 2. Rede: o que um squad aprende chega aos outros ───────────── */
function network() {
  const name = "design-knowledge-network", W = 720, H = 920, ox = 290, oy = 480, R = 180;
  const bg = backdrop(name, W, H, [{ x: 640, y: 120, r: 260, o: 0.3 }]);
  const defs = bg.defs + `<radialGradient id="${name}-orb"><stop offset="0" stop-color="#3A12C4"/><stop offset=".45" stop-color="#5B2EE8"/><stop offset=".7" stop-color="#9C84FF" stop-opacity=".75"/><stop offset="1" stop-color="#DCD2FF" stop-opacity="0"/></radialGradient>`;
  let body = bg.body;

  body += headline(40, 84, "O que um squad aprende", "chega ", "aos outros", 32, 0);

  // trocas diretas: feixes de linhas finas
  const bundle = (d, s) => `<g fill="none" stroke="${C.purple2}" stroke-width="1.3" stroke-linecap="round">${[-6, 0, 6].map((o, i) => `<g transform="translate(${o},${o / 2})"><path d="${d}" pathLength="1" ${S("draw", s + i * 0.02, 0.16)}/></g>`).join("")}</g>`;
  const ab = "M612 266C664 318 664 392 628 438";
  const bc = "M574 640C552 742 438 800 330 790";
  body += bundle(ab, 0.7) + bundle(bc, 0.74);

  // comunidade (esfera)
  body += `<circle cx="${ox}" cy="${oy}" r="${R + 10}" fill="url(#${name}-orb)" ${S("bloom", 0.06, 0.3)}/>`;
  body += `<circle cx="${ox}" cy="${oy}" r="118" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1.2" stroke-dasharray="2 6" ${S("fade", 0.3, 0.15)}/>`;
  body += `<g ${S("fade", 0.26, 0.14)}><text x="${ox}" y="${oy - 8}" font-size="30" text-anchor="middle" fill="#fff" font-weight="400">Comunidade</text><text x="${ox}" y="${oy + 28}" font-size="30" text-anchor="middle" fill="#fff" font-weight="700">de prática</text>
<text x="${ox}" y="${oy + 62}" font-size="16" font-weight="500" text-anchor="middle" fill="#fff" opacity=".9">crítica · demos · registro</text></g>`;

  // squads: bloco editorial + conector fino com pontas
  const squad = (x, y, num, nm, learn, s) => {
    const pl = pill(x, y, `Squad ${num}`, { kind: "light", size: 16, h: 34 });
    return `<g ${S("rise", s, 0.12)}>${pl.svg}
<g transform="translate(${x + pl.w + 16},${y})">${person("d", 8, 0)}${person("l", 34, 0)}${person("s", 60, 0)}</g>
<text x="${x}" y="${y + 54}" font-size="30" font-weight="600" fill="${C.ink}" letter-spacing="-.01em">${nm}</text>
<text x="${x}" y="${y + 84}" font-size="13" font-weight="700" letter-spacing=".14em" fill="${C.purple}">APRENDEU</text>
<text x="${x}" y="${y + 112}" font-size="20" fill="${C.muted}">${esc(learn[0])}</text><text x="${x}" y="${y + 138}" font-size="20" fill="${C.muted}">${esc(learn[1])}</text></g>`;
  };
  const link = (d, a, b, s) => `<path d="${d}" fill="none" stroke="${C.ink}" stroke-width="1.3" pathLength="1" ${S("draw", s, 0.12)}/><circle cx="${a[0]}" cy="${a[1]}" r="4.5" fill="${C.purple}" ${S("pop", s, 0.05)}/><circle cx="${b[0]}" cy="${b[1]}" r="4.5" fill="${C.purple}" ${S("pop", s + 0.1, 0.05)}/>`;

  body += squad(448, 184, "01", "Onboarding", ["fluxo de primeiro", "acesso mais curto"], 0.32);
  body += link("M436 238C404 238 392 290 392 336", [436, 238], [392, 336], 0.38);
  body += squad(500, 470, "02", "Pagamentos", ["erro de cartão", "explicado na tela"], 0.46);
  body += link("M488 524H462", [488, 524], [462, 524], 0.52);
  body += squad(40, 700, "03", "Atendimento", ["contraste e foco", "visível no teclado"], 0.6);
  body += link("M188 640C164 662 120 668 100 688", [188, 640], [100, 688], 0.64);

  // aprendizados circulando (offset-path)
  const routes = [
    "M392 336C360 400 330 430 290 480C250 530 214 600 188 640",
    "M628 438C664 392 664 318 612 266",
    "M330 790C438 800 552 742 574 640",
    "M462 524C420 524 360 500 290 480C220 460 190 380 228 330",
  ];
  // durante a montagem: o aprendizado do Squad 01 atravessa a comunidade e chega ao Squad 03
  body += `<g ${S("fade", 0.66, 0.02)}><circle r="8" fill="${C.lime}" stroke="${C.ink}" stroke-width="2.2" class="s along" style="--s:.67;--l:.2;offset-path:path('${routes[0]}')"/></g>`;
  body += `<!--mv--><g class="mv">${routes.map((r, i) => `<circle r="7" fill="${C.lime}" stroke="${C.ink}" stroke-width="2" class="loop tok" style="offset-path:path('${r}');animation-delay:calc(var(--t0) + ${(i * 0.8).toFixed(1)}s)"/>`).join("")}</g><!--/mv-->`;

  // legenda
  body += `<g ${S("fade", 0.88, 0.12)} font-size="18" fill="${C.muted}">
<g transform="translate(372,846)">${person("d", 6, 0)}<text x="20" y="6">designer</text>${person("l", 118, 0)}<text x="132" y="6">lead</text>${person("s", 194, 0)}<text x="208" y="6">especialista</text></g>
<g transform="translate(372,880)"><path d="M0 -5H26M0 0H26M0 5H26" stroke="${C.purple2}" stroke-width="1.3"/><text x="36" y="6">troca direta</text><circle cx="160" cy="0" r="6" fill="${C.lime}" stroke="${C.ink}" stroke-width="2"/><text x="174" y="6">aprendizado</text></g></g>`;

  build({
    file: OUT + name + ".svg", name, w: W, h: H, defs, body,
    title: "O que um squad aprende chega aos outros por uma comunidade de prática",
    desc: "Uma esfera central representa a comunidade de prática, com crítica, demos e registro. Em volta, três squads, cada um com designer, lead e especialista, e um aprendizado: Onboarding encurtou o fluxo de primeiro acesso, Pagamentos explicou o erro de cartão na tela, Atendimento melhorou contraste e foco visível no teclado. Os aprendizados passam pela comunidade e também por trocas diretas entre squads, sem hierarquia entre eles.",
    loop: `@keyframes tok{0%{opacity:0;offset-distance:0%}10%{opacity:1}80%{opacity:1;offset-distance:100%}100%{opacity:0;offset-distance:100%}}
#R .tok{offset-rotate:0deg;animation:tok 3.2s cubic-bezier(.55,0,.25,1) 2 both}`,
  });
}

/* ───────────── 3. Diagnóstico por dimensão (dados ilustrativos) ───────────── */
function diagnostic() {
  const name = "design-maturity-diagnostic", W = 720, H = 1010;
  const bg = backdrop(name, W, H, [{ x: 650, y: 60, r: 280, o: 0.35 }]);
  const defs = bg.defs + `<pattern id="${name}-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="#fff"/><rect width="2.6" height="6" fill="${C.ink}"/></pattern>
<linearGradient id="${name}-seg" gradientUnits="userSpaceOnUse" x1="40" y1="0" x2="680" y2="0"><stop offset="0" stop-color="${C.lav}"/><stop offset="1" stop-color="${C.purple}"/></linearGradient>`;
  const X = (k) => 40 + k * 160;
  const rows = [
    { n: "Participação", q: "Em que momento o design entra nas decisões?", a: ["entra na entrega", "entra na definição"], v: [1, 2] },
    { n: "Pesquisa", q: "O time consegue aprender com usuários?", a: ["sem acesso a usuários", "aprende com frequência"], v: [0, 2], bar: 1 },
    { n: "Colaboração", q: "Design e engenharia decidem juntos?", a: ["passa o arquivo", "decide junto"], v: [2, 3] },
    { n: "Consistência", q: "Há padrões que sustentam a qualidade?", a: ["cada um do seu jeito", "padrões compartilhados"], v: [3, 4] },
    { n: "Autonomia", q: "As pessoas decidem com contexto?", a: ["aprovação a cada passo", "decide com contexto"], v: [1, 2] },
    { n: "Impacto", q: "O trabalho chega ao resultado do produto?", a: ["mede entregas", "mede resultado"], v: [1, 2] },
  ];
  const hoje = (x, y) => `<circle cx="${x}" cy="${y}" r="10" fill="#fff" stroke="${C.ink}" stroke-width="2.6"/>`;
  const prox = (x, y) => `<rect x="${x - 10}" y="${y - 10}" width="20" height="20" rx="2.5" transform="rotate(45 ${x} ${y})" fill="${C.lime}" stroke="${C.ink}" stroke-width="2.2"/>`;
  const bar = (x, y, h = 34) => `<rect x="${x - 6}" y="${y - h / 2}" width="12" height="${h}" rx="3" fill="url(#${name}-hatch)" stroke="${C.ink}" stroke-width="1.6"/>`;

  let body = bg.body;
  body += headline(40, 80, "Onde o time está", "e o ", "próximo passo", 34, 0);
  body += `<g ${S("fade", 0.04, 0.1)}>${illustrativeTag(680, 70)}</g>`;

  rows.forEach((r, i) => {
    const y0 = 196 + i * 126, ty = y0 + 66, b = 0.08 + i * 0.13;
    const [a, z] = r.v;
    body += `<g ${S("wipeR", b, 0.1)}><text x="40" y="${y0 + 8}" font-size="24" font-weight="600" fill="${C.ink}" letter-spacing="-.01em">${r.n}</text><text x="40" y="${y0 + 36}" font-size="19" fill="${C.muted}">${esc(r.q)}</text></g>`;
    body += `<path d="M${X(0)} ${ty}H${X(4)}" stroke="${C.hair}" stroke-width="2" stroke-linecap="round" pathLength="1" ${S("draw", b + 0.02, 0.12)}/>`;
    body += `<g ${S("fade", b + 0.06, 0.06)}>${[0, 1, 2, 3, 4].map((k) => `<circle cx="${X(k)}" cy="${ty}" r="3.5" fill="${C.hair}"/>`).join("")}</g>`;
    body += `<g ${S("fade", b + 0.06, 0.08)} font-size="18" fill="${C.muted}"><text x="40" y="${ty + 28}">${esc(r.a[0])}</text><text x="680" y="${ty + 28}" text-anchor="end">${esc(r.a[1])}</text></g>`;
    if (r.bar !== undefined) body += `<g ${S("sink", b + 0.04, 0.06)}>${bar(X(r.bar), ty)}</g><!--mv--><g class="mv"><rect x="${X(r.bar) - 12}" y="${ty - 23}" width="24" height="46" rx="8" fill="none" stroke="${C.ink}" stroke-width="1.5" class="loop ping"/></g><!--/mv-->`;
    if (r.bar === undefined) {
      // o próximo passo sai do "hoje" e desliza pelo trilho até o destino, deixando o traço
      body += `<path d="M${X(a) + 16} ${ty}H${X(z) - 18}" stroke="url(#${name}-seg)" stroke-width="3.5" stroke-linecap="round" pathLength="1" ${S("draw", b + 0.1, 0.1)}/>`;
      body += `<g ${S("pop", b + 0.07, 0.05)}>${hoje(X(a), ty)}</g><g ${S("from", b + 0.1, 0.1, { dx: X(a) - X(z), dy: 0 })}>${prox(X(z), ty)}</g>`;
    } else {
      // com barreira: o traço anda até ela e para; depois dela, só uma intenção tracejada
      const bx = X(r.bar);
      body += `<path d="M${X(a) + 16} ${ty}H${bx - 12}" stroke="url(#${name}-seg)" stroke-width="3.5" stroke-linecap="round" pathLength="1" ${S("draw", b + 0.1, 0.06)}/>`;
      body += `<path d="M${bx + 12} ${ty}H${X(z) - 18}" stroke="${C.purple}" stroke-width="2.4" stroke-dasharray="4 6" stroke-linecap="round" ${S("wipeR", b + 0.2, 0.08)}/>`;
      body += `<g ${S("pop", b + 0.07, 0.05)}>${hoje(X(a), ty)}</g><g ${S("pop", b + 0.27, 0.06)}>${prox(X(z), ty)}</g>`;
    }
  });

  body += `<g ${S("fade", 0.86, 0.12)} font-size="18" fill="${C.muted}"><g transform="translate(40,968)">${hoje(10, 0)}<text x="30" y="6">hoje</text>${prox(108, 0)}<text x="128" y="6">próximo passo</text>${bar(268, 0, 26)}<text x="284" y="6">barreira fora do time de design</text></g></g>`;

  build({
    file: OUT + name + ".svg", name, w: W, h: H, defs, body, build: 3.2,
    title: "Diagnóstico de maturidade de design em seis dimensões, com dados ilustrativos",
    desc: "Exemplo com dados ilustrativos, que não representam nenhum time real. Seis linhas, uma por dimensão: Participação, Pesquisa, Colaboração, Consistência, Autonomia e Impacto, cada uma com uma pergunta e dois extremos descritivos, por exemplo de entra na entrega a entra na definição. Um círculo marca onde o time está hoje e um losango marca o próximo passo. Na linha de Pesquisa, uma barra hachurada entre os dois marcadores mostra uma barreira que não depende do time de design, como a falta de acesso a usuários. O diagrama não classifica times como bons ou ruins.",
    loop: `@keyframes ping{0%{opacity:0;transform:scale(.8)}30%{opacity:.8}100%{opacity:0;transform:scale(1.5)}}
#R .ping{transform-box:fill-box;transform-origin:center;animation:ping 1.8s ease-out 3 both;animation-delay:var(--t0)}`,
  });
}

/* ───────────── 4. Ciclo: a IA acelera, o time decide ───────────── */
function loop() {
  const name = "design-process-learning-loop", W = 720, H = 900, cx = 372, cy = 440, R = 190;
  const bg = backdrop(name, W, H, [{ x: cx, y: cy, r: 330, o: 0.35 }]);
  const defs = bg.defs + `<radialGradient id="${name}-orb"><stop offset="0" stop-color="#3A12C4"/><stop offset=".5" stop-color="#5B2EE8"/><stop offset=".8" stop-color="#B9A6FF" stop-opacity=".5"/><stop offset="1" stop-color="#DCD2FF" stop-opacity="0"/></radialGradient>
<linearGradient id="${name}-ring" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${C.lav}"/><stop offset="1" stop-color="${C.purple}"/></linearGradient>`;
  const ang = (k) => ((-90 + k * 72) * Math.PI) / 180;
  const P = (k, r = R) => [+(cx + r * Math.cos(ang(k))).toFixed(1), +(cy + r * Math.sin(ang(k))).toFixed(1)];
  const steps = [
    { n: "Contexto", d: "o que já sabemos", at: "top" },
    { n: "Decisão", d: "o time escolhe", at: "right" },
    { n: "Execução", d: "a IA ajuda aqui", at: "right" },
    { n: "Avaliação", d: "funcionou?", at: "bl" },
    { n: "Aprendizado", d: "o que fica", at: "left" },
  ];
  const circle = `M${cx} ${cy - R}A${R} ${R} 0 1 1 ${cx - 0.01} ${cy - R}`;
  // a caneta percorre o anel entre P0 e P0+PL do progresso; a etapa k acende quando ela chega (fração k/5)
  const P0 = 0.12, PL = 0.62, at = (f) => P0 + PL * f;

  let body = bg.body;
  body += headline(40, 80, "A IA acelera a execução.", "O time ", "decide.", 32, 0);

  // anel: trilho apagado + traço que a caneta deixa
  body += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${C.hair2}" stroke-width="2" stroke-dasharray="2 7" stroke-linecap="round" ${S("fade", 0.06, 0.06)}/>`;
  body += `<path d="${circle}" fill="none" stroke="url(#${name}-ring)" stroke-width="3" stroke-linecap="round" pathLength="1" ${S("drawL", P0, PL)}/>`;
  for (let k = 0; k < 5; k++) {
    const [x, y] = P(k + 0.5), a = -90 + k * 72 + 36;
    body += `<g transform="translate(${x},${y}) rotate(${a + 90})"><path d="M-5 -7 3 0-5 7" fill="none" stroke="${C.ink}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" ${S("pop", at((k + 0.5) / 5), 0.04)}/></g>`;
  }

  // etapas: cada uma acende quando a caneta passa
  steps.forEach((s, k) => {
    const [x, y] = P(k), dec = k === 1, st = at(k / 5) - 0.01;
    body += `<circle cx="${x}" cy="${y}" r="9" fill="#fff" stroke="${C.hair}" stroke-width="2" ${S("fade", 0.06, 0.06)}/>`;
    body += dec
      ? `<circle cx="${x}" cy="${y}" r="26" fill="${C.lime}" opacity=".35" ${S("bloom", st, 0.08)}/><g ${S("pop", st, 0.05)}><circle cx="${x}" cy="${y}" r="13" fill="${C.lime}" stroke="${C.ink}" stroke-width="2.4"/></g>`
      : `<g ${S("pop", st, 0.05)}><circle cx="${x}" cy="${y}" r="9" fill="#fff" stroke="${C.purple}" stroke-width="2.8"/><circle cx="${x}" cy="${y}" r="3.2" fill="${C.purple}"/></g>`;
    let tx = x, ty = y, an = "middle";
    if (s.at === "top") ty = y - 64;
    if (s.at === "right") { tx = x + 28; ty = y - 18; an = "start"; }
    if (s.at === "left") { tx = x - 28; ty = y - 18; an = "end"; }
    if (s.at === "bl") { tx = x - 26; ty = y + 26; an = "end"; }
    const wipe = an === "end" ? "wipeL" : "wipeR";
    body += `<g ${S(wipe, st + 0.01, 0.07)}><text x="${tx}" y="${ty}" font-size="14" font-weight="700" letter-spacing=".12em" text-anchor="${an}" fill="${C.purple}">0${k + 1}</text>
<text x="${tx}" y="${ty + 30}" font-size="24" font-weight="600" text-anchor="${an}" fill="${C.ink}" letter-spacing="-.01em">${s.n}</text>
<text x="${tx}" y="${ty + 56}" font-size="18" text-anchor="${an}" fill="${C.muted}">${esc(s.d)}</text></g>`;
  });

  // IA: aparece quando a caneta chega à Execução (e não antes)
  const [ex, ey] = P(2), tIA = at(2 / 5);
  const ia = pill(ex - 18, 752, "IA · apoio", { kind: "line", size: 17, h: 36 });
  body += `<circle cx="${ex}" cy="${ey}" r="24" fill="none" stroke="${C.purple}" stroke-width="1.6" stroke-dasharray="4 5" ${S("bloom", tIA + 0.01, 0.06)}/>`;
  body += `<path d="M${ex} ${ey + 26}V734" fill="none" stroke="${C.purple}" stroke-width="1.6" stroke-dasharray="5 6" ${S("wipeDown", tIA + 0.03, 0.06)}/>`;
  body += `<g ${S("rise", tIA + 0.06, 0.08)}>${ia.svg}<text x="${ex - 18}" y="802" font-size="19" fill="${C.muted}">explora opções,</text><text x="${ex - 18}" y="828" font-size="19" fill="${C.muted}">gera e acelera</text></g>`;

  // centro: depois da volta completa, o time
  const tC = P0 + PL;
  body += `<circle cx="${cx}" cy="${cy}" r="132" fill="url(#${name}-orb)" ${S("bloom", tC - 0.04, 0.14)}/>`;
  body += `<g ${S("wipeR", tC + 0.04, 0.1)}><text x="${cx}" y="${cy - 6}" font-size="32" text-anchor="middle" fill="#fff" letter-spacing="-.01em"><tspan font-weight="400">O time </tspan><tspan font-weight="700">decide</tspan></text><text x="${cx}" y="${cy + 26}" font-size="16" font-weight="500" text-anchor="middle" fill="#fff" opacity=".92">o que vale construir</text></g>`;

  // legenda
  body += `<g ${S("fade", 0.9, 0.08)} font-size="18" fill="${C.muted}"><g transform="translate(40,812)"><path d="M0 0H30" stroke="${C.purple}" stroke-width="2.6"/><text x="42" y="6">etapa conduzida pelo time</text></g>
<g transform="translate(40,846)"><path d="M0 0H30" stroke="${C.purple}" stroke-width="1.6" stroke-dasharray="5 6"/><text x="42" y="6">apoio da IA</text></g></g>`;

  // a caneta: percorre o anel com o scroll e termina de volta no Contexto
  body += `<g ${S("fade", P0 - 0.02, 0.03)}><circle r="10" fill="${C.lime}" stroke="${C.ink}" stroke-width="2.4" class="s along" style="--s:${P0};--l:${PL};offset-path:path('${circle}')"/></g>`;
  // depois de pronto: um anel de destaque na Decisão (onde a escolha é do time)
  const [dx, dy] = P(1);
  body += `<!--mv--><g class="mv"><circle cx="${dx}" cy="${dy}" r="13" fill="none" stroke="${C.ink}" stroke-width="1.6" class="loop ping"/></g><!--/mv-->`;

  build({
    file: OUT + name + ".svg", name, w: W, h: H, defs, body, build: 3.4,
    title: "Ciclo contínuo: contexto, decisão, execução, avaliação e aprendizado, com a IA como apoio",
    desc: "Um ciclo em sentido horário com cinco etapas: 01 Contexto, o que já sabemos; 02 Decisão, o time escolhe, em destaque; 03 Execução, onde a IA ajuda; 04 Avaliação, funcionou?; 05 Aprendizado, o que fica, que volta para o contexto. No centro, o time decide o que vale construir. Junto à Execução, uma linha tracejada leva à IA como apoio: explora opções, gera e acelera. A decisão continua com o time.",
    loop: `@keyframes ping{0%{opacity:0;transform:scale(1)}30%{opacity:.8}100%{opacity:0;transform:scale(2.1)}}
#R .ping{transform-box:fill-box;transform-origin:center;animation:ping 1.8s ease-out 3 both;animation-delay:calc(var(--t0) + .2s)}`,
  });
}

layers();
network();
diagnostic();
loop();
