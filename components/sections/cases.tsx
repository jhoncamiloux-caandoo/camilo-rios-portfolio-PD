"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  MessageCircle,
  Percent,
  TrendingUp,
  Zap,
  Repeat,
  Bot,
  Gauge,
  Cpu,
  Boxes,
  Layers,
  Users,
  Languages,
  Route,
  Box,
  Check,
  Clock,
  ChevronDown,
  type LucideIcon,
} from "lucide-react";
import { FadeIn } from "@/components/motion/fade-in";
import { useLocale } from "@/lib/i18n/locale-context";

type Stat = { icon: LucideIcon; value: string; label: string };

type CaseBase = {
  href: string;
  // Só os 4 principais têm imagem; os outros aparecem em "Ver mais"
  image?: { src: string; w: number; h: number };
  delivery?: boolean;
  stats: { icon: LucideIcon; value: string }[];
};

type Case = CaseBase & {
  project: string;
  company: string;
  specialty: string;
  body: string;
  imageAlt?: string;
  role?: string;
  stats: Stat[];
};

// A ordem aqui acompanha a ordem de t.home.cases.items
const casesBase: CaseBase[] = [
  {
    href: "/cases/acquire",
    stats: [
      { icon: TrendingUp, value: "79%" },
      { icon: Percent, value: "37%" },
      { icon: MessageCircle, value: "10.7k" },
    ],
  },
  {
    href: "/cases/intelligence",
    stats: [
      { icon: Zap, value: "21x" },
      { icon: Repeat, value: "60%" },
      { icon: Bot, value: "10" },
    ],
  },
  {
    href: "/cases/scale",
    stats: [
      { icon: Gauge, value: "47%" },
      { icon: Cpu, value: "70-85%" },
      { icon: Boxes, value: "7" },
    ],
  },
  {
    href: "/cases/whatsapp-next",
    image: { src: "/cases/clint/whatsapp-next/lp-hero.webp", w: 1600, h: 1000 },
    stats: [
      { icon: Clock, value: "7s → 18s" },
      { icon: Users, value: "1.680" },
      { icon: Percent, value: "25%" },
    ],
  },
  {
    href: "/cases/servientrega",
    image: { src: "/cases/servientrega/hero.webp", w: 1600, h: 1000 },
    stats: [
      { icon: Route, value: "6" },
      { icon: Box, value: "3D" },
      { icon: Languages, value: "3" },
    ],
  },
  {
    href: "/cases/binamik",
    image: { src: "/cases/binamik/xpert-loja-roteiro.webp", w: 1600, h: 1242 },
    stats: [
      { icon: TrendingUp, value: "+22%" },
      { icon: Check, value: "−30%" },
      { icon: Gauge, value: "−46%" },
    ],
  },
  {
    href: "/cases/clint-site",
    image: { src: "/cases/clint-site/page-home.webp", w: 1200, h: 750 },
    delivery: true,
    stats: [
      { icon: Layers, value: "+100" },
      { icon: Check, value: "14" },
      { icon: Repeat, value: "4" },
    ],
  },
];

// A história da seção: 4 projetos principais, o resto fica a um clique
const FEATURED = ["/cases/binamik", "/cases/clint-site", "/cases/servientrega", "/cases/whatsapp-next"];
const MORE = ["/cases/intelligence", "/cases/acquire", "/cases/scale"];
// Esses três viraram artigos do blog: a lista leva ao artigo, não ao case antigo
const ARTICLE: Record<string, string> = {
  "/cases/intelligence": "/blog/clint-intelligence-agentes-de-ia-atendimento",
  "/cases/acquire": "/blog/clint-acquire-landing-page-conversa-whatsapp",
  "/cases/scale": "/blog/clint-scale-design-system-para-experimentos",
};

function StatRow({ stats }: { stats: Stat[] }) {
  return (
    <div className="grid grid-cols-3 divide-x divide-dark/[0.08] rounded-md border border-dark/[0.08] bg-dark/[0.015] py-4">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <div key={stat.label} className="flex flex-col items-center gap-1.5 px-2 text-center">
            <Icon className="h-4 w-4 text-link/60" strokeWidth={1.8} aria-hidden="true" />
            <span className="whitespace-nowrap font-display text-lg font-semibold leading-none tracking-tight tabular-nums text-ink">{stat.value}</span>
            <span className="text-[11.5px] leading-tight tracking-wide text-ink/70">{stat.label}</span>
          </div>
        );
      })}
    </div>
  );
}

export function Cases() {
  const { t } = useLocale();
  const c = t.home.cases;
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const moreId = useId();

  const all: Case[] = casesBase.map((base, i) => {
    const dict = c.items[i];
    return {
      ...base,
      project: dict.project,
      company: dict.company,
      specialty: dict.specialty,
      body: dict.body,
      imageAlt: dict.imageAlt,
      role: dict.role,
      stats: base.stats.map((st, j) => ({ icon: st.icon, value: st.value, label: dict.stats[j] })),
    };
  });
  const byHref = (href: string) => all.find((item) => item.href === href)!;
  const featured = FEATURED.map(byHref);
  const more = MORE.map(byHref);

  return (
    <section id="cases" data-nav-theme="light" className="bg-canvas pb-28 pt-20 text-ink">
      <div className="container">
        <FadeIn className="max-w-4xl">
          <p className="mb-6 text-caption uppercase tracking-[0.22em] text-ink/65">{c.eyebrow}</p>
          <h2 className="font-display text-[44px] font-semibold leading-[1.08] md:text-h2">{c.title}</h2>
        </FadeIn>

        {/* Os 4 projetos principais, com a imagem do trabalho */}
        <ul className="mt-14 grid gap-6 md:grid-cols-2">
          {featured.map((item, i) => (
            <motion.li
              key={item.href}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={reduce ? { duration: 0 } : { duration: 0.6, delay: (i % 2) * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link
                href={item.href}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-ink/10 bg-surface shadow-[0_24px_80px_rgba(10,10,10,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_32px_80px_rgba(98,47,253,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                {item.image && (
                  <div className="relative aspect-[16/10] overflow-hidden border-b border-ink/10 bg-dark/[0.03]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.image.src}
                      width={item.image.w}
                      height={item.image.h}
                      alt={item.imageAlt ?? ""}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:scale-[1.03]"
                    />
                  </div>
                )}

                <div className="flex flex-1 flex-col p-7">
                  <div className="flex items-start justify-between gap-4">
                    <p className="font-mono text-[11px] font-medium uppercase leading-snug tracking-[0.12em] text-link">{item.specialty}</p>
                    <span
                      aria-hidden="true"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ink/10 text-ink/65 transition-all duration-300 group-hover:rotate-45 group-hover:border-primary group-hover:bg-primary group-hover:text-white"
                    >
                      <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-[28px] font-semibold leading-[1.14] transition-colors duration-300 group-hover:text-link">{item.project}</h3>
                  <p className="mt-1 text-sm text-ink/65">
                    {item.company} · <span className="sr-only">{c.labels.role}: </span>
                    {item.role ?? c.labels.roleValue}
                  </p>
                  <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink/65">{c.labels.challenge}</p>
                  <p className="mt-1.5 text-sm leading-6 text-ink/80">{item.body}</p>

                  <div className="mt-auto pt-7">
                    <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink/65">
                      {item.delivery ? c.labels.delivery : c.labels.result}
                    </p>
                    <StatRow stats={item.stats} />
                  </div>
                </div>
              </Link>
            </motion.li>
          ))}
        </ul>

        {/* Os outros projetos ficam a um clique: menos é mais */}
        <div className="mt-10 flex flex-col items-center">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls={moreId}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-ink/15 bg-surface px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-primary hover:text-link focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            {open ? c.less : c.more}
            <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`} aria-hidden="true" />
          </button>
        </div>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id={moreId}
              key="more"
              initial={reduce ? { opacity: 0 } : { opacity: 0, height: 0 }}
              animate={reduce ? { opacity: 1 } : { opacity: 1, height: "auto" }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, height: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <h3 className="mt-10 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink/65">{c.moreTitle}</h3>
              <ul className="mt-4 divide-y divide-ink/10 border-y border-ink/10">
                {more.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={ARTICLE[item.href] ?? item.href}
                      className="group grid gap-2 py-6 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)_auto] md:items-center md:gap-8"
                    >
                      <span>
                        <span className="block font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-link">{item.specialty}</span>
                        <span className="mt-1 block font-display text-2xl font-semibold transition-colors group-hover:text-link">{item.project}</span>
                      </span>
                      <span className="text-sm leading-6 text-ink/75">{item.body}</span>
                      <span
                        aria-hidden="true"
                        className="hidden h-9 w-9 items-center justify-center rounded-full border border-ink/10 text-ink/65 transition-all duration-300 group-hover:rotate-45 group-hover:border-primary group-hover:bg-primary group-hover:text-white md:flex"
                      >
                        <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
