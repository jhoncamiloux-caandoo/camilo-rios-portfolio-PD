"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useReducedAfterMount } from "@/components/blog/reading-progress";

/* Capa do artigo: a imagem entra levemente ampliada e assenta enquanto a pessoa começa a ler
   (só transform, sem layout shift). Com movimento reduzido, fica parada. */
export function ArticleCover({ src, alt }: { src: string; alt: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedAfterMount();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "end start"] });
  const scale = useTransform(scrollYProgress, (v) => (reduce ? 1 : 1.06 - 0.06 * v));
  const y = useTransform(scrollYProgress, (v) => (reduce ? "0%" : `${-2 + 6 * v}%`));
  return (
    <div ref={ref} className="mt-10 aspect-[2/1] w-full overflow-hidden rounded-3xl ring-1 ring-ink/[0.06]">
      <motion.img
        src={src}
        srcSet={`${src.replace(/\.webp$/, "-800.webp")} 800w, ${src} 1600w`}
        sizes="(min-width: 768px) 720px, 100vw"
        width={1600}
        height={800}
        fetchPriority="high"
        decoding="async"
        alt={alt}
        className="h-full w-full object-cover will-change-transform"
        style={{ scale, y }}
      />
    </div>
  );
}
