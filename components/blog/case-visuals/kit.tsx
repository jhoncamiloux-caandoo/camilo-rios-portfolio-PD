"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { useLocale } from "@/lib/i18n/locale-context";
import type { Locale } from "@/lib/i18n/types";

/* Peças comuns dos visuais de case dentro dos artigos. */

/* Moldura mais larga que a coluna de texto: 1120px no desktop, quase a tela toda no celular. */
export function Frame({ tone = "dark", caption, flush = false, children }: { tone?: "dark" | "light"; caption?: string; flush?: boolean; children: ReactNode }) {
  const skin = tone === "dark" ? "border-white/10 bg-[#0A0A0A] text-white" : "border-black/[0.07] bg-[#F6F4FF] text-[#0A0A0A]";
  return (
    <figure className="mx-[calc(50%-min(50vw-1rem,560px))] my-12 md:my-16">
      <div className={`relative overflow-hidden rounded-3xl border ${skin} ${flush ? "" : "p-5 sm:p-8 md:p-10"}`}>{children}</div>
      <Caption text={caption} />
    </figure>
  );
}

export function Caption({ text }: { text?: string }) {
  if (!text) return null;
  return <figcaption className="mx-auto mt-4 max-w-2xl px-2 text-center text-sm leading-relaxed text-ink-secondary">{text}</figcaption>;
}

/* Textos próprios do visual, nos três idiomas. */
export function useText<T>(dict: Record<Locale, T>): T {
  return dict[useLocale().locale];
}

/* Sequência que toca quando o visual aparece na tela. O clique da pessoa assume o controle. */
export function usePlay(count: number, ms = 2600, loop = true) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { amount: 0.35 });
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    if (reduce && !loop) setStep(count - 1);
    if (reduce || held || !seen) return;
    const id = window.setInterval(() => setStep((s) => (s + 1 < count ? s + 1 : loop ? 0 : s)), ms);
    return () => window.clearInterval(id);
  }, [reduce, held, seen, count, ms, loop]);

  return {
    ref,
    step,
    reduce: !!reduce,
    pick: (i: number) => {
      setHeld(true);
      setStep(i);
    },
    replay: () => {
      setHeld(false);
      setStep(0);
    },
  };
}

export const ring = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8b6bff]";
