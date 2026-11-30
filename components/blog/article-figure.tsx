"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useSpring, useMotionValueEvent } from "framer-motion";
import * as Dialog from "@radix-ui/react-dialog";
import { L, useT } from "@/components/blog/i18n";

/* Figura editorial em SVG (public/images/articles/<artigo>/, gerada por scripts/article-visuals).
   - O servidor entrega a versão estática (<nome>-static.svg): legível sem JS e sem movimento.
   - No cliente, com movimento liberado e a figura ainda fora da tela, o SVG animado entra inline
     e a rolagem controla a variável --p (0 → 1): o diagrama se monta conforme a leitura,
     com mola para não tremer. Cada peça se monta quando entra pela parte de baixo da tela
     (o progresso acompanha a posição vertical do elemento). Ao completar, os loops discretos rodam uma vez e param.
   - "Rever" toca a montagem por tempo; "Ampliar" abre em tamanho real (útil no celular). */
export type FigureBlock = { src: string; alt: string; caption?: string; width: number; height: number };

const staticOf = (src: string) => src.replace(/\.svg$/, "-static.svg");
const svgCache = new Map<string, Promise<string>>();
const load = (src: string) => {
  if (!svgCache.has(src)) svgCache.set(src, fetch(src).then((r) => (r.ok ? r.text() : Promise.reject(r.status))));
  return svgCache.get(src)!;
};

export function ArticleFigure({ src, alt, caption, width, height }: FigureBlock) {
  const ref = useRef<HTMLElement>(null);
  const host = useRef<HTMLDivElement>(null);
  const [markup, setMarkup] = useState<string | null>(null);
  const [mode, setMode] = useState<"scrub" | "play">("scrub");
  const [run, setRun] = useState(0);
  const t = useT();
  const altText = t(alt);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.9"] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.5, restDelta: 0.0005 });

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight * 0.9 && r.bottom > 0) return; // já à vista: fica a estática, sem piscar
    let alive = true;
    load(src).then((txt) => alive && setMarkup(txt)).catch(() => {});
    return () => {
      alive = false;
    };
  }, [src]);

  const svgEl = () => host.current?.querySelector("svg") as SVGSVGElement | null;

  const apply = (v: number) => {
    const s = svgEl();
    if (!s || !s.hasAttribute("data-scrub")) return;
    s.style.setProperty("--p", v.toFixed(4));
    if (v > 0.985) s.classList.add("done");
  };
  useMotionValueEvent(p, "change", apply);

  // ao montar o SVG inline, já posiciona no progresso atual
  useEffect(() => {
    if (markup && mode === "scrub") apply(p.get());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [markup, mode]);

  const html = markup
    ? markup
        .replace(/<\?xml[^>]*>/, "")
        .replace("<svg ", mode === "scrub" ? `<svg data-scrub="" style="--p:0" ` : "<svg ")
        .replace(/ width="\d+" height="\d+"/, "")
    : null;

  const btn =
    "inline-flex h-11 items-center gap-1.5 rounded-full border border-[#17112E]/10 bg-white/85 px-4 text-[13px] font-medium text-[#17112E] shadow-[0_6px_20px_-8px_rgba(23,17,46,0.35)] backdrop-blur transition duration-200 hover:-translate-y-px hover:bg-white active:translate-y-0 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#622FFD]";

  const controls = () => (
    <>
          {html && (
            <button
              type="button"
              onClick={() => {
                setMode("play");
                setRun((n) => n + 1);
              }}
              className={btn}
            >
              <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7" /><path d="M3 4v5h5" /></svg>
              <L pt="Rever" en="Replay" es="Repetir" />
            </button>
          )}
          <Dialog.Root>
            <Dialog.Trigger asChild>
              <button type="button" className={btn}>
                <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" /></svg>
                <L pt="Ampliar" en="Enlarge" es="Ampliar" />
              </button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-[90] bg-[#0f0a24]/75 backdrop-blur-sm data-[state=open]:animate-in data-[state=open]:fade-in-0" />
              <Dialog.Content className="fixed inset-0 z-[91] flex flex-col focus:outline-none data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-[0.97]">
                <div className="flex items-center justify-between gap-4 px-4 py-3 text-white">
                  <Dialog.Title className="line-clamp-1 text-sm font-medium">{altText}</Dialog.Title>
                  <Dialog.Close className="inline-flex h-11 shrink-0 items-center rounded-full bg-white/15 px-4 text-sm font-medium transition hover:bg-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
                    <L pt="Fechar" en="Close" es="Cerrar" />
                  </Dialog.Close>
                </div>
                <Dialog.Description className="sr-only">{caption ? t(caption) : altText}</Dialog.Description>
                <div className="flex-1 overflow-auto overscroll-contain px-4 pb-6">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt="" width={width} height={height} className="mx-auto block h-auto max-w-none rounded-[28px]" style={{ width: `max(${width}px, min(100%, ${Math.round(width * 1.35)}px))` }} />
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
            </>
  );

  return (
    <figure ref={ref} className="group/fig relative -mx-8 my-14 sm:mx-0">
      <div className="relative overflow-hidden ring-1 ring-ink/[0.06] sm:rounded-[28px] sm:shadow-[0_48px_100px_-56px_rgba(98,47,253,0.6)]" style={{ aspectRatio: `${width} / ${height}` }}>
        {html ? (
          <div key={`${mode}-${run}`} ref={host} className="h-full w-full [&>svg]:block [&>svg]:h-auto [&>svg]:w-full" dangerouslySetInnerHTML={{ __html: html }} />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={staticOf(src)} alt={altText} width={width} height={height} loading="lazy" decoding="async" className="block h-auto w-full" />
        )}
        <div className="absolute right-3 top-3 hidden gap-2 opacity-0 transition-opacity duration-200 group-hover/fig:opacity-100 group-focus-within/fig:opacity-100 sm:flex">
          {controls()}
        </div>
      </div>
      <div className="mt-3 flex justify-end gap-2 px-8 sm:hidden">
        {controls()}
      </div>
      {caption && <figcaption className="mt-3 px-8 text-[15px] leading-relaxed text-ink/65 sm:px-1">{t(caption)}</figcaption>}
    </figure>
  );
}
