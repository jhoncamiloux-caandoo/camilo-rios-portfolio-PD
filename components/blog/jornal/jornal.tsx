"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { BookOpen, Compass, Languages, PenLine } from "lucide-react";
import s from "./jornal.module.css";

export type JPost = { slug: string; title: string; description: string; date: string; category: string; cover?: string; thumb?: string; summary?: string };
export type JSeries = { id: string; title: string; intro: string; items: JPost[] };

const fmt = (d: string, month: "long" | "short" | "2-digit" = "short") =>
  new Date(d + "T12:00:00").toLocaleDateString("pt-BR", month === "2-digit" ? { day: "2-digit", month: "2-digit" } : { day: "2-digit", month, year: "numeric" });
const v = (o: Record<string, string | number>) => o as CSSProperties;
const PAGE = 9;

/* ==================================================================
   Motor da página (um useEffect):
   - [data-reveal] [data-words] [data-fx] ganham data-in quando entram na tela;
   - o carimbo faz o bilhete [data-thud] da mesma zona tremer quando bate;
   - [data-scroll="read"] recebe --p enquanto atravessa a tela (texto que acende);
   - [data-scroll="hero"] recebe --p enquanto a capa sai (recortes se espalham);
   - a fita do topo mostra quanto da edição já foi lido.
   Com "reduzir movimento", tudo aparece pronto. ================== */
function useEditorialMotion(root: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.dataset.ready = "1";

    const SEL = "[data-reveal],[data-words],[data-fx]";
    const show = (n: HTMLElement) => {
      if (n.dataset.in) return;
      n.dataset.in = "1";
      if (n.dataset.reveal === "stamp" && !reduce) {
        const target = n.closest("[data-thud-zone]")?.querySelector<HTMLElement>("[data-thud]");
        const delay = 380 + (parseFloat(n.style.getPropertyValue("--d")) || 0) * 110;
        if (target) setTimeout(() => { target.dataset.thudding = "1"; setTimeout(() => delete target.dataset.thudding, 450); }, delay);
      }
    };
    const io = reduce ? null : new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { io!.unobserve(e.target); show(e.target as HTMLElement); } }),
      { rootMargin: "0px 0px -10% 0px", threshold: 0.12 },
    );
    const watch = (scope: ParentNode) => scope.querySelectorAll<HTMLElement>(SEL).forEach((n) => (io ? io.observe(n) : show(n)));
    watch(el);
    const mo = new MutationObserver((ms) => ms.forEach((m) => m.addedNodes.forEach((n) => {
      if (!(n instanceof HTMLElement)) return;
      if (n.matches(SEL)) { if (io) io.observe(n); else show(n); }
      watch(n);
    })));
    mo.observe(el, { childList: true, subtree: true });

    /* pausa as animações contínuas das seções fora da tela */
    const pio = new IntersectionObserver((es) => es.forEach((e) => ((e.target as HTMLElement).dataset.off = e.isIntersecting ? "" : "1")), { rootMargin: "200px 0px" });
    el.querySelectorAll<HTMLElement>("[data-pause]").forEach((n) => pio.observe(n));

    const scrolls = Array.from(el.querySelectorAll<HTMLElement>("[data-scroll]"));
    const bar = el.querySelector<HTMLElement>("[data-progress]");
    let ticking = false;
    const frame = () => {
      ticking = false;
      const vh = window.innerHeight;
      for (const n of scrolls) {
        const r = n.getBoundingClientRect();
        const p = n.dataset.scroll === "hero"
          ? -r.top / (r.height || 1)
          : (vh * 0.88 - r.top) / (vh * 0.5 + r.height * 0.5); // acende do pé da tela até o meio
        n.style.setProperty("--p", (reduce ? 1 : Math.min(1, Math.max(0, p))).toFixed(4));
      }
      if (bar) {
        const max = document.documentElement.scrollHeight - vh;
        bar.style.setProperty("--read", (max > 0 ? window.scrollY / max : 0).toFixed(4));
      }
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
    frame();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      io?.disconnect(); mo.disconnect(); pio.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [root]);
}

/* ------------------------- efeitos de tipografia ------------------------- */

/* Título que bate palavra por palavra: maior, torta, assentando com mola. */
function Words({ text, className = "" }: { text: string; className?: string }) {
  return (
    <span className={className}>
      <span className={s.sr}>{text}</span>
      <span aria-hidden="true" data-words="">
        {text.split(" ").map((w, i) => (
          <span key={i}><span className={s.w} style={v({ "--wi": i, "--wr": `${i % 2 ? 4 : -4}deg` })}>{w}</span>{" "}</span>
        ))}
      </span>
    </span>
  );
}

/* Texto que acende com a leitura: cada palavra sai do cinza conforme o scroll.
   Palavras entre *asteriscos* são as palavras-chave: acendem em roxo e ganham marca-texto. */
function ReadWords({ text, className = "" }: { text: string; className?: string }) {
  const words = text.split(" ");
  return (
    <p className={`${s.read} ${className}`} data-scroll="read" style={v({ "--n": words.length })}>
      <span className={s.sr}>{text.replace(/\*/g, "")}</span>
      <span aria-hidden="true">
        {words.map((w, i) => {
          const key = w.startsWith("*");
          const clean = w.replace(/\*/g, "");
          return <span key={i}><span className={key ? `${s.rw} ${s.rwKey}` : s.rw} style={v({ "--i": i })}>{clean}</span>{" "}</span>;
        })}
      </span>
    </p>
  );
}

/* Marca-texto que passa por cima quando o trecho aparece. */
const Mark = ({ children, d = 0 }: { children: ReactNode; d?: number }) => (
  <mark className={s.mark} data-fx="" style={v({ "--md": `${d}s` })}>{children}</mark>
);
/* Sublinhado de caneta, desenhado na hora. */
const Pen = ({ children, d = 0 }: { children: ReactNode; d?: number }) => (
  <span className={s.pen} data-fx="" style={v({ "--md": `${d}s` })}>
    {children}
    <svg aria-hidden="true" viewBox="0 0 100 10" preserveAspectRatio="none"><path pathLength={1} d="M1 7.5C18 4 34 8.5 52 5.5S84 3.5 99 6" /></svg>
  </span>
);
/* Círculo de caneta em volta de uma palavra. */
const Circle = ({ children, d = 0 }: { children: ReactNode; d?: number }) => (
  <span className={s.circle} data-fx="" style={v({ "--md": `${d}s` })}>
    {children}
    <svg aria-hidden="true" viewBox="0 0 100 40" preserveAspectRatio="none"><path pathLength={1} d="M58 4C84 4 98 12 96 22C94 33 64 38 42 37C16 36 2 28 4 18C6 8 30 2 62 5" /></svg>
  </span>
);
/* Riscado e corrigido: a caneta risca a palavra e escreve a certa por cima. */
const Strike = ({ from, to, d = 0 }: { from: string; to: string; d?: number }) => (
  <span className={s.strike} data-fx="" style={v({ "--md": `${d}s` })}>
    <del>{from}</del>
    <ins>{to}</ins>
  </span>
);
/* Bilhete datilografado: o texto sai letra por letra com cursor piscando. */
const Typed = ({ text }: { text: string }) => (
  <span className={s.typed} data-fx="" style={v({ "--n": text.length })}>
    <span className={s.sr}>{text}</span>
    <span aria-hidden="true" className={s.typedText}>{text}</span>
  </span>
);
const Tape = ({ className = "" }: { className?: string }) => <span aria-hidden="true" className={`${s.tape} ${className}`} />;

function Thumb({ p, big = false }: { p: JPost; big?: boolean }) {
  const src = big ? p.cover ?? p.thumb : p.thumb;
  if (!src) return <span aria-hidden="true" className={s.thumbEmpty} />;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} width={big ? 1600 : 800} height={big ? 900 : 450} loading={big ? "eager" : "lazy"} decoding="async" alt="" />;
}

/* Recorte de jornal feito em CSS: manchete curta, colunas de texto falsas, borda rasgada. */
const Clipping = ({ word, className }: { word: string; className: string }) => (
  <div className={`${s.clipping} ${className}`} aria-hidden="true">
    <div className={s.flut}>
      <div className={s.clippingPaper}>
        <span className={s.clippingWord}>{word}</span>
        <span className={s.clippingCols} />
      </div>
    </div>
  </div>
);

/* ================================================================== */
export function Jornal({ posts, series, categories }: { posts: JPost[]; series: JSeries[]; categories: string[] }) {
  const ref = useRef<HTMLElement>(null);
  useEditorialMotion(ref);
  const [cat, setCat] = useState<string | null>(null);
  const [limit, setLimit] = useState(PAGE);
  const lead = posts[0];
  const pool = useMemo(() => (cat ? posts.filter((p) => p.category === cat) : posts.slice(1)), [cat, posts]);
  const shown = pool.slice(0, limit);
  const chapters = series.reduce((n, se) => n + se.items.length, 0);
  const first = series[0]?.items[0];
  const quoted = posts.find((p) => p.summary) ?? lead;
  const year = lead.date.slice(0, 4);

  return (
    <main ref={ref} className={s.page}>
      <a href="#manchete" className={s.skip}>Pular para a manchete</a>
      <div className={s.progress} data-progress="" aria-hidden="true"><span /></div>

      {/* ======================= 1. CAPA ======================= */}
      <header className={s.hero} data-scroll="hero" data-pause="">
        <div className={s.wrap}>
          <div className={s.heroGrid}>
            <div className={s.heroCopy}>
              <p className={s.heroTag} data-reveal="left"><span>O Diário do Produto</span> · com Jhon Camilo Rios</p>
              <h1 className={s.heroTitle}>
                <Words text={`${year}:`} className={s.heroYear} />
                <Words text="design de produto, UX e IA explicados com exemplo." className={s.heroHead} />
              </h1>
              <p className={s.heroDeck} data-reveal="up" style={v({ "--d": 6 })}>Depois você decide o que aplicar.</p>
              <p className={s.heroBody} data-reveal="up" style={v({ "--d": 7 })}>
                Artigos de <b>Jhon Camilo Rios</b>, product designer, organizados em <b>{series.length} cadernos</b> para ler em ordem, <Pen d={1.6}>do problema até a decisão</Pen>.
              </p>
            </div>

            <div className={s.heroArt}>
              <figure className={s.cutout} data-reveal="pop" style={v({ "--d": 3 })}>
                <Thumb p={lead} big />
                <figcaption>{lead.category}</figcaption>
              </figure>
              <Clipping word="IA" className={s.c1} />
              <Clipping word="Métricas" className={s.c2} />
              <Clipping word="Design System" className={s.c3} />
              <Clipping word="UX" className={s.c4} />
            </div>
          </div>
        </div>
        <div className={s.heroBar}>
          <div className={`${s.wrap} ${s.heroBarIn}`}>
            <div>
              <p className={s.heroDate}>Edição de {fmt(lead.date, "2-digit")} · {posts.length} matérias</p>
              <p className={s.heroMeta}>Product Design <b>·</b> UX <b>·</b> Growth <b>·</b> IA</p>
            </div>
            <a href="#manchete" className={s.btn}>Ler a manchete <span aria-hidden="true">›</span></a>
          </div>
        </div>
      </header>

      {/* ======================= 2. CARTA DO EDITOR ======================= */}
      <section className={s.carta} aria-label="Carta do editor">
        <div className={s.wrap}>
          <div className={s.cartaRow}>
            <span className={s.seal} data-reveal="spin" aria-hidden="true"><PenLine /></span>
            <p className={`${s.note} ${s.noteTitle}`} data-reveal="drop"><Typed text="Vou ser direto com você." /></p>
          </div>
          <div className={`${s.cartaRow} ${s.cartaRowCard}`}>
            <div className={`${s.note} ${s.noteCard}`} data-reveal="drop" style={v({ "--d": 1 })}>
              <p>Este não é um blog de <Strike from="posts soltos" to="capítulos" d={0.5} />. São <b>{posts.length} matérias</b> distribuídas em <Circle d={1.2}>{series.length} cadernos</Circle>, somando {chapters} capítulos.</p>
              <p>Cada caderno segue um raciocínio. <Mark d={1.6}>Cada capítulo prepara o próximo</Mark>, e o fim de cada artigo mostra onde você está na série.</p>
            </div>
            <span className={s.bubble} data-reveal="pop" style={v({ "--d": 3 })} aria-hidden="true"><BookOpen /></span>
          </div>
        </div>
      </section>

      {/* ======================= 3. FAIXA: A FRASE ======================= */}
      <section className={s.band} aria-label="Leia em ordem" data-pause="">
        <div className={s.wrap}>
          <p className={s.bandKicker} data-reveal="up">Isso tem um nome.</p>
          <h2 className={s.bandTitle}><Words text="Leia em ordem." /></h2>
        </div>
        <div className={s.strip} aria-hidden="true">
          <div className={s.stripRun}>
            {[...posts.slice(0, 12), ...posts.slice(0, 12)].map((p, i) => (
              <span key={i} className={s.stripItem}><Thumb p={p} /></span>
            ))}
          </div>
        </div>
      </section>

      {/* ======================= 4. TEXTO QUE ACENDE ======================= */}
      <section className={s.manifesto} aria-label="Como ler">
        <div className={s.wrap}>
          <ReadWords text="Quando você lê na ordem, o raciocínio fecha: primeiro o *problema*, depois o *método*, por fim a *decisão* no produto. Fora de ordem, cada artigo ainda funciona sozinho. Em ordem, eles viram um *curso*." />
        </div>
      </section>

      {/* ======================= 5. MANCHETE ======================= */}
      <section id="manchete" className={s.lead} aria-labelledby="manchete-titulo">
        <div className={s.wrap}>
          <div className={s.leadGrid} data-thud-zone="">
            <div className={`${s.note} ${s.leadCard}`} data-reveal="drop">
              <p className={s.kicker}>Manchete · {lead.category} · {fmt(lead.date)}</p>
              <h2 id="manchete-titulo" className={s.leadTitle}><Link href={`/blog/${lead.slug}`}>{lead.title}</Link></h2>
              <p className={s.leadDesc}>{lead.description}</p>
            </div>
            <figure className={s.polaroid} data-reveal="drop" style={v({ "--d": 2 })}>
              <Tape className={s.tapeTop} />
              <Thumb p={lead} big />
            </figure>
            <div className={s.leadHand}>
              <p className={`${s.note} ${s.noteHand}`} data-reveal="drop" data-thud="" style={v({ "--d": 3 })}>
                Se for ler uma só hoje, <Pen d={0.8}>comece por esta.</Pen> É a matéria mais recente da edição.
              </p>
              <span className={s.stamp} data-reveal="stamp" style={v({ "--d": 5 })} aria-hidden="true">Manchete</span>
            </div>
          </div>
          <div className={s.leadCta}>
            <p className={s.label} data-reveal="up"><Words text="Depois, leia na ordem que quiser." /></p>
            <Link href={`/blog/${lead.slug}`} className={s.btn} data-reveal="up" style={v({ "--d": 3 })}>Ler a matéria completa <span aria-hidden="true">›</span></Link>
          </div>
        </div>
      </section>

      {/* ======================= 6. CADERNOS (ingressos) ======================= */}
      <section className={s.cadernos} aria-labelledby="cadernos-titulo">
        <div className={s.wrap}>
          <h2 id="cadernos-titulo" className={s.secTitle}><Words text={`${series.length} cadernos · ${chapters} capítulos`} /></h2>
          <ol className={s.tickets}>
            {series.map((se, i) => (
              <li key={se.id} className={`${s.ticket} ${i % 4 === 0 || i % 4 === 3 ? s.ticketDark : ""}`} data-reveal="drop" style={v({ "--d": i % 2 })}>
                <p className={s.ticketLabel}>Caderno {String(i + 1).padStart(2, "0")}</p>
                <h3 className={s.ticketTitle}><Link href={`/blog/${se.items[0].slug}`}>{se.title}</Link></h3>
                <p className={s.ticketIntro}>{se.intro}</p>
                <div className={s.perf} aria-hidden="true" />
                <ol className={s.checks}>
                  {se.items.slice(0, 4).map((p, j) => (
                    <li key={p.slug} style={v({ "--ci": j })}><Link href={`/blog/${p.slug}`}>{p.title}</Link></li>
                  ))}
                </ol>
                {se.items.length > 4 && <p className={s.ticketMore}>+ {se.items.length - 4} capítulos no caderno</p>}
                <Link href={`/blog/${se.items[0].slug}`} className={`${s.btn} ${s.btnTicket}`}>Começar pelo capítulo 1 <span aria-hidden="true">›</span></Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ======================= 7. PERGUNTAS ======================= */}
      <section className={s.faq} aria-labelledby="faq-titulo" data-pause="">
        <div className={s.wrap}>
          <h2 id="faq-titulo" className={s.faqTitle}><Words text="Antes que você pergunte" /></h2>
          <dl className={s.faqList}>
            {[
              { icon: <Compass />, q: "Por onde eu começo?", a: <>Pela manchete, se quiser o assunto mais recente. Ou pelo <b>capítulo 1 de qualquer caderno</b>, se quiser um raciocínio completo.</> },
              { icon: <BookOpen />, q: "Preciso ler tudo em ordem?", a: <>Não. Cada artigo funciona sozinho. Mas <b>em ordem o caderno vira um curso</b>, e o fim de cada artigo mostra qual é o próximo.</> },
              { icon: <Languages />, q: "Tem em inglês e espanhol?", a: <>Tem. Os artigos mudam de idioma pela <b>bandeira no topo da página</b>, incluindo os textos das animações.</> },
              { icon: <PenLine />, q: "Quem escreve?", a: <><b>Jhon Camilo Rios</b>, product designer. Os cases do portfólio mostram onde esses métodos foram usados.</> },
            ].map((f, i) => (
              <div key={f.q} className={s.faqItem} data-reveal="left" style={v({ "--d": i })}>
                <span className={s.faqIcon} style={v({ "--fi": i })} aria-hidden="true">{f.icon}</span>
                <dt>{f.q}</dt>
                <dd>{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ======================= 8. FAIXA 2 ======================= */}
      <section className={s.band2} aria-label="Princípio">
        <div className={s.wrap}>
          <h2 className={s.band2Title}><Words text="Cada capítulo prepara o próximo." /></h2>
        </div>
      </section>

      {/* ======================= 9. TODAS AS MATÉRIAS ======================= */}
      <section className={s.index} aria-labelledby="indice-titulo">
        <div className={s.wrap}>
          <div className={s.indexHead}>
            <h2 id="indice-titulo" className={s.secTitleInk}><Words text="Todas as matérias" /></h2>
            <p className={s.count} aria-live="polite">{pool.length} matérias {cat ? `em ${cat}` : "nesta edição"}</p>
          </div>
          <div className={s.filters} role="group" aria-label="Filtrar por editoria">
            {[null, ...categories].map((c) => (
              <button key={c ?? "all"} type="button" aria-pressed={cat === c} className={s.chip} onClick={() => { setCat(c); setLimit(PAGE); }}>
                {c ?? "Todas"}
              </button>
            ))}
          </div>
          <ul key={cat ?? "all"} className={s.cards}>
            {shown.map((p, i) => (
              <li key={p.slug} className={s.cardCell} data-reveal="drop" style={v({ "--d": i % 3 })}>
                <Link href={`/blog/${p.slug}`} className={`${s.note} ${s.card}`}>
                  <span className={s.cardPhoto}><Thumb p={p} /></span>
                  <span className={s.cardMeta}>{p.category} · {fmt(p.date)}</span>
                  <span className={s.cardTitle}><span className={s.hoverMark}>{p.title}</span></span>
                  <span className={s.cardDesc}>{p.description}</span>
                  <span className={s.cardRead}>Ler a matéria <span aria-hidden="true">›</span></span>
                </Link>
              </li>
            ))}
          </ul>
          {shown.length < pool.length && (
            <button type="button" className={`${s.btn} ${s.btnGhost}`} onClick={() => setLimit((n) => n + PAGE)}>
              Mais matérias ({pool.length - shown.length})
            </button>
          )}

          {quoted.summary && (
            <figure className={s.quote} data-reveal="up">
              <blockquote><Words text={`“${quoted.summary}”`} /></blockquote>
              <figcaption>Do artigo <Link href={`/blog/${quoted.slug}`}>{quoted.title}</Link></figcaption>
            </figure>
          )}
        </div>
      </section>

      {/* ======================= 10. FECHAMENTO ======================= */}
      <section className={s.final} aria-label="Fechamento">
        <div className={`${s.wrap} ${s.finalIn}`}>
          <p className={s.finalTitle} data-reveal="up">Comece por um caderno. <span>O resto vem em ordem.</span></p>
          {first && <Link href={`/blog/${first.slug}`} className={s.btn} data-reveal="up" style={v({ "--d": 2 })}>Começar pelo caderno 01 <span aria-hidden="true">›</span></Link>}
        </div>
        <div className={`${s.wrap} ${s.foot}`}>
          <span>© {year} Jhon Camilo Rios · O Diário do Produto</span>
          <Link href="/blog">Ver o blog no formato atual</Link>
        </div>
      </section>
    </main>
  );
}
