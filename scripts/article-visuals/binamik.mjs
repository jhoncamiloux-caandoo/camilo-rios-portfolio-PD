/* Visual do case Binamik: o roteiro que se reorganiza sozinho (exemplo ilustrativo).
   node scripts/article-visuals/binamik.mjs → public/cases/binamik/xpert-roteiro.svg (+ -static.svg) */
import { fileURLToPath } from "node:url";
import { build, backdrop, C, S, esc, headline, illustrativeTag } from "./lib.mjs";

const OUT = fileURLToPath(new URL("../../public/cases/binamik/", import.meta.url));
const AMBER = "#F5B83D";
const AMBER_SOFT = "#FFF1CF";

function itinerary() {
  const name = "xpert-roteiro", W = 720, H = 760;
  const bg = backdrop(name, W, H, [{ x: 640, y: 90, r: 280, o: 0.35 }]);
  const hx = (h) => 150 + (h - 8) * 54; // 8h → 150, 18h → 690
  const L1 = 236, L2 = 404, LH = 64; // topo das faixas dos dias

  let body = bg.body;
  body += headline(40, 78, "Cada passeio adicionado", "reorganiza o", "roteiro inteiro", 30, 0);

  // eixo de horas e faixas dos dias
  let axis = "";
  for (let h = 8; h <= 18; h += 2) axis += `<text x="${hx(h)}" y="206" font-size="15" text-anchor="middle" fill="${C.muted}">${h}h</text>`;
  body += `<g ${S("fade", 0.04, 0.08)}>${axis}</g>`;
  const lane = (y, label) => {
    let grid = "";
    for (let h = 9; h < 18; h++) grid += `<path d="M${hx(h)} ${y + 8}V${y + LH - 8}" stroke="${C.hair2}" stroke-width="1"/>`;
    return `<g ${S("fade", 0.06, 0.08)}><text x="40" y="${y + 40}" font-size="22" font-weight="600" fill="${C.ink}">${label}</text>
<rect x="${hx(8)}" y="${y}" width="${hx(18) - hx(8)}" height="${LH}" rx="14" fill="${C.bg2}"/>${grid}</g>`;
  };
  body += lane(L1, "Dia 1") + lane(L2, "Dia 2");

  // bloco de atividade
  const block = (x, y, w, title, dur, fill = "#fff", stroke = C.purple) =>
    `<rect x="${x}" y="${y + 6}" width="${w}" height="${LH - 12}" rx="12" fill="${fill}" stroke="${stroke}" stroke-width="2"/>
<text x="${x + 12}" y="${y + 30}" font-size="17" font-weight="600" fill="${C.ink}">${esc(title)}</text>
<text x="${x + 12}" y="${y + 48}" font-size="14" fill="${C.muted}">${esc(dur)}</text>`;
  const check = (x, y) => `<circle cx="${x}" cy="${y}" r="10" fill="${C.lime}" stroke="${C.ink}" stroke-width="2"/><path d="M${x - 4.5} ${y}l3 3 6-6.5" fill="none" stroke="${C.ink}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`;

  // Fase 1: as atividades caem no Dia 1 na ordem em que foram adicionadas
  const A = { x: hx(8), w: 3 * 54 };
  const B = { x: hx(12), w: 1.5 * 54, dx: hx(11) - hx(12) }; // entrou às 11h (sem deslocamento) e vai para 12h
  const Cc = { x: hx(8), w: 4 * 54, dx: hx(12) - hx(8), dy: L1 - L2 }; // entrou no Dia 1 às 12h e vai para o Dia 2
  body += `<g ${S("sink", 0.12, 0.07)}>${block(A.x, L1, A.w, "Flutuação", "3h")}</g>`;
  body += `<g ${S("sink", 0.19, 0.07)}><g ${S("move", 0.54, 0.14, { dx: B.dx })}>${block(B.x, L1, B.w, "Gruta", "1h30")}</g></g>`;
  body += `<g ${S("sink", 0.26, 0.07)}><g ${S("move", 0.58, 0.18, { dx: Cc.dx, dy: Cc.dy })}>${block(Cc.x, L2, Cc.w, "Cachoeira", "4h")}</g></g>`;

  // O conflito aparece e some antes da reorganização
  const conflict = `<rect x="${hx(11)}" y="${L1 + 6}" width="${hx(16) - hx(11)}" height="${LH - 12}" rx="12" fill="none" stroke="${AMBER}" stroke-width="3"/>
<rect x="${hx(12)}" y="${L1 + 2}" width="${0.5 * 54}" height="${LH - 4}" rx="4" fill="${AMBER}" opacity=".55"/>
<g transform="translate(${hx(11)},${L1 + LH + 26})"><rect width="318" height="38" rx="19" fill="${AMBER_SOFT}" stroke="${AMBER}" stroke-width="2"/>
<path d="M22 11l9 16H13z" fill="${AMBER}" stroke="${C.ink}" stroke-width="1.6" stroke-linejoin="round"/><path d="M22 17v4.5M22 24.2v.4" stroke="${C.ink}" stroke-width="2" stroke-linecap="round"/>
<text x="42" y="25" font-size="16" font-weight="600" fill="${C.ink}">conflito: sem tempo de deslocamento</text></g>`;
  body += `<g ${S("fade", 0.32, 0.05)}><g ${S("dim", 0.46, 0.05)}>${conflict}</g></g>`;

  // Fase 2: o Xpert insere o deslocamento, empurra a Gruta e manda a Cachoeira para o Dia 2
  body += `<g ${S("pop", 0.52, 0.06)}><rect x="${hx(11) + 3}" y="${L1 + 14}" width="${54 - 6}" height="${LH - 28}" rx="9" fill="none" stroke="${C.purple}" stroke-width="1.8" stroke-dasharray="5 4"/>
<text x="${hx(11) + 27}" y="${L1 + 37}" font-size="13" font-weight="600" text-anchor="middle" fill="${C.purple}">1h</text></g>`;
  body += `<g ${S("pop", 0.77, 0.05)}>${check(A.x + A.w - 4, L1 + 8)}</g><g ${S("pop", 0.8, 0.05)}>${check(B.x + B.w - 4, L1 + 8)}</g><g ${S("pop", 0.83, 0.05)}>${check(Cc.x + Cc.w - 4, L2 + 8)}</g>`;

  // status final
  body += `<g ${S("rise", 0.84, 0.08)}><g transform="translate(${hx(8)},556)"><rect width="300" height="46" rx="23" fill="${C.lime}" stroke="${C.ink}" stroke-width="1.6"/>
${check(26, 23).replace(`fill="${C.lime}"`, 'fill="#fff"')}<text x="48" y="29" font-size="18" font-weight="700" fill="${C.ink}">Roteiro sem conflito</text></g>
<text x="${hx(8) + 318}" y="577" font-size="16" fill="${C.muted}">deslocamento e duração</text><text x="${hx(8) + 318}" y="597" font-size="16" fill="${C.muted}">calculados a cada passeio</text></g>`;

  // legenda
  body += `<g ${S("fade", 0.9, 0.08)} font-size="16" fill="${C.muted}"><g transform="translate(40,672)">
<rect x="0" y="-10" width="26" height="20" rx="6" fill="#fff" stroke="${C.purple}" stroke-width="2"/><text x="36" y="5">passeio</text>
<rect x="128" y="-10" width="26" height="20" rx="6" fill="none" stroke="${C.purple}" stroke-width="1.8" stroke-dasharray="5 4"/><text x="164" y="5">deslocamento</text>
<rect x="300" y="-10" width="26" height="20" rx="6" fill="${AMBER_SOFT}" stroke="${AMBER}" stroke-width="2"/><text x="336" y="5">conflito</text></g></g>`;
  body += `<g ${S("fade", 0.9, 0.08)}>${illustrativeTag(680, 722, "Exemplo ilustrativo")}</g>`;

  build({
    file: OUT + name + ".svg", name, w: W, h: H, defs: bg.defs, body, build: 3.4,
    title: "O roteiro que se reorganiza sozinho: exemplo ilustrativo do Binamik Xpert",
    desc: "Exemplo ilustrativo em dois dias. Três passeios são adicionados ao Dia 1: Flutuação (3h, das 8h às 11h), Gruta (1h30) e Cachoeira (4h). A Gruta entra às 11h sem tempo de deslocamento e a Cachoeira se sobrepõe a ela, o que gera um conflito de horário destacado em amarelo. O Xpert então insere 1h de deslocamento, move a Gruta para as 12h e leva a Cachoeira para o Dia 2, das 8h às 12h. O resultado é um roteiro sem conflito, com deslocamento e duração calculados a cada passeio.",
  });
}

itinerary();
