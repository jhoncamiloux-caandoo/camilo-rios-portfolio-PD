"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowDown, Check, Users, Briefcase, TriangleAlert, Pause, Play } from "lucide-react";
import { BigNumber, BlurTitle, Reveal, ease } from "@/components/case-lp/case-primitives";
import { ArticleFigure } from "@/components/blog/article-figure";
import { useLocale } from "@/lib/i18n/locale-context";

/* Paleta do case: o azul-petróleo das águas de Bonito, o roxo da interface do produto
   e o amarelo dos alertas de idade (a mesma cor usada no Xpert). */
export const BK = {
  bg: "#061417",
  bg2: "#0a1d21",
  card: "#0e2529",
  line: "rgba(214,245,240,0.10)",
  text: "#ecfbf8",
  muted: "rgba(236,251,248,0.68)",
  teal: "#3FD6C8",
  purple: "#8B7CFF",
  amber: "#F5B83D",
} as const;
const ASSET = "/cases/binamik";

/* dimensões reais das imagens (evita salto de layout) */
const IMG: Record<string, [number, number]> = {
  arquitetura: [1600, 484],
  "backoffice-dashboard": [1280, 897],
  "backoffice-experiencias": [1280, 924],
  "backoffice-roteirizacao": [1280, 928],
  fluxos: [1600, 910],
  "orb-hero": [1600, 1076],
  "orb-mapa-vagas-poster": [1194, 830],
  "orb-reservas-faturas": [1600, 1472],
  "roteiro-facil-vs-xpert": [1600, 1421],
  "white-label": [1600, 1314],
  "xpert-cards-alertas": [1600, 1440],
  "xpert-loja-roteiro": [1600, 1242],
};

function Shot({ name, alt, caption, className = "", priority = false }: { name: string; alt: string; caption?: string; className?: string; priority?: boolean }) {
  const [w, h] = IMG[name];
  return (
    <Reveal className={className} immediate={priority}>
      <figure>
        <div className="group overflow-hidden rounded-2xl border bg-white/[0.03] shadow-[0_40px_90px_-50px_rgba(63,214,200,0.45)]" style={{ borderColor: BK.line }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${ASSET}/${name}.webp`}
            alt={alt}
            width={w}
            height={h}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : undefined}
            decoding="async"
            className="block h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.02]"
          />
        </div>
        {caption && <figcaption className="mt-3 text-sm leading-relaxed" style={{ color: BK.muted }}>{caption}</figcaption>}
      </figure>
    </Reveal>
  );
}

function Eyebrow({ children, color = BK.teal, immediate = false }: { children: React.ReactNode; color?: string; immediate?: boolean }) {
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

type Role = "mine" | "joint" | "project";

/* Etiqueta que diz, em cada capítulo, de quem foi o trabalho (a forma muda junto com a cor). */
function RoleTag({ role }: { role: Role }) {
  const { t } = useLocale();
  const label = t.binamik.roleTags[role];
  const style =
    role === "mine"
      ? { background: BK.teal, color: BK.bg, borderColor: BK.teal }
      : role === "joint"
        ? { background: "transparent", color: BK.text, borderColor: "rgba(236,251,248,0.35)" }
        : { background: `${BK.amber}14`, color: BK.amber, borderColor: `${BK.amber}88` };
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold" style={style}>
      {role === "mine" ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : role === "joint" ? <Users className="h-3.5 w-3.5" aria-hidden="true" /> : <span aria-hidden="true">↗</span>}
      {label}
    </span>
  );
}

function Heading({ eyebrow, title, description, role }: { eyebrow: string; title: string; description?: string; role?: Role }) {
  return (
    <div className="flex max-w-3xl flex-col gap-5">
      <div className="flex flex-wrap items-center gap-3">
        <Eyebrow>{eyebrow}</Eyebrow>
        {role && <RoleTag role={role} />}
      </div>
      <BlurTitle text={title} className="font-display text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl" />
      {description && (
        <Reveal delay={0.1}>
          <p className="max-w-2xl text-base leading-relaxed md:text-lg" style={{ color: BK.muted }}>{description}</p>
        </Reveal>
      )}
    </div>
  );
}

function Section({ id, label, children, tint = false }: { id?: string; label: string; children: React.ReactNode; tint?: boolean }) {
  return (
    <section id={id} aria-label={label} className="relative scroll-mt-28 py-24 md:py-32" style={{ background: tint ? BK.bg2 : undefined }}>
      <div className="container">{children}</div>
    </section>
  );
}

function Stat({ value, prefix, suffix, label, context, big = false, still = false }: { value: number; prefix: string; suffix: string; label: string; context: string; big?: boolean; still?: boolean }) {
  return (
    <div className="flex flex-col gap-1">
      <BigNumber still={still} value={value} prefix={prefix} suffix={suffix} className={`font-display font-semibold tracking-tight ${big ? "text-6xl md:text-7xl" : "text-4xl md:text-5xl"}`} />
      <span className="text-sm font-medium leading-snug md:text-[15px]" style={{ color: BK.text }}>{label}</span>
      <span className="text-xs leading-snug" style={{ color: BK.muted }}>{context}</span>
    </div>
  );
}

/* ── Topo ─────────────────────────────────────────────────────────── */
export function BkHero() {
  const { t } = useLocale();
  const c = t.binamik.hero;
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.05]);

  return (
    <section ref={ref} aria-label={c.ariaLabel} className="relative overflow-hidden pb-16 pt-28 md:pb-24 md:pt-36">
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 h-[640px] w-[640px] rounded-full opacity-40 blur-3xl" style={{ background: `radial-gradient(circle, ${BK.teal}55, transparent 65%)` }} />
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-1/2 h-[520px] w-[520px] rounded-full opacity-30 blur-3xl" style={{ background: `radial-gradient(circle, ${BK.purple}55, transparent 65%)` }} />
      <div className="container relative grid items-center gap-12 lg:grid-cols-[1.05fr_1fr]">
        <div className="flex flex-col gap-6">
          <Eyebrow immediate>{c.eyebrow}</Eyebrow>
          <BlurTitle as="h1" text={c.title} className="font-display text-[40px] font-semibold leading-[1.02] tracking-tight md:text-[64px]" />
          <Reveal immediate delay={0.15}>
            <p className="max-w-xl text-lg leading-relaxed" style={{ color: BK.muted }}>{c.subtitle}</p>
          </Reveal>
          <Reveal immediate delay={0.25}>
            <div className="mt-2 grid grid-cols-1 gap-6 border-t pt-6 sm:grid-cols-3" style={{ borderColor: BK.line }}>
              {c.stats.map((s) => <Stat key={s.label} {...s} still />)}
            </div>
          </Reveal>
        </div>
        <motion.div style={reduce ? undefined : { y, scale }}>
          <Shot name="orb-hero" alt={c.heroAlt} priority />
        </motion.div>
      </div>
      <div className="container relative mt-14">
        <Reveal immediate>
          <dl className="grid gap-6 rounded-2xl border p-6 md:grid-cols-3 md:p-8" style={{ borderColor: BK.line, background: "rgba(255,255,255,0.02)" }}>
            {c.meta.map((m) => (
              <div key={m.label} className="flex flex-col gap-1.5">
                <dt className="text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: BK.teal }}>{m.label}</dt>
                <dd className="text-[15px] leading-relaxed" style={{ color: BK.text }}>{m.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
        <a href="#problema" className="mt-10 inline-flex min-h-11 items-center gap-2 text-sm font-medium transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2" style={{ color: BK.muted }}>
          <ArrowDown className="h-4 w-4" aria-hidden="true" /> {c.scrollHint}
        </a>
      </div>
    </section>
  );
}

/* ── 01 Problema ─────────────────────────────────────────────────── */
export function BkProblem() {
  const { t } = useLocale();
  const c = t.binamik.problem;
  return (
    <Section id="problema" label={c.ariaLabel} tint>
      <div className="grid gap-12 lg:grid-cols-[1fr_1fr]">
        <Heading eyebrow={c.eyebrow} title={c.title} />
        <div className="flex flex-col gap-5 text-base leading-relaxed md:text-lg" style={{ color: BK.muted }}>
          <Reveal><p>{c.body1}</p></Reveal>
          <Reveal delay={0.08}><p style={{ color: BK.text }}>{c.body2}</p></Reveal>
        </div>
      </div>
      <div className="mt-14 grid gap-4 sm:grid-cols-3">
        {c.facts.map((f, i) => (
          <Reveal key={f.label} delay={i * 0.06}>
            <div className="rounded-2xl border p-6" style={{ borderColor: BK.line, background: BK.card }}>
              <p className="font-display text-3xl font-semibold md:text-4xl" style={{ color: BK.teal }}>{f.value}</p>
              <p className="mt-1 text-sm" style={{ color: BK.muted }}>{f.label}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-10">
        <div className="rounded-2xl border p-6 md:p-8" style={{ borderColor: BK.line }}>
          <p className="text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: BK.amber }}>{c.challengeTitle}</p>
          <ol className="mt-4 grid gap-4 md:grid-cols-2">
            {c.challenges.map((ch, i) => (
              <li key={ch} className="flex gap-4 text-base leading-relaxed md:text-lg" style={{ color: BK.text }}>
                <span className="font-display text-2xl font-semibold" style={{ color: BK.amber }}>0{i + 1}</span>
                {ch}
              </li>
            ))}
          </ol>
        </div>
      </Reveal>
    </Section>
  );
}

/* ── 02 Pesquisa ─────────────────────────────────────────────────── */
export function BkResearch() {
  const { t } = useLocale();
  const c = t.binamik.research;
  const icons = [Users, Briefcase];
  return (
    <Section id="pesquisa" label={c.ariaLabel}>
      <Heading eyebrow={c.eyebrow} title={c.title} description={c.description} role="joint" />
      <Reveal className="mt-8 flex flex-wrap gap-2">
        {c.methods.map((m) => (
          <span key={m} className="rounded-full border px-3.5 py-1.5 text-sm" style={{ borderColor: BK.line, color: BK.text }}>{m}</span>
        ))}
      </Reveal>
      <div className="mt-12 grid gap-5 md:grid-cols-2">
        {c.groups.map((g, gi) => {
          const Icon = icons[gi];
          return (
            <Reveal key={g.title} delay={gi * 0.08}>
              <div className="h-full rounded-2xl border p-6 md:p-8" style={{ borderColor: BK.line, background: BK.card }}>
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full" style={{ background: `${BK.teal}22`, color: BK.teal }}><Icon className="h-5 w-5" aria-hidden="true" /></span>
                  <h3 className="font-display text-xl font-semibold">{g.title}</h3>
                </div>
                <ul className="mt-5 flex flex-col gap-3">
                  {g.items.map((it, i) => {
                    const key = gi === 1 && i === g.items.length - 1;
                    return (
                      <li key={it} className="flex gap-3 text-[15px] leading-relaxed" style={{ color: key ? BK.text : BK.muted }}>
                        {key ? <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" style={{ color: BK.amber }} aria-hidden="true" /> : <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: BK.teal }} aria-hidden="true" />}
                        <span className={key ? "font-semibold" : ""}>{it}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </Reveal>
          );
        })}
      </div>
      <div className="mt-14 grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:items-start">
        <Shot name="roteiro-facil-vs-xpert" alt={c.compareAlt} caption={c.compareCaption} />
        <Shot name="arquitetura" alt={c.boardAlt} caption={c.boardCaption} />
      </div>
    </Section>
  );
}

/* ── 03 O coração do Xpert ───────────────────────────────────────── */
export function BkXpert() {
  const { t } = useLocale();
  const c = t.binamik.xpert;
  return (
    <Section id="xpert" label={c.ariaLabel} tint>
      <Heading eyebrow={c.eyebrow} title={c.title} description={c.description} role="joint" />
      <div className="mx-auto mt-6 max-w-3xl">
        <ArticleFigure src={`${ASSET}/xpert-roteiro.svg`} alt={c.figureAlt} caption={c.figureCaption} width={720} height={760} />
      </div>
      <Reveal className="mx-auto max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: BK.teal }}>{c.testsTitle}</p>
        <ul className="mt-4 grid gap-3">
          {c.tests.map((x) => (
            <li key={x} className="flex gap-3 text-base leading-relaxed" style={{ color: BK.text }}>
              <Check className="mt-1 h-4 w-4 shrink-0" style={{ color: BK.teal }} aria-hidden="true" />
              {x}
            </li>
          ))}
        </ul>
      </Reveal>
      <div className="mt-14 grid gap-6 md:grid-cols-2">
        <Shot name="xpert-loja-roteiro" alt={c.storeAlt} />
        <Shot name="xpert-cards-alertas" alt={c.cardsAlt} />
      </div>

    </Section>
  );
}

/* ── 04 Alerta de idade: os 4 momentos acendem em sequência ─────── */
export function BkAlert() {
  const { t } = useLocale();
  const a = t.binamik.xpert.alert;
  const reduce = useReducedMotion();
  return (
    <section id="alerta" aria-label={a.eyebrow} className="relative scroll-mt-28 py-24 md:py-32" style={{ background: `linear-gradient(180deg, ${BK.amber}12, ${BK.bg} 75%)` }}>
      <div className="container">
        <div className="flex max-w-3xl flex-col gap-5">
          <div className="flex flex-wrap items-center gap-3">
            <Eyebrow color={BK.amber}>{a.eyebrow}</Eyebrow>
            <RoleTag role="joint" />
          </div>
          <BlurTitle text={a.title} className="font-display text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl" />
          <Reveal delay={0.1}><p className="max-w-2xl text-base leading-relaxed md:text-lg" style={{ color: BK.muted }}>{a.body}</p></Reveal>
        </div>
        <ol className="relative mt-14 grid gap-4 md:grid-cols-4">
            <motion.span
              aria-hidden="true"
              className="absolute left-[12.5%] right-[12.5%] top-[22px] hidden h-0.5 origin-left md:block"
              style={{ background: BK.amber }}
              initial={reduce ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 1.4, ease: [0.65, 0, 0.35, 1] }}
            />
            {a.steps.map((s, i) => (
              <motion.li
                key={s}
                className="relative flex flex-col items-start gap-3 md:items-center md:text-center"
                initial={reduce ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: 0.25 + i * 0.32, ease }}
              >
                <span className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full font-display text-sm font-semibold" style={{ background: BK.amber, color: BK.bg }}>0{i + 1}</span>
                <span className="text-[15px] font-medium" style={{ color: BK.text }}>{s}</span>
                <span className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold" style={{ borderColor: `${BK.amber}88`, color: BK.amber, background: `${BK.amber}14` }}>
                  <TriangleAlert className="h-3.5 w-3.5" aria-hidden="true" /> {a.badge}
                </span>
              </motion.li>
            ))}
          </ol>
      </div>
    </section>
  );
}

/* ── 05 Orb ──────────────────────────────────────────────────────── */
/* Vídeo do mapa de vagas: toca só quando está na tela e nunca com movimento reduzido
   (o HTML do servidor sai sem autoplay; quem decide é o navegador, depois de montar). */
function MapVideo({ alt }: { alt: string }) {
  const { t } = useLocale();
  const ref = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return; // parado; o botão toca se a pessoa quiser
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !userPaused.current) v.play().catch(() => {});
      else if (!e.isIntersecting) v.pause();
    }, { threshold: 0.3 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  // WCAG 2.2.2: o que se move sozinho por mais de 5 s precisa de um jeito de pausar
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
  return (
    <div className="relative">
    <video
      onPlay={() => setPlaying(true)}
      onPause={() => setPlaying(false)}
      ref={ref}
      className="block h-auto w-full"
      src={`${ASSET}/orb-mapa-vagas.mp4`}
      poster={`${ASSET}/orb-mapa-vagas-poster.webp`}
      width={1194}
      height={830}
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={alt}
    />
    <button
      type="button"
      onClick={toggle}
      aria-label={playing ? t.binamik.video.pause : t.binamik.video.play}
      className="absolute bottom-3 right-3 inline-flex h-11 items-center gap-2 rounded-full border border-black/10 bg-white/90 px-4 text-[13px] font-semibold text-[#061417] shadow-md backdrop-blur transition hover:bg-white active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3FD6C8]"
    >
      {playing ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
      {playing ? t.binamik.video.pause : t.binamik.video.play}
    </button>
    </div>
  );
}

export function BkOrb() {
  const { t } = useLocale();
  const c = t.binamik.orb;
  return (
    <Section id="orb" label={c.ariaLabel}>
      <Heading eyebrow={c.eyebrow} title={c.title} description={c.intro} role="mine" />
      <div className="mt-14 grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
        <Reveal>
          <div className="overflow-hidden rounded-2xl border bg-white shadow-[0_40px_90px_-50px_rgba(139,124,255,0.55)]" style={{ borderColor: BK.line }}>
            <MapVideo alt={c.mapAlt} />
          </div>
        </Reveal>
        <div className="flex flex-col gap-5">
          <Reveal><h3 className="font-display text-3xl font-semibold">{c.mapTitle}</h3></Reveal>
          <Reveal delay={0.06}><p className="text-base leading-relaxed md:text-lg" style={{ color: BK.muted }}>{c.mapBody}</p></Reveal>
          <Reveal delay={0.12}>
            <div className="rounded-2xl border p-6" style={{ borderColor: `${BK.purple}55`, background: `${BK.purple}12` }}>
              <Stat {...c.mapStat} big />
            </div>
          </Reveal>
        </div>
      </div>
      <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:items-center">
        <div className="flex flex-col gap-5">
          {c.items.map((it, i) => (
            <Reveal key={it.title} delay={i * 0.08}>
              <div className="rounded-2xl border p-6" style={{ borderColor: BK.line, background: BK.card }}>
                <h3 className="font-display text-xl font-semibold">{it.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed" style={{ color: BK.muted }}>{it.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Shot name="orb-reservas-faturas" alt={c.tablesAlt} />
      </div>
    </Section>
  );
}

/* ── 05 Design system ────────────────────────────────────────────── */
export function BkSystem() {
  const { t } = useLocale();
  const c = t.binamik.system;
  return (
    <Section id="sistema" label={c.ariaLabel} tint>
      <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <div>
          <Heading eyebrow={c.eyebrow} title={c.title} description={c.body} role="mine" />
          <div className="mt-8 grid gap-3">
            {c.points.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.06}>
                <div className="flex gap-4 rounded-2xl border p-5" style={{ borderColor: BK.line, background: BK.card }}>
                  <span className="font-display text-sm font-semibold" style={{ color: BK.teal }}>0{i + 1}</span>
                  <div>
                    <h3 className="font-semibold">{p.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed" style={{ color: BK.muted }}>{p.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <Shot name="white-label" alt={c.imageAlt} />
      </div>
    </Section>
  );
}

/* ── 06 Plataforma ───────────────────────────────────────────────── */
export function BkPlatform() {
  const { t } = useLocale();
  const c = t.binamik.platform;
  return (
    <Section id="plataforma" label={c.ariaLabel}>
      <Heading eyebrow={c.eyebrow} title={c.title} description={c.description} role="joint" />
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {c.items.map((it, i) => (
          <Reveal key={it.title} delay={i * 0.06}>
            <div className="h-full rounded-2xl border p-6" style={{ borderColor: BK.line, background: BK.card }}>
              <h3 className="font-display text-lg font-semibold">{it.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed" style={{ color: BK.muted }}>{it.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {c.images.map((im) => <Shot key={im.src} name={im.src} alt={im.alt} />)}
      </div>
      <Shot name="fluxos" alt={c.flowsAlt} className="mt-6" />
    </Section>
  );
}

/* ── 07 Resultado: cada número com um gesto que mostra o que ele significa ── */
function GrowthViz({ before, after }: { before: string; after: string }) {
  const reduce = useReducedMotion();
  const bar = (h: number, color: string, delay: number, label: string) => (
    <div className="flex flex-1 flex-col items-center gap-2">
      <div className="flex h-28 w-full items-end">
        <motion.div
          className="w-full rounded-t-lg"
          style={{ height: `${h}%`, background: color, transformOrigin: "bottom" }}
          initial={reduce ? false : { scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.9, delay, ease }}
        />
      </div>
      <span className="text-xs" style={{ color: BK.muted }}>{label}</span>
    </div>
  );
  return <div aria-hidden="true" className="flex gap-4">{bar(100 / 1.22, "rgba(236,251,248,0.22)", 0, before)}{bar(100, BK.teal, 0.25, after)}</div>;
}

function TicketsViz() {
  const reduce = useReducedMotion();
  return (
    <div aria-hidden="true" className="grid h-28 grid-cols-5 content-center gap-2">
      {Array.from({ length: 10 }).map((_, i) => {
        const gone = i >= 7;
        return (
          <motion.span
            key={i}
            className="relative h-9 rounded-md border"
            style={{ borderColor: BK.line, background: "rgba(236,251,248,0.08)" }}
            initial={reduce ? false : { opacity: 1 }}
            whileInView={gone ? { opacity: 0.12, scale: 0.85 } : { opacity: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: gone ? 0.6 + (i - 7) * 0.18 : 0, ease }}
          >
            <span className="absolute left-2 right-3 top-2.5 h-1 rounded" style={{ background: "rgba(236,251,248,0.25)" }} />
            <span className="absolute left-2 right-6 top-5 h-1 rounded" style={{ background: "rgba(236,251,248,0.15)" }} />
          </motion.span>
        );
      })}
    </div>
  );
}

function TimerViz({ before, after }: { before: string; after: string }) {
  const reduce = useReducedMotion();
  const row = (w: number, color: string, delay: number, label: string) => (
    <div className="flex items-center gap-3">
      <span className="w-14 text-xs" style={{ color: BK.muted }}>{label}</span>
      <div className="h-3 flex-1 overflow-hidden rounded-full" style={{ background: "rgba(236,251,248,0.08)" }}>
        <motion.div
          className="h-full rounded-full"
          style={{ width: `${w}%`, background: color, transformOrigin: "left" }}
          initial={reduce ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 1, delay, ease }}
        />
      </div>
    </div>
  );
  return (
    <div aria-hidden="true" className="flex h-28 flex-col justify-center gap-4">
      {row(100, "rgba(236,251,248,0.28)", 0, before)}
      {row(54, BK.purple, 0.3, after)}
      <div className="flex gap-1.5 pl-[68px]">
        {Array.from({ length: 8 }).map((_, i) => (
          <motion.span key={i} className="h-2.5 w-2.5 rounded-full" style={{ background: BK.purple }} initial={reduce ? false : { opacity: 0, y: 6 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.8 + i * 0.06 }} />
        ))}
      </div>
    </div>
  );
}

function SystemViz({ grid }: { grid: string }) {
  const reduce = useReducedMotion();
  const from = [[-40, -26], [30, -34], [-16, 30], [44, 20], [-48, 8], [22, -8]];
  return (
    <div aria-hidden="true" className="flex h-28 items-center gap-4">
      <div className="grid flex-1 grid-cols-3 gap-2 rounded-xl border p-2" style={{ borderColor: `${BK.teal}55` }}>
        {from.map(([x, y], i) => (
          <motion.span
            key={i}
            className={`h-8 rounded-md ${i % 3 === 0 ? "col-span-1" : ""}`}
            style={{ background: i % 2 ? `${BK.teal}55` : "rgba(236,251,248,0.16)" }}
            initial={reduce ? false : { x, y, rotate: x / 4, opacity: 0.4 }}
            whileInView={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, delay: i * 0.07, ease }}
          />
        ))}
      </div>
      <span className="rounded-full px-3 py-1 text-xs font-semibold" style={{ background: BK.teal, color: BK.bg }}>{grid}</span>
    </div>
  );
}

export function BkResults() {
  const { t } = useLocale();
  const c = t.binamik.results;
  return (
    <Section id="resultado" label={c.ariaLabel} tint>
      <Heading eyebrow={c.eyebrow} title={c.title} role="project" />
      <div className="mt-12 grid gap-5 md:grid-cols-2">
        {c.cards.map((card, i) => (
          <Reveal key={card.label} delay={i * 0.06}>
            <div className="flex h-full flex-col gap-6 rounded-3xl border p-6 md:p-8" style={{ borderColor: BK.line, background: BK.card }}>
              {card.kind === "growth" && <GrowthViz before={card.before!} after={card.after!} />}
              {card.kind === "tickets" && <TicketsViz />}
              {card.kind === "timer" && <TimerViz before={card.before!} after={card.after!} />}
              {card.kind === "system" && <SystemViz grid={card.grid!} />}
              {card.value !== undefined ? (
                <Stat value={card.value} prefix={card.prefix!} suffix={card.suffix!} label={card.label} context={card.context} />
              ) : (
                <div className="flex flex-col gap-1">
                  <span className="font-display text-4xl font-semibold tracking-tight md:text-5xl">{card.label}</span>
                  <span className="text-xs leading-snug" style={{ color: BK.muted }}>{card.context}</span>
                </div>
              )}
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function BkLearning() {
  const { t } = useLocale();
  const c = t.binamik.learning;
  return (
    <Section label={c.ariaLabel}>
      <div className="mx-auto max-w-3xl text-center">
        <Eyebrow>{c.eyebrow}</Eyebrow>
        <BlurTitle text={c.title} className="mt-4 font-display text-3xl font-semibold leading-tight md:text-5xl" />
        <Reveal delay={0.1}><p className="mt-6 text-lg leading-relaxed md:text-xl" style={{ color: BK.muted }}>{c.body}</p></Reveal>
      </div>
    </Section>
  );
}

/* ── Barra de capítulos: aparece depois do topo, mostra onde a pessoa está e quanto falta ── */
export function BkChapters() {
  const { t } = useLocale();
  const c = t.binamik.chapters;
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

  // mantém o capítulo ativo visível na faixa (celular)
  useEffect(() => {
    const el = track.current?.querySelector<HTMLElement>(`[data-id="${active}"]`);
    if (el && track.current) track.current.scrollTo({ left: el.offsetLeft - 16, behavior: reduce ? "auto" : "smooth" });
  }, [active, reduce]);

  return (
    <nav
      aria-label={c.navLabel}
      className={`fixed inset-x-0 top-14 z-20 border-b backdrop-blur-xl transition-[opacity,transform] duration-300 md:top-16 ${show ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0"}`}
      style={{ background: "rgba(6,20,23,0.82)", borderColor: BK.line }}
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
              className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full px-3.5 text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3FD6C8]"
              style={{ color: on ? BK.bg : BK.muted, background: on ? BK.teal : "transparent" }}
            >
              <span className="font-mono text-[11px] opacity-70">0{i + 1}</span>
              {it.label}
            </a>
          );
        })}
      </div>
      <motion.div aria-hidden="true" className="h-[2px] origin-left" style={{ scaleX: reduce ? scrollYProgress : progress, background: BK.teal }} />
    </nav>
  );
}
