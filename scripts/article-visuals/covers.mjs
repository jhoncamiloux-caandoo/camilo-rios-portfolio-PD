/* Capas dos artigos (sem texto): SVG em public/images/articles/<dir>/cover.svg
   e WebP 1600x800 + 800x400 em public/blog/<slug>.webp (formato que o blog já usa).
   node scripts/article-visuals/covers.mjs [slug...] */
import { writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";
import { C } from "./lib.mjs";

const ROOT = fileURLToPath(new URL("../../", import.meta.url));
const W = 1600, H = 800;

const frame = (id, defs, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
<defs><linearGradient id="${id}-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F8F6FE"/><stop offset="1" stop-color="#ECE6FD"/></linearGradient>
<radialGradient id="${id}-glow"><stop offset="0" stop-color="${C.lav}" stop-opacity=".7"/><stop offset="1" stop-color="${C.lav}" stop-opacity="0"/></radialGradient>${defs}</defs>
<rect width="${W}" height="${H}" fill="url(#${id}-bg)"/>${body}</svg>`;

/* fan: linhas finas que convergem num ponto */
const fan = (x0, ys, x1, y1, stroke, sw = 1.6) =>
  ys.map((y) => `<path d="M${x0} ${y}C${(x0 + x1) / 2} ${y} ${x1 - 140} ${y1} ${x1} ${y1}" fill="none" stroke="${stroke}" stroke-width="${sw}"/>`).join("");

export const COVERS = {
  "processo-de-design-nao-e-receita": {
    dir: "design-process",
    svg: () => {
      const id = "cv1", B = 800, arch = (x1, x2, top) => { const r = (x2 - x1) / 2; return `M${x1} ${B}V${top + r}A${r} ${r} 0 0 1 ${x2} ${top + r}V${B}Z`; };
      const ys = Array.from({ length: 13 }, (_, i) => 150 + i * 42);
      return frame(id, `<linearGradient id="${id}-a1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E3DAFF"/><stop offset="1" stop-color="#F6F3FF"/></linearGradient>
<linearGradient id="${id}-a2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C3B0FF"/><stop offset="1" stop-color="#E6DEFF"/></linearGradient>
<linearGradient id="${id}-a3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8462FF"/><stop offset="1" stop-color="#4A1FD8"/></linearGradient>`,
        `<circle cx="1180" cy="300" r="520" fill="url(#${id}-glow)"/>
<path d="${arch(840, 1520, 120)}" fill="url(#${id}-a1)" stroke="${C.hair}" stroke-width="2"/>
<path d="${arch(940, 1420, 300)}" fill="url(#${id}-a2)" stroke="${C.lav}" stroke-width="2"/>
<g opacity=".85">${fan(120, ys, 1180, 560, C.purple, 1.4)}</g>
<path d="${arch(1040, 1320, 470)}" fill="url(#${id}-a3)"/>
<circle cx="1180" cy="560" r="16" fill="${C.lime}" stroke="${C.ink}" stroke-width="3"/>
<path d="M0 799H1600" stroke="${C.hair}" stroke-width="2"/>`);
    },
  },
  "product-designer-precisa-entender-codigo": {
    dir: "designer-code",
    svg: () => {
      const id = "cv2";
      const wf = (x, y, w, h) => `<g transform="translate(${x},${y})"><rect width="${w}" height="${h}" rx="22" fill="#fff" stroke="${C.hair}" stroke-width="2"/><rect x="24" y="24" width="${w - 48}" height="18" rx="9" fill="${C.bg2}"/><rect x="24" y="64" width="${w * 0.5}" height="16" rx="8" fill="${C.ink}" opacity=".85"/><rect x="24" y="96" width="${w - 70}" height="12" rx="6" fill="${C.hair2}"/><rect x="24" y="120" width="${w * 0.55}" height="12" rx="6" fill="${C.hair2}"/><rect x="24" y="${h - 62}" width="150" height="40" rx="20" fill="${C.purple}"/></g>`;
      let lines = "";
      for (let i = 0; i < 14; i++) { const y0 = 300 + i * 14, y1 = 130 + i * 42; lines += `<path d="M560 ${y0}C760 ${y0} 760 ${y1} 960 ${y1}" fill="none" stroke="${C.purple}" stroke-width="1.4" opacity=".8"/>`; }
      const st = (x, y, g) => `<g transform="translate(${x},${y})"><rect width="230" height="150" rx="22" fill="${C.bg}" stroke="${C.hair2}" stroke-width="2"/>${g}</g>`;
      return frame(id, "", `<circle cx="1220" cy="380" r="560" fill="url(#${id}-glow)"/>${lines}${wf(180, 270, 380, 260)}
<rect x="960" y="100" width="560" height="600" rx="36" fill="#fff" stroke="${C.lav}" stroke-width="2"/>
${st(1000, 140, `<rect x="28" y="50" width="120" height="14" rx="7" fill="${C.hair2}"/><rect x="28" y="76" width="84" height="14" rx="7" fill="${C.hair2}"/><path d="M190 44a18 18 0 1 1-18 18" fill="none" stroke="${C.purple}" stroke-width="5" stroke-linecap="round"/>`)}
${st(1250, 140, `<circle cx="48" cy="62" r="20" fill="none" stroke="${C.ink}" stroke-width="4"/><path d="M48 50v14m0 8v1" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round"/>`)}
${st(1000, 320, `<rect x="28" y="40" width="70" height="54" rx="10" fill="none" stroke="${C.purple}" stroke-width="3" stroke-dasharray="6 6"/>`)}
${st(1250, 320, `<circle cx="48" cy="62" r="20" fill="${C.lime}" stroke="${C.ink}" stroke-width="3"/><path d="M38 62l7 7 13-14" fill="none" stroke="${C.ink}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`)}
${st(1000, 500, `<rect x="28" y="44" width="174" height="16" rx="8" fill="${C.hair2}"/><rect x="28" y="74" width="110" height="16" rx="8" fill="${C.hair2}"/>`)}
${st(1250, 500, `<rect x="28" y="48" width="120" height="44" rx="22" fill="${C.ink}"/>`)}`);
    },
  },
  "design-system-preparado-para-ia": {
    dir: "design-system-ai",
    svg: () => {
      const id = "cv3";
      const slab = (y, fill, i) => `<rect x="${520 - i * 30}" y="${y}" width="${560 + i * 60}" height="92" rx="24" fill="${fill}" stroke="${C.hair}" stroke-width="2"/>`;
      const tk = [C.purple, C.lav, C.lime, C.ink, C.purple2, "#fff"].map((f, i) => `<rect x="${560 + i * 36}" y="668" width="26" height="26" rx="6" fill="${f}" stroke="${C.ink}" stroke-width="${f === "#fff" ? 2 : 0}"/>`).join("");
      return frame(id, `<linearGradient id="${id}-l4" x1="0" x2="1"><stop offset="0" stop-color="#7C5CFF"/><stop offset="1" stop-color="#4A1FD8"/></linearGradient>`, `<circle cx="800" cy="420" r="560" fill="url(#${id}-glow)"/>
${slab(632, "#F1ECFF", 3)}${slab(526, "#E1D8FF", 2)}${slab(420, "#C2AEFF", 1)}<rect x="520" y="314" width="560" height="92" rx="24" fill="url(#${id}-l4)"/>${tk}
<path d="M800 230V690" stroke="${C.ink}" stroke-width="2.4"/>
${[360, 466, 572, 678].map((y) => `<circle cx="800" cy="${y}" r="11" fill="${C.lime}" stroke="${C.ink}" stroke-width="3"/>`).join("")}
<path d="M560 150C560 210 800 190 800 230" fill="none" stroke="${C.ink}" stroke-width="2.4"/><path d="M1040 150C1040 210 800 190 800 230" fill="none" stroke="${C.purple}" stroke-width="2.4" stroke-dasharray="9 9"/>
<rect x="440" y="60" width="240" height="96" rx="24" fill="#fff" stroke="${C.hair}" stroke-width="2"/><g transform="translate(470,88)" fill="none" stroke="${C.ink}" stroke-width="3.2"><circle cx="14" cy="12" r="10"/><circle cx="46" cy="12" r="10"/><path d="M-2 48c0-12 7-18 16-18s16 6 16 18M30 48c0-12 7-18 16-18s16 6 16 18"/></g>
<rect x="920" y="60" width="240" height="96" rx="24" fill="#fff" stroke="${C.purple}" stroke-width="2.4" stroke-dasharray="10 8"/><path d="M972 82l7 19 19 7-19 7-7 19-7-19-19-7 19-7z" fill="${C.purple}"/>`);
    },
  },
  "ia-resume-entrevistas-entender-usuarios": {
    dir: "ai-user-research",
    svg: () => {
      const id = "cv4";
      const pts = [[150, 150], [330, 110], [210, 300], [420, 260], [120, 460], [330, 430], [230, 600], [450, 580]];
      const card = (x, y, hl) => `<g transform="translate(${x},${y})"><rect width="170" height="76" rx="16" fill="#fff" stroke="${hl ? C.ink : C.hair}" stroke-width="${hl ? 3 : 2}"/><rect x="18" y="20" width="22" height="12" rx="6" fill="${C.purple}"/><rect x="50" y="20" width="96" height="12" rx="6" fill="${C.hair2}"/><rect x="18" y="44" width="128" height="12" rx="6" fill="${C.hair2}"/></g>`;
      const lines = pts.map(([x, y], i) => `<path d="M${x + 170} ${y + 38}C${x + 420} ${y + 38} 820 400 960 400" fill="none" stroke="${i === 3 || i === 5 ? C.ink : C.purple2}" stroke-width="${i === 3 || i === 5 ? 2.4 : 1.4}" opacity=".85"/>`).join("");
      return frame(id, "", `<circle cx="1180" cy="400" r="520" fill="url(#${id}-glow)"/>${lines}${pts.map(([x, y], i) => card(x, y, i === 3 || i === 5)).join("")}
<circle cx="960" cy="400" r="92" fill="#fff" fill-opacity=".7" stroke="${C.ink}" stroke-width="4"/><path d="M1026 466l54 54" stroke="${C.ink}" stroke-width="12" stroke-linecap="round"/>
<rect x="1120" y="250" width="380" height="300" rx="32" fill="${C.ink}"/><rect x="1160" y="296" width="90" height="12" rx="6" fill="${C.lime}"/><rect x="1160" y="340" width="290" height="20" rx="10" fill="#fff"/><rect x="1160" y="376" width="220" height="20" rx="10" fill="#fff"/>
<rect x="1160" y="470" width="70" height="36" rx="18" fill="${C.lime}"/><rect x="1240" y="470" width="70" height="36" rx="18" fill="${C.lime}"/>`);
    },
  },
  "time-adotou-ia-mudou-forma-de-construir-produto": {
    dir: "ai-product-workflow",
    svg: () => {
      const id = "cv5", cx = 800, r = 210, xL = 640, xR = 960;
      const track = `M${xL} ${400 - r}H${xR}A${r} ${r} 0 0 1 ${xR} ${400 + r}H${xL}A${r} ${r} 0 0 1 ${xL} ${400 - r}`;
      const dia = (x, y) => `<rect x="${x - 18}" y="${y - 18}" width="36" height="36" rx="5" transform="rotate(45 ${x} ${y})" fill="${C.lime}" stroke="${C.ink}" stroke-width="3.5"/>`;
      const dot = (x, y) => `<circle cx="${x}" cy="${y}" r="15" fill="#fff" stroke="${C.purple}" stroke-width="4.5"/>`;
      return frame(id, "", `<circle cx="${cx}" cy="400" r="560" fill="url(#${id}-glow)"/>
<path d="M${xR} ${400 - r}A${r} ${r} 0 0 1 ${xR} ${400 + r}H${xL + 40}" fill="none" stroke="${C.purple2}" stroke-opacity=".22" stroke-width="64" stroke-linecap="round"/>
<path d="${track}" fill="none" stroke="${C.purple}" stroke-width="4"/>
${dot(xL, 190)}${dot(xR, 190)}${dot(xR + r, 400)}${dot(xR, 610)}${dot(xL, 610)}${dot(xL - r, 400)}
${dia(cx, 190)}${dia(cx + 290, 548)}${dia(xL - 148, 252)}`);
    },
  },
};

/* Rasteriza com o Chrome do sistema via Playwright (instalado em ~/.local/motion-tools). */
async function raster(svgPath, outBase) {
  const { chromium } = await import(process.env.HOME + "/.local/motion-tools/node_modules/playwright/index.mjs");
  const browser = await chromium.launch({ channel: "chrome" });
  const page = await browser.newPage({ viewport: { width: W, height: H } });
  const { readFileSync } = await import("node:fs");
  const data = "data:image/svg+xml;base64," + Buffer.from(readFileSync(svgPath)).toString("base64");
  await page.setContent(`<html><body style="margin:0;overflow:hidden;background:#fff"><img src="${data}" width="${W}" height="${H}" style="display:block"></body></html>`);
  await page.waitForTimeout(150);
  const png = outBase + ".png";
  await page.screenshot({ path: png, clip: { x: 0, y: 0, width: W, height: H } });
  await browser.close();
  const ff = process.env.HOME + "/.local/motion-tools/bin/ffmpeg";
  execFileSync(ff, ["-y", "-loglevel", "error", "-i", png, "-c:v", "libwebp", "-quality", "86", outBase + ".webp"]);
  execFileSync(ff, ["-y", "-loglevel", "error", "-i", png, "-vf", "scale=800:-1:flags=lanczos", "-c:v", "libwebp", "-quality", "84", outBase + "-800.webp"]);
  execFileSync("rm", [png]);
}

const only = process.argv.slice(2);
for (const [slug, c] of Object.entries(COVERS)) {
  if (only.length && !only.includes(slug)) continue;
  const dir = ROOT + "public/images/articles/" + c.dir + "/";
  mkdirSync(dir, { recursive: true });
  writeFileSync(dir + "cover.svg", c.svg());
  await raster(dir + "cover.svg", ROOT + "public/blog/" + slug);
  console.log("cover ok", slug);
}
