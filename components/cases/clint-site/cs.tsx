"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight, Briefcase, Check, Handshake, Pause, Play, Store, TriangleAlert, Users } from "lucide-react";
import { BigNumber, BlurTitle, Reveal, ease } from "@/components/case-lp/case-primitives";
import { useLocale } from "@/lib/i18n/locale-context";

/* Paleta do case: o roxo profundo do gradiente da Clint (#1C132F → #6F2EC2), um lilás claro
   para texto de destaque no escuro, o verde do WhatsApp e o âmbar dos pontos de atenção. */
export const CS = {
  bg: "#0e0a18",
  bg2: "#141024",
  card: "#1b1530",
  line: "rgba(240,234,255,0.10)",
  text: "#f5f1ff",
  muted: "rgba(245,241,255,0.70)",
  lilac: "#B79BFF",
  violet: "#6F2EC2",
  deep: "#1C132F",
  pink: "#E58BF5",
  green: "#25D366",
  amber: "#F5B83D",
} as const;
const ASSET = "/cases/clint-site";
const GRAD = "linear-gradient(135deg, #1C132F 0%, #6F2EC2 100%)";
const GRAD_TEXT = "bg-gradient-to-r from-[#C9B2FF] to-[#E58BF5] bg-clip-text text-transparent";

/* dimensões reais das imagens (evita salto de layout) */
const IMG: Record<string, [number, number]> = {
  "page-crm": [1200, 750],
  "page-conversas": [1200, 750],
  "page-automacoes": [1200, 750],
  "page-clint-ia": [1200, 750],
  "page-agentes": [1200, 750],
  "page-planos": [1200, 750],
  "m-crm": [520, 1125],
  "m-planos": [520, 1125],
};

function Img({ name, alt, className = "" }: { name: string; alt: string; className?: string }) {
  const [w, h] = IMG[name];
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={`${ASSET}/${name}.webp`} alt={alt} width={w} height={h} loading="lazy" decoding="async" className={`block h-auto w-full ${className}`} />;
}

/* Moldura de navegador: o site aparece como o visitante vê */
function BrowserFrame({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-2xl border shadow-[0_40px_90px_-45px_rgba(111,46,194,0.7)] ${className}`} style={{ borderColor: CS.line, background: "#fff" }}>
      <div className="flex items-center gap-1.5 border-b px-3 py-2" style={{ background: "#f4f1fa", borderColor: "rgba(28,19,47,0.08)" }} aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 rounded-md bg-white px-2.5 py-0.5 text-[11px] text-[#5b5470]">useclint.com</span>
      </div>
      {children}
    </div>
  );
}

function PhoneFrame({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-[2rem] border-[6px] bg-white shadow-[0_40px_80px_-40px_rgba(111,46,194,0.75)] ${className}`} style={{ borderColor: "#2a2140" }}>
      {children}
    </div>
  );
}

/* Vídeo do site: toca só quando está na tela e nunca com movimento reduzido.
   WCAG 2.2.2: tem botão para pausar, e a pausa da pessoa vale até ela tocar de novo. */
function LoopVideo({ name, w, h, alt }: { name: string; w: number; h: number; alt: string }) {
  const { t } = useLocale();
  const ref = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);
  const [playing, setPlaying] = useState(false);
  // O vídeo só começa a baixar perto da tela e depois que a página terminou de abrir; até lá fica a capa.
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !userPaused.current) v.play().catch(() => {});
      else if (!e.isIntersecting) v.pause();
    }, { threshold: 0.3 });
    const start = () => io.observe(v);
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      window.removeEventListener("load", start);
      io.disconnect();
    };
  }, []);
  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      userPaused.current = false;
      v.play().catch(() => {});
    } else {
      userPaused.current = true;
      v.pause();
    }
  };
  const label = playing ? t.clintSite.video.pause : t.clintSite.video.play;
  return (
    <div className="relative">
      <video
        ref={ref}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="block h-auto w-full"
        src={`${ASSET}/${name}.mp4`}
        poster={`${ASSET}/${name}-poster.webp`}
        width={w}
        height={h}
        muted
        loop
        playsInline
        preload="none"
        aria-label={alt}
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={label}
        className="absolute bottom-3 right-3 inline-flex h-11 items-center gap-2 rounded-full border border-black/10 bg-white/90 px-4 text-[13px] font-semibold text-[#1C132F] shadow-md backdrop-blur transition hover:bg-white active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6F2EC2]"
      >
        {playing ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
        <span className="hidden sm:inline">{label}</span>
      </button>
    </div>
  );
}

function Eyebrow({ children, color = CS.lilac, immediate = false }: { children: React.ReactNode; color?: string; immediate?: boolean }) {
  if (immediate) return <p className="fade-in-up font-sans text-xs font-semibold uppercase tracking-[0.22em]" style={{ color }}>{children}</p>;
  return (
    <motion.p
      className="font-sans text-xs font-semibold uppercase tracking-[0.22em]"
      style={{ color }}
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, ease }}
    >
      {children}
    </motion.p>
  );
}

type Role = "mine" | "joint";

function RoleTag({ role }: { role: Role }) {
  const { t } = useLocale();
  const style = role === "mine" ? { background: CS.lilac, color: CS.bg, borderColor: CS.lilac } : { background: "transparent", color: CS.text, borderColor: "rgba(245,241,255,0.35)" };
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold" style={style}>
      {role === "mine" ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <Users className="h-3.5 w-3.5" aria-hidden="true" />}
      {t.clintSite.roleTags[role]}
    </span>
  );
}

function Heading({ eyebrow, title, description, role, eyebrowColor }: { eyebrow: string; title: string; description?: string; role?: Role; eyebrowColor?: string }) {
  return (
    <div className="flex max-w-3xl flex-col gap-5">
      <div className="flex flex-wrap items-center gap-3">
        <Eyebrow color={eyebrowColor}>{eyebrow}</Eyebrow>
        {role && <RoleTag role={role} />}
      </div>
      <BlurTitle text={title} className="font-display text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl" />
      {description && (
        <Reveal delay={0.1}>
          <p className="max-w-2xl text-base leading-relaxed md:text-lg" style={{ color: CS.muted }}>{description}</p>
        </Reveal>
      )}
    </div>
  );
}

function Section({ id, label, children, tint = false }: { id?: string; label: string; children: React.ReactNode; tint?: boolean }) {
  return (
    <section id={id} aria-label={label} className="relative scroll-mt-28 py-24 md:py-32" style={{ background: tint ? CS.bg2 : undefined }}>
      <div className="container">{children}</div>
    </section>
  );
}

function SubTitle({ children }: { children: React.ReactNode }) {
  return <p className="text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: CS.lilac }}>{children}</p>;
}

/* ── Topo ─────────────────────────────────────────────────────────── */
export function CsHero() {
  const { t } = useLocale();
  const c = t.clintSite.hero;
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);
  return (
    <section ref={ref} aria-label={c.ariaLabel} className="relative overflow-hidden pb-16 pt-28 md:pb-24 md:pt-36">
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 h-[640px] w-[640px] rounded-full opacity-50 blur-3xl" style={{ background: `radial-gradient(circle, ${CS.violet}88, transparent 65%)` }} />
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-1/2 h-[520px] w-[520px] rounded-full opacity-30 blur-3xl" style={{ background: `radial-gradient(circle, ${CS.pink}55, transparent 65%)` }} />
      <div className="container relative grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
        <div className="flex flex-col gap-6">
          <Eyebrow immediate>{c.eyebrow}</Eyebrow>
          <BlurTitle as="h1" text={c.title} className="font-display text-[40px] font-semibold leading-[1.02] tracking-tight md:text-[64px]" />
          <Reveal immediate delay={0.15}>
            <p className="max-w-xl text-lg leading-relaxed" style={{ color: CS.muted }}>{c.subtitle}</p>
          </Reveal>
          <Reveal immediate delay={0.25}>
            <div className="mt-2 grid grid-cols-1 gap-6 border-t pt-6 sm:grid-cols-3" style={{ borderColor: CS.line }}>
              {c.stats.map((s) => (
                <div key={s.label} className="flex flex-col gap-1">
                  <BigNumber still value={s.value} prefix={s.prefix} suffix={s.suffix} className={`font-display text-5xl font-semibold tracking-tight md:text-6xl ${GRAD_TEXT}`} />
                  <span className="text-sm font-medium leading-snug" style={{ color: CS.text }}>{s.label}</span>
                  <span className="text-xs leading-snug" style={{ color: CS.muted }}>{s.context}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
        <motion.div style={reduce ? undefined : { y }}>
          <Reveal immediate>
            <BrowserFrame>
              <LoopVideo name="hero" w={1280} h={800} alt={c.videoAlt} />
            </BrowserFrame>
          </Reveal>
        </motion.div>
      </div>
      <div className="container relative mt-14">
        <Reveal immediate>
          <dl className="grid gap-6 rounded-2xl border p-6 sm:grid-cols-2 md:p-8 lg:grid-cols-4" style={{ borderColor: CS.line, background: "rgba(255,255,255,0.02)" }}>
            {c.meta.map((m) => (
              <div key={m.label} className="flex flex-col gap-1.5">
                <dt className="text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: CS.lilac }}>{m.label}</dt>
                <dd className="text-[15px] leading-relaxed" style={{ color: CS.text }}>{m.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
        <a href="#problema" className="mt-10 inline-flex min-h-11 items-center gap-2 text-sm font-medium transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2" style={{ color: CS.muted }}>
          <ArrowDown className="h-4 w-4" aria-hidden="true" /> {c.scrollHint}
        </a>
      </div>
    </section>
  );
}

/* ── 01 Problema ─────────────────────────────────────────────────── */
export function CsProblem() {
  const { t } = useLocale();
  const c = t.clintSite.problem;
  return (
    <Section id="problema" label={c.ariaLabel} tint>
      <div className="grid gap-12 lg:grid-cols-2">
        <Heading eyebrow={c.eyebrow} title={c.title} />
        <div className="flex flex-col gap-5 text-base leading-relaxed md:text-lg" style={{ color: CS.muted }}>
          <Reveal><p>{c.body1}</p></Reveal>
          <Reveal delay={0.08}><p style={{ color: CS.text }}>{c.body2}</p></Reveal>
        </div>
      </div>
      <div className="mt-14 grid gap-4 sm:grid-cols-3">
        {c.facts.map((f, i) => (
          <Reveal key={f.label} delay={i * 0.06}>
            <div className="h-full rounded-2xl border p-6" style={{ borderColor: CS.line, background: CS.card }}>
              <p className={`font-display text-4xl font-semibold md:text-5xl ${GRAD_TEXT}`}>{f.value}</p>
              <p className="mt-1 text-sm" style={{ color: CS.muted }}>{f.label}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-10">
        <div className="rounded-2xl border p-6 md:p-8" style={{ borderColor: CS.line }}>
          <p className="text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: CS.amber }}>{c.challengeTitle}</p>
          <ol className="mt-4 grid gap-4 md:grid-cols-2">
            {c.challenges.map((ch, i) => (
              <li key={ch} className="flex gap-4 text-base leading-relaxed md:text-lg" style={{ color: CS.text }}>
                <span className="font-display text-2xl font-semibold" style={{ color: CS.amber }}>0{i + 1}</span>
                {ch}
              </li>
            ))}
          </ol>
        </div>
      </Reveal>
    </Section>
  );
}

/* ── 02 Objetivos: os 6 acendem em sequência e depois aparecem as métricas ── */
export function CsObjectives() {
  const { t } = useLocale();
  const c = t.clintSite.objectives;
  const reduce = useReducedMotion();
  return (
    <Section id="objetivos" label={c.ariaLabel}>
      <Heading eyebrow={c.eyebrow} title={c.title} description={c.description} role="mine" />
      <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {c.items.map((it, i) => (
          <motion.li
            key={it.title}
            className="relative flex flex-col gap-3 overflow-hidden rounded-2xl border p-6"
            style={{ borderColor: CS.line, background: CS.card }}
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, delay: i * 0.08, ease }}
          >
            <span className={`font-display text-sm font-semibold ${GRAD_TEXT}`}>0{i + 1}</span>
            <h3 className="font-display text-xl font-semibold leading-snug">{it.title}</h3>
            <p className="text-[15px] leading-relaxed" style={{ color: CS.muted }}>{it.body}</p>
            <motion.span
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-[3px] origin-left"
              style={{ background: GRAD.replace("#1C132F", "#B79BFF") }}
              initial={reduce ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.9, delay: 0.3 + i * 0.08, ease }}
            />
          </motion.li>
        ))}
      </ol>
      <Reveal className="mt-10">
        <SubTitle>{c.kpiTitle}</SubTitle>
        <ul className="mt-4 flex flex-wrap gap-2">
          {c.kpis.map((k, i) => (
            <motion.li
              key={k}
              className="rounded-full border px-3.5 py-1.5 text-sm"
              style={{ borderColor: `${CS.lilac}55`, color: CS.text, background: `${CS.violet}22` }}
              initial={reduce ? false : { opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.2 + i * 0.06, ease }}
            >
              {k}
            </motion.li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}

/* ── 03 Pessoas e jornada: a curva de emoção se desenha ao entrar na tela ── */
function JourneyCurve({ scores, low, alt }: { scores: number[]; low: number; alt: string }) {
  const reduce = useReducedMotion();
  const pts = scores.map((s, i) => [100 + i * 200, 220 - (s - 1) * 45] as const);
  const d = pts.reduce((acc, [x, y], i) => {
    if (i === 0) return `M ${x} ${y}`;
    const [px, py] = pts[i - 1];
    const mx = (px + x) / 2;
    return `${acc} C ${mx} ${py}, ${mx} ${y}, ${x} ${y}`;
  }, "");
  const area = `${d} L ${pts[pts.length - 1][0]} 250 L ${pts[0][0]} 250 Z`;
  return (
    <svg viewBox="0 0 1000 250" className="block h-auto w-full" role="img" aria-label={alt}>
      <defs>
        <linearGradient id="cs-journey-area" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={CS.violet} stopOpacity="0.45" />
          <stop offset="1" stopColor={CS.violet} stopOpacity="0" />
        </linearGradient>
        <linearGradient id="cs-journey-line" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#C9B2FF" />
          <stop offset="1" stopColor={CS.pink} />
        </linearGradient>
      </defs>
      {[1, 2, 3, 4, 5].map((v) => (
        <line key={v} x1="40" x2="960" y1={220 - (v - 1) * 45} y2={220 - (v - 1) * 45} stroke="rgba(245,241,255,0.07)" strokeDasharray="4 6" />
      ))}
      <motion.path d={area} fill="url(#cs-journey-area)" initial={reduce ? false : { opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.8, delay: 1.2 }} />
      <motion.path
        d={d}
        fill="none"
        stroke="url(#cs-journey-line)"
        strokeWidth="4"
        strokeLinecap="round"
        initial={reduce ? false : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 1.6, ease: [0.65, 0, 0.35, 1] }}
      />
      {pts.map(([x, y], i) => (
        <motion.g key={i} initial={reduce ? false : { opacity: 0, scale: 0.4 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.4, delay: 0.3 + i * 0.3, ease }} style={{ transformOrigin: `${x}px ${y}px` }}>
          {i === low && (
            <motion.circle
              cx={x}
              cy={y}
              r="22"
              fill="none"
              stroke={CS.amber}
              strokeWidth="2"
              initial={reduce ? false : { opacity: 0.9, scale: 0.6 }}
              whileInView={reduce ? undefined : { opacity: [0.9, 0], scale: [0.6, 1.6] }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, delay: 1.8, repeat: 2, ease: "easeOut" }}
              style={{ transformOrigin: `${x}px ${y}px` }}
            />
          )}
          <circle cx={x} cy={y} r="11" fill={i === low ? CS.amber : CS.bg} stroke={i === low ? CS.amber : "#C9B2FF"} strokeWidth="3" />
          <text x={x} y={y - 22} textAnchor="middle" fontSize="18" fontWeight="600" fill={i === low ? CS.amber : CS.text}>{scores[i]}/5</text>
        </motion.g>
      ))}
    </svg>
  );
}

export function CsPeople() {
  const { t } = useLocale();
  const c = t.clintSite.people;
  const icons = [Store, Briefcase, Handshake];
  const low = c.stages.reduce((m, s, i, arr) => (s.score < arr[m].score ? i : m), 0);
  return (
    <Section id="pessoas" label={c.ariaLabel} tint>
      <Heading eyebrow={c.eyebrow} title={c.title} description={c.description} role="mine" />
      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {c.personas.map((p, i) => {
          const Icon = icons[i];
          return (
            <Reveal key={p.title} delay={i * 0.08}>
              <div className="flex h-full flex-col gap-4 rounded-2xl border p-6" style={{ borderColor: CS.line, background: CS.card }}>
                <div className="flex items-center justify-between gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full" style={{ background: `${CS.violet}44`, color: CS.lilac }}><Icon className="h-5 w-5" aria-hidden="true" /></span>
                  <span className="rounded-full border px-2.5 py-0.5 text-xs font-semibold" style={p.tier === "primary" ? { borderColor: CS.lilac, color: CS.lilac } : { borderColor: CS.line, color: CS.muted }}>
                    {p.tier === "primary" ? c.primary : c.secondary}
                  </span>
                </div>
                <h3 className="font-display text-xl font-semibold leading-snug">{p.title}</h3>
                <p className="text-[15px] leading-relaxed" style={{ color: CS.muted }}>{p.body}</p>
              </div>
            </Reveal>
          );
        })}
      </div>

      <Reveal className="mt-16">
        <h3 className="font-display text-2xl font-semibold md:text-3xl">{c.journeyTitle}</h3>
      </Reveal>
      {/* No celular a jornada rola para o lado dentro do bloco; a página não ganha rolagem lateral */}
      <div className="-mx-4 mt-6 overflow-x-auto px-4 pb-2 md:mx-0 md:px-0" tabIndex={0} role="region" aria-label={c.journeyTitle}>
        <div className="min-w-[760px]">
          <JourneyCurve scores={c.stages.map((s) => s.score)} low={low} alt={c.journeyAlt} />
          <ol className="mt-4 grid grid-cols-5 gap-3">
            {c.stages.map((s, i) => (
              <li key={s.name} className="flex flex-col gap-3 rounded-2xl border p-4" style={{ borderColor: i === low ? `${CS.amber}88` : CS.line, background: i === low ? `${CS.amber}10` : CS.card }}>
                <div>
                  <p className="font-display text-lg font-semibold">{s.name}</p>
                  <p className="text-sm" style={{ color: i === low ? CS.amber : CS.lilac }}>{s.feeling}</p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em]" style={{ color: CS.muted }}>{c.painLabel}</p>
                  <p className="mt-1 text-sm leading-relaxed" style={{ color: CS.text }}>{s.pain}</p>
                </div>
                <div className="mt-auto">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em]" style={{ color: CS.muted }}>{c.answerLabel}</p>
                  <p className="mt-1 text-sm leading-relaxed" style={{ color: CS.lilac }}>{s.answer}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <div className="mt-8 grid gap-4 lg:grid-cols-2 lg:items-start">
        <Reveal>
          <div className="flex gap-4 rounded-2xl border p-6" style={{ borderColor: `${CS.amber}66`, background: `${CS.amber}10` }}>
            <TriangleAlert className="mt-1 h-5 w-5 shrink-0" style={{ color: CS.amber }} aria-hidden="true" />
            <p className="text-base leading-relaxed md:text-lg" style={{ color: CS.text }}>{c.lowPoint}</p>
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="rounded-2xl border p-6" style={{ borderColor: CS.line }}>
            <SubTitle>{c.validationTitle}</SubTitle>
            <ul className="mt-3 flex flex-col gap-2">
              {c.validation.map((v) => (
                <li key={v} className="flex gap-3 text-[15px] leading-relaxed" style={{ color: CS.text }}>
                  <Check className="mt-1 h-4 w-4 shrink-0" style={{ color: CS.lilac }} aria-hidden="true" />
                  {v}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

/* ── 04 Arquitetura: a árvore cresce da home para os três grupos ── */
export function CsArchitecture() {
  const { t } = useLocale();
  const c = t.clintSite.architecture;
  const reduce = useReducedMotion();
  const grow = (delay: number, axis: "x" | "y") => ({
    initial: reduce ? false : axis === "x" ? { scaleX: 0 } : { scaleY: 0 },
    whileInView: axis === "x" ? { scaleX: 1 } : { scaleY: 1 },
    viewport: { once: true, margin: "-80px" },
    transition: { duration: 0.5, delay, ease },
  });
  return (
    <Section id="arquitetura" label={c.ariaLabel}>
      <Heading eyebrow={c.eyebrow} title={c.title} description={c.description} role="mine" />

      <div className="mt-14">
        <div className="flex justify-center">
          <Reveal>
            <span className="inline-flex rounded-full px-6 py-2.5 font-display text-lg font-semibold text-white shadow-[0_10px_40px_-10px_rgba(111,46,194,0.9)]" style={{ background: GRAD }}>{c.home}</span>
          </Reveal>
        </div>
        <div aria-hidden="true" className="relative mx-auto hidden h-12 w-2/3 md:block">
          <motion.span className="absolute left-1/2 top-0 h-6 w-px origin-top" style={{ background: CS.lilac }} {...grow(0.2, "y")} />
          <motion.span className="absolute inset-x-0 top-6 h-px origin-center" style={{ background: CS.lilac }} {...grow(0.45, "x")} />
          {["left-0", "left-1/2", "right-0"].map((pos, i) => (
            <motion.span key={pos} className={`absolute top-6 h-6 w-px origin-top ${pos}`} style={{ background: CS.lilac }} {...grow(0.8 + i * 0.05, "y")} />
          ))}
        </div>
        <div className="mt-6 grid gap-4 md:mt-0 md:grid-cols-3">
          {c.groups.map((g, gi) => (
            <motion.div
              key={g.title}
              className="rounded-2xl border p-6"
              style={{ borderColor: CS.line, background: CS.card }}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: 1 + gi * 0.12, ease }}
            >
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-display text-xl font-semibold">{g.title}</h3>
                <span className="text-xs font-semibold uppercase tracking-[0.14em]" style={{ color: CS.lilac }}>{g.note}</span>
              </div>
              <ul className="mt-4 flex flex-wrap gap-2">
                {g.items.map((it, i) => (
                  <motion.li
                    key={it}
                    className="rounded-full border px-3 py-1 text-sm"
                    style={{ borderColor: CS.line, color: CS.text }}
                    initial={reduce ? false : { opacity: 0, scale: 0.85 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: 1.3 + gi * 0.12 + i * 0.05, ease }}
                  >
                    {it}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
        <Reveal className="mt-4">
          <p className="text-center text-sm" style={{ color: CS.muted }}>{c.footer}</p>
        </Reveal>
      </div>

      <Reveal className="mt-20">
        <h3 className="font-display text-2xl font-semibold md:text-3xl">{c.flowsTitle}</h3>
      </Reveal>
      <div className="mt-6 flex flex-col gap-3">
        {c.flows.map((f, fi) => (
          <Reveal key={f.title} delay={fi * 0.06}>
            <div className="flex flex-col gap-4 rounded-2xl border p-5 md:flex-row md:items-center md:gap-6" style={{ borderColor: fi === 0 ? `${CS.lilac}88` : CS.line, background: fi === 0 ? `${CS.violet}1f` : CS.card }}>
              <p className="font-semibold md:w-44 md:shrink-0" style={{ color: fi === 0 ? CS.lilac : CS.text }}>{f.title}</p>
              <ol className="flex flex-wrap items-center gap-2">
                {f.steps.map((s, i) => {
                  const last = i === f.steps.length - 1;
                  return (
                    <motion.li
                      key={s}
                      className="flex items-center gap-2"
                      initial={reduce ? false : { opacity: 0, x: -8 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{ duration: 0.4, delay: 0.15 + i * 0.22, ease }}
                    >
                      <span
                        className="rounded-full border px-3 py-1.5 text-sm"
                        style={last ? { background: fi === 2 ? CS.green : CS.violet, borderColor: "transparent", color: "#fff" } : { borderColor: CS.line, color: CS.text }}
                      >
                        {s}
                      </span>
                      {!last && <ArrowRight className="h-4 w-4 shrink-0" style={{ color: CS.muted }} aria-hidden="true" />}
                    </motion.li>
                  );
                })}
              </ol>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-20">
        <SubTitle>{c.pagesTitle}</SubTitle>
      </Reveal>
      <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {c.pages.map((p, i) => (
          <Reveal key={p.src} delay={(i % 3) * 0.06}>
            <figure className="group">
              <BrowserFrame>
                <div className="overflow-hidden">
                  <Img name={p.src} alt={c.pageAlt.replace("{label}", p.label)} className="transition-transform duration-700 ease-out group-hover:scale-[1.03]" />
                </div>
              </BrowserFrame>
              <figcaption className="mt-3 text-sm font-medium" style={{ color: CS.text }}>{p.label}</figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ── 05 Sistema: a página do CRM desce junto com o scroll e a lista marca a parte da anatomia ── */
const CRM = { w: 720, h: 6698, pageH: 13397, viewH: 900 };
// onde cada parte da anatomia começa na página do CRM (em px da página original, 1440 de largura)
const STARTS = [0, 950, 1400, 2700, 7300, 10000, 11250, 12250];

function Anatomy() {
  const { t } = useLocale();
  const c = t.clintSite.system;
  // O servidor não sabe da preferência: o primeiro render é sempre o guiado, e troca depois de montar
  const prefersReduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const reduce = mounted && !!prefersReduce;
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const maxShift = ((CRM.h - (CRM.w * 10) / 16) / CRM.h) * 100; // a janela é 16:10
  const y = useTransform(scrollYProgress, [0, 1], ["0%", `-${maxShift.toFixed(2)}%`]);
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const center = p * (CRM.pageH - CRM.viewH) + CRM.viewH / 2;
    let a = 0;
    STARTS.forEach((s, i) => { if (center >= s) a = i; });
    setActive(a);
  });

  const list = (
    <ol className="flex flex-col gap-1">
      {c.steps.map((s, i) => {
        const on = !reduce && i === active;
        return (
          <li key={s.name} className="flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors duration-300" style={{ background: on ? `${CS.violet}33` : "transparent" }}>
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold transition-colors duration-300" style={{ background: on ? CS.lilac : "rgba(245,241,255,0.08)", color: on ? CS.bg : CS.muted }}>{i + 1}</span>
            <span className="flex flex-col">
              <span className="text-[15px] font-medium transition-colors duration-300" style={{ color: on ? CS.text : CS.muted }}>{s.name}</span>
              <span className="text-xs" style={{ color: on ? CS.lilac : "rgba(245,241,255,0.5)" }}>{s.why}</span>
            </span>
          </li>
        );
      })}
    </ol>
  );

  if (reduce) {
    // Sem scroll guiado: a pessoa rola a página do CRM dentro da janela, no próprio ritmo
    return (
      <div ref={ref} className="relative mt-12 grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
        {list}
        <BrowserFrame>
          <div className="aspect-[16/10] overflow-y-auto" tabIndex={0} role="region" aria-label={c.anatomyLabel}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${ASSET}/crm-full.webp`} alt={c.anatomyAlt} width={CRM.w} height={CRM.h} loading="lazy" className="block h-auto w-full" />
          </div>
        </BrowserFrame>
      </div>
    );
  }

  return (
    <div ref={ref} className="relative mt-12 h-[220vh] lg:h-[280vh]">
      <div className="sticky top-28 grid gap-6 lg:top-32 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-10">
        <div className="hidden lg:block">{list}</div>
        <div>
          <p className="mb-3 flex items-center gap-2 text-sm lg:hidden" aria-live="polite">
            <span className="flex h-6 w-6 items-center justify-center rounded-full text-xs font-semibold" style={{ background: CS.lilac, color: CS.bg }}>{active + 1}</span>
            <span style={{ color: CS.text }}>{c.steps[active].name}</span>
            <span style={{ color: CS.lilac }}>· {c.steps[active].why}</span>
          </p>
          <BrowserFrame>
            <div className="relative aspect-[16/10] overflow-hidden">
              <motion.img
                src={`${ASSET}/crm-full.webp`}
                alt={c.anatomyAlt}
                width={CRM.w}
                height={CRM.h}
                loading="lazy"
                decoding="async"
                className="absolute inset-x-0 top-0 block h-auto w-full will-change-transform"
                style={{ y }}
              />
            </div>
          </BrowserFrame>
          <p className="mt-3 text-xs" style={{ color: CS.muted }}>{c.anatomyLabel} · {c.scrollTip}</p>
        </div>
      </div>
    </div>
  );
}

const LAYER_BG = ["#241a3d", "#2c1f50", "#372365", "#45287f", "#55299a", "#6F2EC2"];

export function CsSystem() {
  const { t } = useLocale();
  const c = t.clintSite.system;
  const reduce = useReducedMotion();
  return (
    <Section id="sistema" label={c.ariaLabel} tint>
      <Heading eyebrow={c.eyebrow} title={c.title} description={c.description} role="mine" />
      <Anatomy />
      <div className="mt-24 grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
        <div className="flex flex-col gap-4">
          <Reveal><h3 className="font-display text-2xl font-semibold md:text-3xl">{c.layersTitle}</h3></Reveal>
          <Reveal delay={0.06}><p className="text-base leading-relaxed md:text-lg" style={{ color: CS.muted }}>{c.layersBody}</p></Reveal>
        </div>
        <ol className="flex flex-col gap-2">
          {c.layers.map((l, i) => (
            <motion.li
              key={l.name}
              className="flex flex-col gap-1 rounded-xl px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
              style={{ background: LAYER_BG[i], marginLeft: `${i * 3}%` }}
              initial={reduce ? false : { opacity: 0, x: -36 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: i * 0.12, ease }}
            >
              <span className="flex items-center gap-3 font-semibold">
                <span className="font-mono text-xs opacity-70">0{i + 1}</span>
                {l.name}
              </span>
              <span className="text-sm" style={{ color: "rgba(245,241,255,0.78)" }}>{l.ex}</span>
            </motion.li>
          ))}
        </ol>
      </div>
    </Section>
  );
}

/* ── 06 Decisões: a alternativa descartada é riscada ao entrar na tela ── */
export function CsDecisions() {
  const { t } = useLocale();
  const c = t.clintSite.decisions;
  const reduce = useReducedMotion();
  return (
    <Section id="decisoes" label={c.ariaLabel}>
      <Heading eyebrow={c.eyebrow} title={c.title} description={c.description} role="mine" />
      <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {c.items.map((d, i) => (
          <Reveal key={d.title} delay={(i % 3) * 0.06}>
            <article className="flex h-full flex-col gap-4 rounded-2xl border p-6" style={{ borderColor: CS.line, background: CS.card }}>
              <h3 className="font-display text-xl font-semibold leading-snug">{d.title}</h3>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em]" style={{ color: CS.lilac }}>{c.whyLabel}</p>
                <p className="mt-1 text-[15px] leading-relaxed" style={{ color: CS.text }}>{d.why}</p>
              </div>
              <div className="mt-auto border-t pt-4" style={{ borderColor: CS.line }}>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em]" style={{ color: CS.amber }}>{c.discardedLabel}</p>
                <motion.p
                  className="mt-1 text-[15px] leading-relaxed line-through decoration-2"
                  style={{ color: CS.muted }}
                  initial={reduce ? false : { textDecorationColor: "rgba(245,184,61,0)" }}
                  whileInView={{ textDecorationColor: "rgba(245,184,61,0.9)" }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.6, delay: 0.5 + (i % 3) * 0.1 }}
                >
                  {d.discarded}
                </motion.p>
              </div>
              {d.after && (
                <div className="border-t pt-4" style={{ borderColor: CS.line }}>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em]" style={{ color: CS.lilac }}>{c.afterLabel}</p>
                  <p className="mt-1 text-[15px] leading-relaxed" style={{ color: CS.text }}>{d.after}</p>
                </div>
              )}
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ── 07 Motion: duas bolinhas mostram a diferença entre linear e a curva do site ── */
function EasingDemo({ labels, alt }: { labels: [string, string]; alt: string }) {
  const reduce = useReducedMotion();
  const run = (curve: "linear" | number[]) => ({
    initial: reduce ? { left: "100%" } : { left: "0%" },
    whileInView: { left: "100%" },
    viewport: { once: false, margin: "-80px" },
    transition: reduce ? { duration: 0 } : { duration: 1.6, ease: curve as never, repeat: 2, repeatDelay: 0.9, delay: 0.4 },
  });
  return (
    <div role="img" aria-label={alt} className="flex flex-col gap-5">
      <svg viewBox="-10 -10 220 220" className="mx-auto h-40 w-40" aria-hidden="true">
        <rect x="0" y="0" width="200" height="200" fill="none" stroke="rgba(245,241,255,0.12)" />
        <line x1="0" y1="200" x2="200" y2="0" stroke="rgba(245,241,255,0.25)" strokeDasharray="4 5" />
        <motion.path
          d="M 0 200 C 44 0, 72 0, 200 0"
          fill="none"
          stroke={CS.lilac}
          strokeWidth="4"
          strokeLinecap="round"
          initial={reduce ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease }}
        />
        <circle cx="44" cy="0" r="4" fill={CS.pink} />
        <circle cx="72" cy="0" r="4" fill={CS.pink} />
      </svg>
      {[
        { label: labels[0], curve: "linear" as const, color: "rgba(245,241,255,0.55)" },
        { label: labels[1], curve: [0.22, 1, 0.36, 1], color: CS.lilac },
      ].map((r) => (
        <div key={r.label} className="flex items-center gap-4" aria-hidden="true">
          <span className="w-32 shrink-0 text-xs" style={{ color: r.color }}>{r.label}</span>
          <div className="relative h-px flex-1" style={{ background: "rgba(245,241,255,0.15)" }}>
            <motion.span className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: r.color }} {...run(r.curve)} />
          </div>
        </div>
      ))}
    </div>
  );
}

export function CsMotion() {
  const { t } = useLocale();
  const c = t.clintSite.motion;
  const reduce = useReducedMotion();
  return (
    <Section id="motion" label={c.ariaLabel} tint>
      <Heading eyebrow={c.eyebrow} title={c.title} description={c.description} role="mine" />
      <div className="mt-12 grid gap-5 lg:grid-cols-2">
        <Reveal>
          <div className="flex h-full flex-col gap-6 rounded-2xl border p-6 md:p-8" style={{ borderColor: CS.line, background: CS.card }}>
            <SubTitle>{c.curveTitle}</SubTitle>
            <EasingDemo labels={[c.curveLinear, c.curveSite]} alt={c.curveAlt} />
            <ul className="grid gap-2 sm:grid-cols-2">
              {c.rules.map((r) => (
                <li key={r} className="flex gap-2 text-sm leading-relaxed" style={{ color: CS.text }}>
                  <Check className="mt-0.5 h-4 w-4 shrink-0" style={{ color: CS.lilac }} aria-hidden="true" />
                  {r}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="flex h-full flex-col gap-5 rounded-2xl border p-6 md:p-8" style={{ borderColor: CS.line, background: CS.card }}>
            <SubTitle>{c.patternsTitle}</SubTitle>
            <ol className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              {c.patterns.map((p, i) => (
                <motion.li
                  key={p}
                  className="flex min-h-[64px] flex-col justify-between rounded-xl border p-3 text-sm transition-colors duration-300 hover:border-[#B79BFF]"
                  style={{ borderColor: CS.line, color: CS.text }}
                  initial={reduce ? false : { opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.1 + i * 0.06, ease }}
                >
                  <span className="font-mono text-[11px]" style={{ color: CS.lilac }}>0{i + 1}</span>
                  {p}
                </motion.li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        {c.clips.map((clip) => (
          <Reveal key={clip.src}>
            <figure>
              <BrowserFrame>
                <LoopVideo name={clip.src} w={1280} h={800} alt={clip.alt} />
              </BrowserFrame>
              <figcaption className="mt-3 text-sm leading-relaxed" style={{ color: CS.muted }}>{clip.caption}</figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ── 08 Celular ──────────────────────────────────────────────────── */
export function CsMobile() {
  const { t } = useLocale();
  const c = t.clintSite.mobile;
  const reduce = useReducedMotion();
  return (
    <Section id="celular" label={c.ariaLabel}>
      <Heading eyebrow={c.eyebrow} title={c.title} description={c.description} role="mine" />
      <div className="mt-12 grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
        <div className="flex items-end justify-center gap-4">
          <Reveal className="w-[62%] max-w-[300px]">
            <PhoneFrame>
              <LoopVideo name="mobile" w={390} h={844} alt={c.videoAlt} />
            </PhoneFrame>
          </Reveal>
          <div className="flex w-[34%] max-w-[160px] flex-col gap-4">
            {c.shots.map((s, i) => (
              <Reveal key={s.src} delay={0.1 + i * 0.08}>
                <PhoneFrame className="rounded-[1.4rem] border-4">
                  <Img name={s.src} alt={s.alt} />
                </PhoneFrame>
              </Reveal>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-8">
          <Reveal>
            <SubTitle>{c.specTitle}</SubTitle>
            <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {c.spec.map((s) => (
                <div key={s.k} className="rounded-xl border p-4" style={{ borderColor: CS.line, background: CS.card }}>
                  <dt className="text-xs" style={{ color: CS.muted }}>{s.k}</dt>
                  <dd className="mt-1 font-display text-2xl font-semibold">{s.v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <div>
            <Reveal><SubTitle>{c.roundsTitle}</SubTitle></Reveal>
            <ol className="relative mt-4 grid gap-3 sm:grid-cols-4">
              <motion.span
                aria-hidden="true"
                className="absolute left-[12.5%] right-[12.5%] top-[22px] hidden h-0.5 origin-left sm:block"
                style={{ background: CS.lilac }}
                initial={reduce ? false : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 1.2, ease: [0.65, 0, 0.35, 1] }}
              />
              {c.rounds.map((r, i) => (
                <motion.li
                  key={r}
                  className="relative flex items-center gap-3 sm:flex-col sm:text-center"
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.45, delay: 0.2 + i * 0.28, ease }}
                >
                  <span className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-display text-sm font-semibold" style={{ background: CS.lilac, color: CS.bg }}>0{i + 1}</span>
                  <span className="text-sm font-medium" style={{ color: CS.text }}>{r}</span>
                </motion.li>
              ))}
            </ol>
          </div>
          <Reveal>
            <div className="rounded-2xl border p-6" style={{ borderColor: `${CS.green}55`, background: `${CS.green}0d` }}>
              <p className="text-xs font-semibold uppercase tracking-[0.16em]" style={{ color: CS.green }}>{c.checksTitle}</p>
              <ul className="mt-4 grid gap-4 sm:grid-cols-3">
                {c.checks.map((ch, i) => (
                  <motion.li
                    key={ch}
                    className="flex items-center gap-3"
                    initial={reduce ? false : { opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 1.3 + i * 0.15, ease }}
                  >
                    <span className="font-display text-4xl font-semibold" style={{ color: CS.green }}>0</span>
                    <span className="text-sm leading-snug" style={{ color: CS.text }}>{ch}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

/* ── 09 Próximos passos ─────────────────────────────────────────── */
export function CsNext() {
  const { t } = useLocale();
  const c = t.clintSite.next;
  const reduce = useReducedMotion();
  return (
    <section id="proximos" aria-label={c.ariaLabel} className="relative scroll-mt-28 py-24 md:py-32" style={{ background: `linear-gradient(180deg, ${CS.amber}12, ${CS.bg} 75%)` }}>
      <div className="container">
        <Heading eyebrow={c.eyebrow} title={c.title} description={c.description} role="mine" eyebrowColor={CS.amber} />
        <ol className="relative mt-12 flex max-w-3xl flex-col gap-6">
          <motion.span
            aria-hidden="true"
            className="absolute bottom-6 left-[21px] top-6 w-0.5 origin-top"
            style={{ background: `${CS.amber}66` }}
            initial={reduce ? false : { scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1.4, ease: [0.65, 0, 0.35, 1] }}
          />
          {c.items.map((it, i) => (
            <motion.li
              key={it.title}
              className="relative flex gap-5"
              initial={reduce ? false : { opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: 0.15 + i * 0.12, ease }}
            >
              <span className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-display text-sm font-semibold" style={{ background: CS.amber, color: CS.bg }}>0{i + 1}</span>
              <div className="pt-1.5">
                <h3 className="font-display text-xl font-semibold">{it.title}</h3>
                <p className="mt-1 text-[15px] leading-relaxed md:text-base" style={{ color: CS.muted }}>{it.body}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function CsLearning() {
  const { t } = useLocale();
  const c = t.clintSite.learning;
  return (
    <Section label={c.ariaLabel} tint>
      <div className="mx-auto max-w-3xl text-center">
        <Eyebrow>{c.eyebrow}</Eyebrow>
        <BlurTitle text={c.title} className="mt-4 font-display text-3xl font-semibold leading-tight md:text-5xl" />
        <Reveal delay={0.1}><p className="mt-6 text-lg leading-relaxed md:text-xl" style={{ color: CS.muted }}>{c.body}</p></Reveal>
      </div>
    </Section>
  );
}

/* ── Barra de capítulos: aparece depois do topo, mostra onde a pessoa está e quanto falta ── */
export function CsChapters() {
  const { t } = useLocale();
  const c = t.clintSite.chapters;
  const reduce = useReducedMotion();
  const [show, setShow] = useState(false);
  const [active, setActive] = useState(c.items[0].id);
  const track = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 180, damping: 32, restDelta: 0.001 });

  useEffect(() => {
    const first = document.getElementById(c.items[0].id);
    const onScroll = () => setShow(!!first && first.getBoundingClientRect().top < window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-35% 0px -60% 0px" },
    );
    c.items.forEach((it) => { const el = document.getElementById(it.id); if (el) io.observe(el); });
    return () => { window.removeEventListener("scroll", onScroll); io.disconnect(); };
  }, [c.items]);

  useEffect(() => {
    const el = track.current?.querySelector<HTMLElement>(`[data-id="${active}"]`);
    if (el && track.current) track.current.scrollTo({ left: el.offsetLeft - 16, behavior: reduce ? "auto" : "smooth" });
  }, [active, reduce]);

  return (
    <nav
      aria-label={c.navLabel}
      className={`fixed inset-x-0 top-14 z-20 border-b backdrop-blur-xl transition-[opacity,transform] duration-300 md:top-16 ${show ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0"}`}
      style={{ background: "rgba(14,10,24,0.84)", borderColor: CS.line }}
    >
      <div ref={track} className="container flex gap-1 overflow-x-auto py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {c.items.map((it, i) => {
          const on = it.id === active;
          return (
            <a
              key={it.id}
              data-id={it.id}
              href={`#${it.id}`}
              tabIndex={show ? 0 : -1}
              aria-current={on ? "true" : undefined}
              className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full px-3.5 text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B79BFF]"
              style={{ color: on ? CS.bg : CS.muted, background: on ? CS.lilac : "transparent" }}
            >
              <span className="font-mono text-[11px] opacity-70">0{i + 1}</span>
              {it.label}
            </a>
          );
        })}
      </div>
      <motion.div aria-hidden="true" className="h-[2px] origin-left" style={{ scaleX: reduce ? scrollYProgress : progress, background: CS.lilac }} />
    </nav>
  );
}
