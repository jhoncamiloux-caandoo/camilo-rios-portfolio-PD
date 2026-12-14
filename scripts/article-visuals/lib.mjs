/* Gerador dos SVGs editoriais do blog.
   Linguagem: fundo lavanda quase branco, formas suaves com gradiente, linhas finas,
   tipografia que mistura peso leve e negrito, pílulas escuras, limão só como sinal.

   Motion por progresso: todo o SVG lê uma variável --p (0 → 1).
   - Na página do artigo, o componente <ArticleFigure> injeta o SVG inline, marca
     data-scrub e liga --p ao scroll (o diagrama se monta conforme a leitura).
   - Aberto como arquivo/<img>, --p anima sozinho de 0 a 1 (@property).
   - Cada elemento animado tem class="s <efeito>" e style="--s:<início>;--l:<duração>":
     ele percorre seu trecho quando --p passa de --s a --s+--l.
   - Loops discretos (pulso, aprendizado circulando) só começam quando a montagem
     termina (.done no scroll, ou depois do tempo de montagem) e param sozinhos.
   - prefers-reduced-motion: tudo no estado final, sem loops.
   Saídas: <nome>.svg e <nome>-static.svg (estado final, sem CSS de movimento). */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

export const C = {
  bg: "#F7F5FD",
  bg2: "#EFEBFC",
  card: "#FFFFFF",
  hair: "#CFC4F5",
  hair2: "#E4DDFA",
  purple: "#5B2EE8",
  purple2: "#7C5CFF",
  lav: "#B9A6FF",
  lav2: "#DCD2FF",
  ink: "#17112E",
  text: "#2E2850",
  muted: "#5F5980",
  lime: "#D4F75A",
  limeInk: "#17112E",
};

const FONT = `"DM Sans", ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`;
export const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
/* Largura aproximada de um texto em fontes de sistema (com folga). */
export const tw = (s, size, k = 0.54) => s.length * size * k;

/* atributos de um elemento animado: efeito, início e duração no progresso */
export const S = (fx, s, l = 0.16, vars = {}) =>
  `class="s ${fx}" style="--s:${s.toFixed(3)};--l:${l.toFixed(3)}${Object.entries(vars).map(([k, v]) => `;--${k}:${v}`).join("")}"`;

/* pílula: dark (tinta), light (lavanda), lime, line (contorno tracejado) */
export function pill(x, y, label, { kind = "dark", size = 19, num, anchor = "start", h = 40 } = {}) {
  const pad = 18, numW = num ? tw(num, size - 2, 0.62) + 12 : 0;
  const w = Math.round(tw(label, size, 0.56) + pad * 2 + numW);
  const x0 = anchor === "middle" ? x - w / 2 : anchor === "end" ? x - w : x;
  const fill = { dark: C.ink, light: C.bg2, lime: C.lime, line: C.card }[kind];
  const col = kind === "dark" ? "#fff" : C.ink;
  const stroke = kind === "line" ? ` stroke="${C.purple}" stroke-width="1.6" stroke-dasharray="5 4"` : kind === "lime" ? ` stroke="${C.ink}" stroke-width="1.5"` : "";
  return {
    w,
    svg: `<g transform="translate(${x0.toFixed(1)},${y - h / 2})"><rect width="${w}" height="${h}" rx="${h / 2}" fill="${fill}"${stroke}/>${num ? `<text x="${pad}" y="${h / 2 + size * 0.36}" font-size="${size - 2}" font-weight="500" fill="${col}" opacity=".6">${num}</text>` : ""}<text x="${pad + numW}" y="${h / 2 + size * 0.36}" font-size="${size}" font-weight="600" fill="${col}">${esc(label)}</text></g>`,
  };
}

/* texto com dois pesos: [["leve ", 300], ["negrito", 700]] numa linha */
export function mixed(x, y, parts, size, anchor = "start", fill = C.ink) {
  return `<text x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}" fill="${fill}" letter-spacing="-.01em">${parts.map(([t, wgt]) => `<tspan font-weight="${wgt}"${wgt < 400 ? ` fill="${C.muted}"` : ""}>${esc(t)}</tspan>`).join("")}</text>`;
}

export function build({ file, name, w, h, title, desc, defs = "", css = "", loop = "", body, build = 2.8 }) {
  const R = `#v-${name}`;
  const base = `
${R}{--p:1;--t0:${(build + 0.2).toFixed(1)}s}
${R} text{font-family:${FONT}}
${R} .s{--k:clamp(0,calc((var(--p) - var(--s,0)) / var(--l,.16)),1);--i:calc(1 - var(--k));--e:calc(1 - var(--i) * var(--i) * var(--i));--d:calc(var(--k) * var(--k) * (3 - 2 * var(--k)))}
${R} .fade{opacity:var(--d)}
${R} .rise{opacity:var(--k);transform:translateY(calc((1 - var(--e)) * 24px))}
${R} .sink{opacity:var(--k);transform:translateY(calc((var(--e) - 1) * 28px))}
${R} .slide{opacity:var(--k);transform:translateX(calc((1 - var(--e)) * -28px))}
${R} .slideR{opacity:var(--k);transform:translateX(calc((1 - var(--e)) * 28px))}
${R} .pop{opacity:var(--k);transform:scale(calc(.6 + .4 * var(--e)));transform-box:fill-box;transform-origin:center}
${R} .grow{opacity:calc(.2 + .8 * var(--d));transform:scaleY(calc(.22 + .78 * var(--e)));transform-box:fill-box;transform-origin:50% 100%}
${R} .bloom{opacity:var(--d);transform:scale(calc(.5 + .5 * var(--e)));transform-box:fill-box;transform-origin:center}
${R} .draw{stroke-dasharray:1;stroke-dashoffset:calc(1 - var(--d))}
${R} .drawL{stroke-dasharray:1;stroke-dashoffset:calc(1 - var(--k))}
${R} .wipeR{clip-path:inset(-20% calc((1 - var(--e)) * 100%) -20% -2%)}
${R} .wipeL{clip-path:inset(-20% -2% -20% calc((1 - var(--e)) * 100%))}
${R} .wipeUp{clip-path:inset(calc((1 - var(--e)) * 100%) -4% -4% -4%)}
${R} .wipeDown{clip-path:inset(-4% -4% calc((1 - var(--e)) * 100%) -4%)}
${R} .iris{clip-path:circle(calc(var(--e) * 72%) at 50% 50%)}
${R} .mark{transform:scaleX(var(--e));transform-box:fill-box;transform-origin:0 50%}
${R} .from{opacity:clamp(0,calc(var(--k) * 6),1);transform:translate(calc((1 - var(--e)) * var(--dx,0) * 1px),calc((1 - var(--e)) * var(--dy,0) * 1px))}
${R} .move{transform:translate(calc((1 - var(--e)) * var(--dx,0) * 1px),calc((1 - var(--e)) * var(--dy,0) * 1px))}
${R} .along{offset-rotate:0deg;offset-distance:calc(var(--k) * 100%)}
${R} .lit{opacity:var(--d)}
${R} .dim{opacity:calc(1 - var(--d))}
${R} .loop{opacity:0}
${css.replaceAll("#R", R)}`;
  // keyframes ficam globais quando o SVG entra inline: prefixa os nomes com o do arquivo
  for (const kf of new Set([...loop.matchAll(/@keyframes ([\w-]+)/g)].map((m) => m[1])))
    loop = loop
      .replace(new RegExp(`@keyframes ${kf}\\b`, "g"), `@keyframes ${name}-${kf}`)
      .replace(new RegExp(`(animation(?:-name)?:\\s*)${kf}\\b`, "g"), `$1${name}-${kf}`);
  const motion = `
@property --p{syntax:"\\3C number>";inherits:true;initial-value:1}
@media (prefers-reduced-motion:no-preference){
${R}:not([data-scrub]){animation:v-${name}-build ${build}s cubic-bezier(.3,0,.2,1) .15s both}
@keyframes v-${name}-build{from{--p:0}to{--p:1}}
${R}.done{--t0:0s}
${R}[data-scrub]:not(.done) .loop{animation:none}
${loop.replaceAll("#R", R)}
}
@media (prefers-reduced-motion:reduce){${R} .mv{display:none}}`;

  const doc = (animated) => `<svg xmlns="http://www.w3.org/2000/svg" id="v-${name}" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-labelledby="${name}-t ${name}-d">
<title id="${name}-t">${esc(title)}</title>
<desc id="${name}-d">${esc(desc)}</desc>
<style>${base}${animated ? motion : ""}</style>
<defs>${defs}</defs>
${animated ? body : body.replace(/<!--mv-->[\s\S]*?<!--\/mv-->/g, "")}
</svg>
`;
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, doc(true));
  writeFileSync(file.replace(/\.svg$/, "-static.svg"), doc(false));
  console.log("ok", file);
}

/* Fundo padrão: lavanda quase branco com uma luz difusa. */
export function backdrop(name, w, h, glows = []) {
  const defs = `<linearGradient id="${name}-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.bg}"/><stop offset="1" stop-color="#FFFFFF"/></linearGradient>
<pattern id="${name}-dots" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="11" cy="11" r="1.1" fill="${C.lav}"/></pattern>
<radialGradient id="${name}-dotfade" cx=".78" cy=".12" r=".75"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<mask id="${name}-dotmask"><rect width="${w}" height="${h}" fill="url(#${name}-dotfade)"/></mask>` +
    glows.map((g, i) => `<radialGradient id="${name}-glow${i}"><stop offset="0" stop-color="${g.c || C.lav}" stop-opacity="${g.o ?? 0.55}"/><stop offset="1" stop-color="${g.c || C.lav}" stop-opacity="0"/></radialGradient>`).join("");
  const body = `<rect width="${w}" height="${h}" rx="28" fill="url(#${name}-bg)"/><rect width="${w}" height="${h}" rx="28" fill="url(#${name}-dots)" mask="url(#${name}-dotmask)" opacity=".55"/>` +
    glows.map((g, i) => `<circle cx="${g.x}" cy="${g.y}" r="${g.r}" fill="url(#${name}-glow${i})"/>`).join("");
  return { defs, body };
}

/* Título do diagrama: linha 1 leve; a palavra-chave abre a linha 2, em negrito, sobre um bloco
   limão que corre por trás dela (primeiro lê, depois destaca). A chave começa no x da margem,
   então o bloco fica alinhado em qualquer fonte; só a sobra à direita depende da estimativa. */
export function headline(x, y, line1, lead2, key, size = 34, s0 = 0) {
  const first = `${line1} ${lead2.trim()}`, kw = tw(key, size, 0.56) + 18;
  return `<g ${S("wipeR", s0, 0.12)}>${mixed(x, y, [[first, 300]], size)}</g>
<rect x="${x - 9}" y="${(y + 44 - size * 0.84).toFixed(1)}" width="${kw.toFixed(1)}" height="${(size * 1.1).toFixed(1)}" rx="8" fill="${C.lime}" ${S("mark", s0 + 0.1, 0.1)}/>
<g ${S("wipeR", s0 + 0.04, 0.12)}>${mixed(x, y + 44, [[key, 700]], size)}</g>`;
}

/* Etiqueta para valores de demonstração */
export function illustrativeTag(xRight, y, text = "Dados ilustrativos") {
  const t = text.toUpperCase(), w = Math.round(t.length * 15 * 0.7 + 36);
  return `<g transform="translate(${xRight - w},${y - 16})"><rect width="${w}" height="32" rx="16" fill="#fff" stroke="${C.purple}" stroke-width="1.6" stroke-dasharray="5 4"/><text x="${w / 2}" y="21" font-size="15" font-weight="700" letter-spacing=".08em" text-anchor="middle" fill="${C.ink}">${esc(t)}</text></g>`;
}
