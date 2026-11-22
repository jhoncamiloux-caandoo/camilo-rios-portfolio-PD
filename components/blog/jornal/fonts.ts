import localFont from "next/font/local";

/* Sistema tipográfico de jornal (o mesmo da referência, recolorido para a Clint):
   Alfa Slab One nos títulos e faixas, Newsreader no texto e nos bilhetes,
   Barlow Condensed nas rubricas, botões e carimbos. Courier nos bilhetes datilografados. */
export const alfa = localFont({
  src: [{ path: "./fonts/alfa-slab-one-400.woff2", weight: "400" }],
  variable: "--j-slab",
  display: "swap",
});
export const newsreader = localFont({
  src: [
    { path: "./fonts/newsreader-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/newsreader-700.woff2", weight: "700", style: "normal" },
    { path: "./fonts/newsreader-700i.woff2", weight: "700", style: "italic" },
  ],
  variable: "--j-serif",
  display: "swap",
});
export const barlow = localFont({
  src: [{ path: "./fonts/barlow-condensed-700.woff2", weight: "700" }],
  variable: "--j-cond",
  display: "swap",
});
export const jornalFonts = [alfa, newsreader, barlow].map((f) => f.variable).join(" ");
