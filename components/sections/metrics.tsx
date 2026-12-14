"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useLocale } from "@/lib/i18n/locale-context";

type Metric = {
  value: number;
  prefix?: string;
  suffix: string;
  label: string;
  context?: string;
  href?: string;
};

const metricsBase: Omit<Metric, "label">[] = [
  // Cada número leva ao case que explica de onde ele veio
  { value: 10, prefix: "+", suffix: " anos" },
  { value: 30, prefix: "−", suffix: "%", href: "/cases/binamik" },
  { value: 37, suffix: "%", href: "/cases/acquire" },
  { value: 79, suffix: "%", href: "/cases/acquire" },
];

function Counter({ metric }: { metric: Metric }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  // O HTML do servidor já traz o valor final (buscadores e IA leem o número certo); no navegador volta a 0 e conta.
  const [display, setDisplay] = useState(metric.value);
  useEffect(() => {
    if (!inView) setDisplay(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const duration = 1400;
    let start: number | null = null;

    const tick = (ts: number) => {
      if (start === null) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      // easeOutExpo
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setDisplay(Math.round(eased * metric.value));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, metric.value]);

  return (
    <span ref={ref} className="tabular-nums">
      {metric.prefix}
      {display}
      {metric.suffix}
    </span>
  );
}

export function Metrics() {
  const { t } = useLocale();
  const metrics: Metric[] = metricsBase.map((base, i) => ({
    ...base,
    suffix: t.home.metrics.items[i].suffix ?? base.suffix,
    label: t.home.metrics.items[i].label,
    context: t.home.metrics.items[i].context,
  }));

  return (
    <section data-nav-theme="dark" className="border-y border-white/10 bg-[#0A0A0A] py-24 text-white">
      <div className="container">
        <div className="mb-16 flex flex-col gap-3">
          <span className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-white/60">
            {t.home.metrics.eyebrow}
          </span>
          <h2 className="max-w-2xl font-display text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
            {t.home.metrics.title}
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
          {metrics.map((metric, i) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col gap-3 border-l border-white/10 pl-5"
            >
              <p className="font-display text-5xl font-bold tracking-tight text-white md:text-6xl">
                <Counter metric={metric} />
              </p>
              <p className="text-sm leading-relaxed text-white/60">{metric.label}</p>
              {metric.context &&
                (metric.href ? (
                  <Link
                    href={metric.href}
                    aria-label={`${t.home.metrics.caseLink}: ${metric.context}`}
                    className="group w-fit rounded text-xs font-medium leading-relaxed text-primary-light underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-light focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0A]"
                  >
                    {metric.context}
                    <ArrowUpRight className="ml-1 inline-block h-3.5 w-3.5 align-[-3px] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </Link>
                ) : (
                  <p className="text-xs font-medium leading-relaxed text-white/50">{metric.context}</p>
                ))}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
