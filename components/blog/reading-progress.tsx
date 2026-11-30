"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";

/* Preferência de movimento lida só depois de montar: o primeiro render do cliente
   precisa ser igual ao do servidor (que não conhece a preferência). */
export function useReducedAfterMount() {
  const pref = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted && !!pref;
}

/* Barra de progresso de leitura colada no cabeçalho: mede só o <article> em que está.
   Com movimento reduzido, acompanha a rolagem sem mola. */
export function ReadingProgress() {
  const probe = useRef<HTMLSpanElement>(null);
  const [target, setTarget] = useState<HTMLElement | null>(null);
  const reduce = useReducedAfterMount();
  useEffect(() => setTarget(probe.current?.parentElement ?? null), []);
  const { scrollYProgress } = useScroll({ target: target ? { current: target } : undefined, offset: ["start 0.2", "end 0.8"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 180, damping: 32, restDelta: 0.001 });
  return (
    <>
      <span ref={probe} hidden />
      <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-14 z-30 h-[3px] md:top-16">
        <motion.div
          className="h-full origin-left bg-gradient-to-r from-[#B9A6FF] via-[#622FFD] to-[#D4F75A]"
          style={{ scaleX: reduce ? scrollYProgress : smooth }}
        />
      </div>
    </>
  );
}

/* Título de seção: sobe 8px e um traço curto se desenha embaixo, uma vez.
   O texto nunca fica invisível (sem fade): sem JS, continua legível. */
export function RevealH2({ children, className }: { children: React.ReactNode; className: string }) {
  const reduce = useReducedAfterMount();
  return (
    <motion.h2
      className={`${className} relative`}
      initial={{ y: 8 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={reduce ? { duration: 0 } : { duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
      <motion.span
        aria-hidden="true"
        className="mt-4 block h-[3px] w-14 origin-left rounded-full bg-gradient-to-r from-[#622FFD] to-[#D4F75A]"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "0px 0px -12% 0px" }}
        transition={reduce ? { duration: 0 } : { duration: 0.7, delay: 0.15, ease: [0.65, 0, 0.35, 1] }}
      />
    </motion.h2>
  );
}
