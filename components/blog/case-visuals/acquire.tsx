"use client";

import { Fragment } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, BarChart3, CalendarCheck, Check, Lightbulb, MousePointerClick, RotateCcw, Search, Users, Video } from "lucide-react";
import { BigNumber, Reveal, ease } from "@/components/case-lp/case-primitives";
import { WhatsGlyph } from "@/components/cases/acquire/ch-09-cta-whatsapp";
import { Heatmap, LineChart } from "@/components/cases/acquire/ch-11-optimization";
import { LiteYouTube } from "@/components/cases/acquire/ch-08b-ownership";
import { useLocale } from "@/lib/i18n/locale-context";
import { Caption, Frame, ring, usePlay, useText } from "./kit";

type P = { caption?: string };
const bar = "rounded-full bg-black/[0.09]";

/* 1. O caminho inteiro: anúncio → página → conversa → vendedor. */
export function AcqPath({ caption }: P) {
  const { ref, step, pick } = usePlay(4, 1900);
  const t = useText({
    pt: { s: ["Anúncio", "Página", "Conversa", "Vendedor"], d: ["A pessoa vê a promessa.", "Entende o valor em segundos.", "Tira dúvidas com o agente de IA.", "Recebe o contato já qualificado."], ad: "Patrocinado", bot: "Qual é o segmento do seu negócio?", me: "Clínica odontológica", lead: "Novo lead qualificado", tags: ["Perfil", "Faturamento", "Necessidade"] },
    en: { s: ["Ad", "Page", "Conversation", "Salesperson"], d: ["People see the promise.", "They get the value in seconds.", "They ask the AI agent.", "Gets a lead that is already qualified."], ad: "Sponsored", bot: "What industry is your business in?", me: "Dental clinic", lead: "New qualified lead", tags: ["Profile", "Revenue", "Need"] },
    es: { s: ["Anuncio", "Página", "Conversación", "Vendedor"], d: ["La persona ve la promesa.", "Entiende el valor en segundos.", "Resuelve dudas con el agente de IA.", "Recibe el contacto ya calificado."], ad: "Publicidad", bot: "¿Cuál es el rubro de tu negocio?", me: "Clínica odontológica", lead: "Nuevo lead calificado", tags: ["Perfil", "Facturación", "Necesidad"] },
  });
  const art = [
    <div key="ad" className="flex h-full flex-col gap-2 p-3">
      <span className="text-[10px] text-white/60">{t.ad}</span>
      <span className="flex-1 rounded-lg bg-gradient-to-br from-[#622FFD] to-[#c64bff]" />
      <span className="h-6 rounded-md bg-white/15" />
    </div>,
    // eslint-disable-next-line @next/next/no-img-element
    <img key="lp" src="/lp-hero.webp" alt="" loading="lazy" decoding="async" className="h-full w-full object-cover object-left-top" />,
    <div key="chat" className="flex h-full flex-col justify-center gap-2 bg-[#0b141a] p-3 text-[11px] leading-snug">
      <span className="max-w-[88%] self-start rounded-xl rounded-tl-sm bg-[#1f2c34] px-2.5 py-2">{t.bot}</span>
      <span className="max-w-[88%] self-end rounded-xl rounded-tr-sm bg-[#005c4b] px-2.5 py-2">{t.me}</span>
    </div>,
    <div key="crm" className="flex h-full flex-col justify-center gap-2 p-3">
      <span className="text-[12px] font-semibold">{t.lead}</span>
      {t.tags.map((x) => (
        <span key={x} className="flex items-center gap-1.5 text-[11px] text-white/75">
          <Check className="h-3 w-3 text-[#A3E635]" aria-hidden="true" />
          {x}
        </span>
      ))}
    </div>,
  ];
  return (
    <Frame caption={caption}>
      <div ref={ref}>
        <div className="relative mb-6 hidden h-[3px] rounded-full bg-white/10 md:block" aria-hidden="true">
          <motion.span className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-[#622FFD] to-[#25D366]" animate={{ width: `${12.5 + step * 25}%` }} transition={{ duration: 0.9, ease }} />
          <motion.span className="absolute -top-[5px] h-[13px] w-[13px] -translate-x-1/2 rounded-full bg-white shadow-[0_0_18px_4px_rgba(139,107,255,0.8)]" animate={{ left: `${12.5 + step * 25}%` }} transition={{ duration: 0.9, ease }} />
        </div>
        <ol className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {t.s.map((s, i) => (
            <li key={s}>
              <button type="button" aria-pressed={i === step} onClick={() => pick(i)} className={`block w-full rounded-2xl text-left ${ring}`}>
                <motion.span animate={{ opacity: i === step ? 1 : 0.55, y: i === step ? -4 : 0 }} transition={{ duration: 0.5, ease }} className="block">
                  <span aria-hidden="true" className={`block h-36 overflow-hidden rounded-2xl border bg-[#17171f] transition-colors duration-500 md:h-44 ${i === step ? "border-[#8b6bff]" : "border-white/10"}`}>{art[i]}</span>
                </motion.span>
                <span className="mt-3 block font-display text-lg font-semibold"><span className="mr-2 font-mono text-xs text-[#A48BFF]">{i + 1}</span>{s}</span>
                <span className="mt-0.5 block text-sm leading-snug text-white/70">{t.d[i]}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </Frame>
  );
}

/* 2. Os quatro atritos, marcados numa página esquemática. */
export function AcqFriction({ caption }: P) {
  const { ref, step, pick } = usePlay(4, 2600);
  const c = useLocale().t.acquire.ch04;
  const lit = (i: number) => (step === i ? "outline outline-2 outline-offset-4 outline-[#F94706]" : "opacity-60");
  const pin = (i: number) => (
    <span className={`absolute -right-3 -top-3 flex h-6 w-6 items-center justify-center rounded-full font-mono text-xs font-semibold text-white transition ${step === i ? "scale-110 bg-[#C73A05]" : "bg-black/60"}`}>{i + 1}</span>
  );
  const box = "relative rounded-lg transition duration-500";
  return (
    <Frame tone="light" caption={caption}>
      <div ref={ref} className="grid grid-cols-1 items-center gap-8 md:grid-cols-[0.9fr_1.1fr] md:gap-12">
        <div aria-hidden="true" className="mx-auto flex w-full max-w-[320px] flex-col gap-5 rounded-2xl border border-black/10 bg-white p-6 shadow-[0_24px_60px_-28px_rgba(10,10,10,0.35)]">
          <div className={`${box} ${lit(1)} flex flex-col gap-1.5`}>{pin(1)}<span className={`${bar} h-2.5 w-1/2`} /><span className={`${bar} h-2.5 w-2/5`} /></div>
          <div className={`${box} ${lit(0)} flex flex-col gap-1.5`}>{pin(0)}{[100, 94, 98, 88, 96, 72].map((w, i) => <span key={i} className={`${bar} h-1.5`} style={{ width: `${w}%` }} />)}</div>
          <div className={`${box} ${lit(2)} grid grid-cols-3 gap-2`}>{pin(2)}{[0, 1, 2, 3, 4, 5].map((i) => <span key={i} className="h-10 rounded-md bg-black/[0.08]" />)}</div>
          <span className="mx-auto h-10 w-px border-l-2 border-dashed border-black/20" />
          <div className={`${box} ${lit(3)}`}>{pin(3)}<span className="block h-8 w-28 rounded-full bg-black/20" /></div>
        </div>
        <ol className="flex flex-col gap-2">
          {c.frictions.map((f, i) => (
            <li key={f}>
              <button type="button" aria-pressed={step === i} onClick={() => pick(i)} className={`flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition duration-300 ${ring} ${step === i ? "border-[#F94706]/50 bg-white shadow-sm" : "border-transparent"}`}>
                <span className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-xs font-semibold ${step === i ? "bg-[#C73A05] text-white" : "bg-black/10"}`}>{i + 1}</span>
                <span className="text-[17px] leading-snug">{f}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </Frame>
  );
}

/* 3. Descoberta: as fontes alimentam quatro perguntas. */
export function AcqDiscovery({ caption }: P) {
  const { ref, step, pick } = usePlay(5, 2200);
  const c = useLocale().t.acquire.ch05;
  const icons = [Users, Search, BarChart3, Video, Lightbulb];
  return (
    <Frame caption={caption}>
      <div ref={ref} className="grid grid-cols-1 gap-8 md:grid-cols-[1.1fr_auto_0.9fr] md:gap-6">
        <ol className="flex flex-col gap-2">
          {c.steps.map((s, i) => {
            const I = icons[i % icons.length];
            return (
              <li key={s.title}>
                <button type="button" aria-pressed={step === i} onClick={() => pick(i)} className={`flex w-full gap-4 rounded-2xl border p-4 text-left transition duration-300 ${ring} ${step === i ? "border-[#8b6bff] bg-[#622FFD]/15" : "border-white/10 bg-white/[0.03]"}`}>
                  <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${step === i ? "bg-[#622FFD]" : "bg-white/10"}`}><I className="h-5 w-5" aria-hidden="true" /></span>
                  <span>
                    <span className="block font-display text-base font-semibold">{s.title}</span>
                    <span className="mt-0.5 block text-sm leading-snug text-white/70">{s.description}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
        <div aria-hidden="true" className="flex items-center justify-center">
          <motion.span key={step} initial={{ x: -8, opacity: 0.4 }} animate={{ x: 0, opacity: 1 }} className="flex h-11 w-11 rotate-90 items-center justify-center rounded-full bg-[#622FFD] md:rotate-0"><ArrowRight className="h-5 w-5" /></motion.span>
        </div>
        <ol className="grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-1">
          {c.questions.map((q, i) => (
            <Reveal key={q} delay={i * 0.12}>
              <li className="flex h-full min-h-[84px] list-none items-center gap-4 rounded-2xl bg-white p-4 text-[#0A0A0A]">
                <span className="font-display text-3xl font-semibold text-[#622FFD]">?</span>
                <span className="text-base font-semibold leading-snug">{q}</span>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </Frame>
  );
}

/* 4. Vídeo da landing page. */
export function AcqVideo({ caption }: P) {
  const c = useLocale().t.acquire.ownership;
  return (
    <figure className="mx-[calc(50%-min(50vw-1rem,480px))] my-12 md:my-16">
      <LiteYouTube title={c.videoTitle} />
      <Caption text={caption} />
    </figure>
  );
}

/* 5. A primeira dobra real, com as decisões marcadas em cima. */
export function AcqAnnotated({ caption }: P) {
  const { ref, step, pick } = usePlay(4, 3000);
  const c = useLocale().t.acquire.ch01;
  const t = useText({
    pt: [["Benefício primeiro", "O título fala do resultado, não da tecnologia."], ["Próximo passo à vista", "O WhatsApp aparece na abertura e no topo."], ["A IA funcionando", "A conversa mostra o produto em vez de descrevê-lo."], ["Ganhos concretos", "Os números ficam perto da decisão."]],
    en: [["Benefit first", "The headline is about the result, not the technology."], ["Next step in sight", "WhatsApp shows up in the opening and in the header."], ["The AI at work", "The conversation shows the product instead of describing it."], ["Concrete gains", "The numbers sit close to the decision."]],
    es: [["Primero el beneficio", "El título habla del resultado, no de la tecnología."], ["Próximo paso a la vista", "WhatsApp aparece en la apertura y arriba."], ["La IA funcionando", "La conversación muestra el producto en lugar de describirlo."], ["Ganancias concretas", "Los números quedan cerca de la decisión."]],
  });
  const spot = [
    { left: "18%", top: "21%", width: "29%", height: "40%" },
    { left: "18.2%", top: "72.5%", width: "19%", height: "9.5%" },
    { left: "53.2%", top: "18.5%", width: "28%", height: "79%" },
    { left: "18%", top: "83.5%", width: "32%", height: "15.5%" },
  ];
  return (
    <Frame tone="light" caption={caption}>
      <div ref={ref}>
        <div className="overflow-hidden rounded-2xl border border-black/10 bg-white shadow-[0_32px_80px_-24px_rgba(10,10,10,0.3)]">
          <div aria-hidden="true" className="flex h-8 items-center gap-1.5 border-b border-black/[0.06] bg-[#F5F5F5] px-4">{["#FF5F57", "#FFBD2E", "#28C840"].map((x) => <span key={x} className="h-2.5 w-2.5 rounded-full" style={{ background: x }} />)}</div>
          <div className="relative overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/lp-hero.webp" width={1500} height={773} alt={c.imageAlt} loading="lazy" decoding="async" className="block h-auto w-full" />
            <motion.span aria-hidden="true" initial={false} animate={spot[step]} transition={{ duration: 0.7, ease }} className="absolute rounded-xl border-2 border-[#622FFD] shadow-[0_0_0_2000px_rgba(13,13,18,0.5)]" />
          </div>
        </div>
        <ol className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {t.map(([h, d], i) => (
            <li key={h}>
              <button type="button" aria-pressed={step === i} onClick={() => pick(i)} className={`h-full w-full rounded-2xl border p-4 text-left transition duration-300 ${ring} ${step === i ? "border-[#622FFD] bg-white" : "border-black/[0.06]"}`}>
                <span className="block font-display text-base font-semibold"><span className="mr-2 font-mono text-xs text-[#622FFD]">{i + 1}</span>{h}</span>
                <span className="mt-1 block text-sm leading-snug text-[#0A0A0A]/70">{d}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </Frame>
  );
}

/* 6. Dobra a dobra: cada seção tem uma decisão e uma hipótese. */
function Wire({ i, on }: { i: number; on: boolean }) {
  const a = on ? "bg-white/90" : "bg-white/25";
  const b = on ? "bg-white/45" : "bg-white/15";
  if (i === 0) return <div className="flex items-center gap-3"><span className="flex flex-1 flex-col gap-1.5"><span className={`h-3 w-4/5 rounded ${a}`} /><span className={`h-1.5 w-3/5 rounded ${b}`} /><span className={`mt-1 h-4 w-16 rounded-full ${on ? "bg-[#25D366]" : "bg-white/20"}`} /></span><span className={`h-14 w-12 rounded-lg ${b}`} /></div>;
  if (i === 1) return <div className="grid grid-cols-3 gap-2">{[0, 1, 2].map((k) => <span key={k} className="flex flex-col gap-1"><span className={`h-4 w-4 rounded ${a}`} /><span className={`h-1.5 rounded ${b}`} /><span className={`h-1.5 w-2/3 rounded ${b}`} /></span>)}</div>;
  if (i === 2) return <div className="flex flex-col gap-1.5"><span className={`h-3.5 w-1/2 rounded-lg ${b}`} /><span className={`h-3.5 w-3/5 self-end rounded-lg ${a}`} /><span className={`h-3.5 w-2/5 rounded-lg ${b}`} /></div>;
  if (i === 3) return <div className="grid grid-cols-2 gap-2">{[0, 1].map((k) => <span key={k} className="flex items-center gap-2"><span className={`h-6 w-6 shrink-0 rounded-full ${a}`} /><span className="flex flex-1 flex-col gap-1"><span className={`h-1.5 rounded ${b}`} /><span className={`h-1.5 w-2/3 rounded ${b}`} /></span></span>)}</div>;
  return <div className="flex items-center justify-between gap-2">{[0, 1, 2, 3].map((k) => <span key={k} className={`h-4 flex-1 rounded ${k % 2 ? b : a}`} />)}</div>;
}

export function AcqSections({ caption }: P) {
  const c = useLocale().t.acquire.ch08;
  const { ref, step, pick } = usePlay(c.sections.length, 4200);
  const s = c.sections[step];
  return (
    <Frame caption={caption}>
      <div ref={ref} className="grid grid-cols-1 items-center gap-8 md:grid-cols-[0.95fr_1.05fr] md:gap-12">
        <div role="group" aria-label={c.sectionAriaLabel} className="mx-auto flex w-full max-w-[360px] flex-col gap-2 rounded-2xl border border-white/10 bg-[#17171f] p-3">
          {c.sections.map((x, i) => (
            <button key={x.name} type="button" aria-pressed={i === step} onClick={() => pick(i)} className={`rounded-xl border p-3 text-left transition duration-500 ${ring} ${i === step ? "border-[#A48BFF] bg-[#622FFD]" : "border-white/[0.06] hover:border-white/25"}`}>
              <span className={`mb-2 block text-xs font-semibold ${i === step ? "text-white" : "text-white/70"}`}>{x.name}</span>
              <span aria-hidden="true" className="block"><Wire i={i} on={i === step} /></span>
            </button>
          ))}
        </div>
        <div className="min-h-[300px] md:min-h-[320px]" aria-live="off">
          <AnimatePresence mode="wait">
            <motion.div key={step} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.35, ease }}>
              <p className="font-mono text-sm text-[#A48BFF]">{step + 1} / {c.sections.length}</p>
              <p className="mt-2 font-display text-3xl font-semibold md:text-4xl">{s.name}</p>
              <p className="mt-4 text-[17px] leading-relaxed text-white/80">{s.decision}</p>
              <div className="mt-6 rounded-2xl bg-white/[0.06] p-5">
                <p className="flex items-center gap-2 text-sm font-semibold text-[#A3E635]"><Lightbulb className="h-4 w-4" aria-hidden="true" />{c.hypothesisLabel}</p>
                <p className="mt-2 leading-relaxed text-white/85">{s.hypothesis}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Frame>
  );
}

/* 7. O botão entra sempre depois de uma dúvida respondida. */
export function AcqCta({ caption }: P) {
  const { ref, step, pick } = usePlay(4, 2800);
  const t = useText({
    pt: { btn: "Falar no WhatsApp", doubt: "Dúvida", rows: [["Abertura", "O que eu ganho com isso?"], ["Benefícios", "Serve para a minha operação?"], ["Prova social", "Funciona para alguém como eu?"], ["Autoridade", "Posso confiar nessa empresa?"]] },
    en: { btn: "Chat on WhatsApp", doubt: "Doubt", rows: [["Opening", "What's in it for me?"], ["Benefits", "Does it fit my operation?"], ["Social proof", "Does it work for someone like me?"], ["Authority", "Can I trust this company?"]] },
    es: { btn: "Hablar por WhatsApp", doubt: "Duda", rows: [["Apertura", "¿Qué gano con esto?"], ["Beneficios", "¿Sirve para mi operación?"], ["Prueba social", "¿Funciona para alguien como yo?"], ["Autoridad", "¿Puedo confiar en esta empresa?"]] },
  });
  return (
    <Frame tone="light" caption={caption}>
      <div ref={ref} className="grid grid-cols-1 items-center gap-8 md:grid-cols-[320px_1fr] md:gap-14">
        {/* Celular: a página rola até o próximo botão */}
        <div aria-hidden="true" className="mx-auto h-[440px] w-[248px] overflow-hidden rounded-[36px] border-[7px] border-[#0A0A0A] bg-white shadow-[0_32px_70px_-24px_rgba(10,10,10,0.5)]">
          <motion.div animate={{ y: -step * 216 + 40 }} transition={{ duration: 1, ease }} className="flex flex-col">
            {t.rows.map(([h], i) => (
              <div key={h} className="flex h-[216px] shrink-0 flex-col gap-2.5 border-b border-black/[0.05] px-4 py-4">
                <span className="font-display text-base font-semibold">{h}</span>
                <span className={`${bar} h-2 w-full`} /><span className={`${bar} h-2 w-4/5`} />
                <span className={`flex-1 rounded-xl ${["bg-gradient-to-br from-[#622FFD]/30 to-[#c64bff]/20", "bg-[#622FFD]/10", "bg-[#F94706]/10", "bg-black/[0.06]"][i]}`} />
                <motion.span animate={{ scale: step === i ? [0.86, 1.06, 1] : 0.94, opacity: step >= i ? 1 : 0.35 }} transition={{ duration: 0.6, delay: step === i ? 0.75 : 0, ease }} className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] py-2.5 text-[13px] font-semibold text-[#04260f]">
                  <WhatsGlyph />{t.btn}
                </motion.span>
              </div>
            ))}
          </motion.div>
        </div>
        <ol className="flex flex-col gap-2">
          {t.rows.map(([h, q], i) => (
            <li key={h}>
              <button type="button" aria-pressed={step === i} onClick={() => pick(i)} className={`grid w-full grid-cols-[1fr_auto] items-center gap-4 rounded-2xl border p-4 text-left transition duration-300 md:p-5 ${ring} ${step === i ? "border-[#25D366] bg-white shadow-sm" : "border-black/[0.06]"}`}>
                <span>
                  <span className="block text-sm text-[#0A0A0A]/65">{h}</span>
                  <span className="mt-0.5 block font-display text-lg font-semibold leading-snug md:text-xl">{q}</span>
                </span>
                <span aria-hidden="true" className={`flex h-10 w-10 items-center justify-center rounded-full transition duration-500 ${step >= i ? "bg-[#25D366] text-[#04260f]" : "bg-black/[0.06] text-black/30"}`}><WhatsGlyph className="h-5 w-5" /></span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </Frame>
  );
}

/* 8. A conversa qualifica: cada resposta preenche um dado do lead. */
export function AcqTypebot({ caption }: P) {
  const c = useLocale().t.acquire.ch10;
  const n = c.chat.length + 1;
  const { ref, step, replay, reduce } = usePlay(n, 1300, false);
  const again = useText({ pt: "Ver de novo", en: "Play again", es: "Ver de nuevo" });
  const at = [1, 3, 5, 6]; // mensagem que revela cada dado
  return (
    <Frame caption={caption}>
      <div ref={ref} className="grid grid-cols-1 gap-8 md:grid-cols-[1.1fr_0.9fr] md:gap-12">
        <div className="overflow-hidden rounded-3xl bg-white text-[#0A0A0A]">
          <div className="flex items-center gap-3 bg-[#17171f] px-5 py-3.5">
            <span className="h-9 w-9 shrink-0 rounded-full bg-gradient-to-br from-[#622FFD] to-[#c64bff]" aria-hidden="true" />
            <div><p className="text-sm font-semibold text-white">{c.chatHeaderTitle}</p><p className="text-xs text-[#4ade80]">{c.chatHeaderStatus}</p></div>
          </div>
          <div className="flex flex-col gap-2.5 p-4 md:p-6">
            {c.chat.map((m, i) => (
              <motion.p key={m.text} initial={false} animate={{ opacity: step >= i ? 1 : 0, y: step >= i ? 0 : 12 }} transition={{ duration: 0.4, ease }} className={`max-w-[86%] rounded-2xl px-4 py-2.5 text-[15px] leading-snug ${m.from === "bot" ? "self-start rounded-tl-md bg-[#F1EDFF]" : "self-end rounded-tr-md bg-[#622FFD] text-white"}`}>{m.text}</motion.p>
            ))}
            <motion.div initial={false} animate={{ opacity: step >= n - 1 ? 1 : 0, scale: step >= n - 1 ? 1 : 0.95 }} className="mt-1 flex items-center gap-3 rounded-2xl border border-[#622FFD]/30 p-4">
              <CalendarCheck className="h-6 w-6 shrink-0 text-[#622FFD]" aria-hidden="true" />
              <span><span className="block text-sm font-semibold">{c.scheduleTitle}</span><span className="block text-xs text-[#0A0A0A]/65">{c.scheduleSubtitle}</span></span>
            </motion.div>
          </div>
        </div>
        <div className="flex flex-col justify-center">
          <p className="font-display text-xl font-semibold md:text-2xl">{c.qualifiersLabel}</p>
          <ul className="mt-5 flex flex-col gap-2.5">
            {c.qualifiers.map((q, i) => {
              const on = step >= at[i];
              return (
                <li key={q.label} className={`rounded-2xl border p-4 transition duration-500 ${on ? "border-[#A3E635]/60 bg-[#A3E635]/10" : "border-white/10"}`}>
                  <span className="flex items-center justify-between text-sm text-white/70">{q.label}<Check aria-hidden="true" className={`h-4 w-4 text-[#A3E635] transition ${on ? "opacity-100" : "opacity-0"}`} /></span>
                  <span className={`mt-0.5 block font-semibold transition duration-500 ${on ? "" : "opacity-25 blur-[3px]"}`}>{q.value}</span>
                </li>
              );
            })}
          </ul>
          {!reduce && <button type="button" onClick={replay} className={`mt-5 inline-flex min-h-[44px] w-fit items-center gap-2 rounded-full border border-white/20 px-5 text-sm font-semibold transition hover:border-white/50 ${ring}`}><RotateCcw className="h-4 w-4" aria-hidden="true" />{again}</button>}
        </div>
      </div>
    </Frame>
  );
}

/* 9. O fluxo real, no editor do Typebot. */
export function AcqFlow({ caption }: P) {
  const c = useLocale().t.acquire.ch10;
  return (
    <Frame flush caption={caption}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/cases/clint/acquire/typebot-fluxo-real.webp" width={1571} height={687} alt={c.screenshotAlt} loading="lazy" decoding="async" className="block h-auto w-full" />
    </Frame>
  );
}

/* 10. O ciclo de melhoria depois do lançamento. */
export function AcqLoop({ caption }: P) {
  const c = useLocale().t.acquire.ch11;
  const { ref, step, pick } = usePlay(c.cycle.length, 2000);
  const R = 118;
  const pos = (i: number) => {
    const a = (i / c.cycle.length) * Math.PI * 2 - Math.PI / 2;
    return { x: 160 + Math.cos(a) * R, y: 160 + Math.sin(a) * R };
  };
  return (
    <Frame tone="light" caption={caption}>
      <div ref={ref} className="grid grid-cols-1 items-center gap-10 md:grid-cols-[0.85fr_1.15fr] md:gap-12">
        <div className="relative mx-auto aspect-square w-full max-w-[340px]">
          <svg viewBox="0 0 320 320" aria-hidden="true" className="absolute inset-0 h-full w-full">
            <circle cx="160" cy="160" r={R} fill="none" stroke="rgba(98,47,253,0.18)" strokeWidth="3" />
            <motion.circle cx="160" cy="160" r={R} fill="none" stroke="#622FFD" strokeWidth="4" strokeLinecap="round" transform="rotate(-90 160 160)" initial={false} animate={{ pathLength: Math.max(0.001, step / c.cycle.length) }} transition={{ duration: 0.8, ease }} />
          </svg>
          {c.cycle.map((x, i) => {
            const q = pos(i);
            return (
              <button key={x} type="button" aria-pressed={i === step} onClick={() => pick(i)} style={{ left: `${(q.x / 320) * 100}%`, top: `${(q.y / 320) * 100}%` }} className={`absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full px-3.5 py-2 text-[13px] font-semibold transition duration-500 sm:text-sm ${ring} ${i === step ? "scale-110 bg-[#622FFD] text-white shadow-[0_10px_28px_-8px_rgba(98,47,253,0.7)]" : "border border-black/10 bg-white text-[#0A0A0A]"}`}>{x}</button>
            );
          })}
          <RotateCcw aria-hidden="true" className="absolute left-1/2 top-1/2 h-9 w-9 -translate-x-1/2 -translate-y-1/2 -scale-x-100 text-[#622FFD]" />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {[{ h: c.gaCardTitle, d: c.insights[1].finding, v: <LineChart /> }, { h: c.clarityCardTitle, d: c.insights[0].finding, v: <Heatmap /> }].map((k) => (
            <div key={k.h} className="flex flex-col rounded-2xl border border-black/[0.07] bg-white p-5">
              <p className="mb-4 font-display text-base font-semibold">{k.h}</p>
              {k.v}
              <p className="mt-4 text-sm leading-snug text-[#0A0A0A]/70">{k.d}</p>
            </div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

/* 11. Resultado: do clique à conversa. */
export function AcqResults({ caption }: P) {
  const t = useText({
    pt: { a: "cliques na mídia paga", b: "conversas no WhatsApp", c: "de conversão", d: "por conversa iniciada", e: "de toda a demanda da operação passou por esta experiência", price: "R$ 1,27" },
    en: { a: "clicks on paid media", b: "WhatsApp conversations", c: "conversion", d: "per conversation started", e: "of the operation's total demand went through this experience", price: "R$ 1.27" },
    es: { a: "clics en medios pagos", b: "conversaciones en WhatsApp", c: "de conversión", d: "por conversación iniciada", e: "de toda la demanda de la operación pasó por esta experiencia", price: "R$ 1,27" },
  });
  const grow = (w: string, delay = 0) => ({ initial: { width: 0 }, whileInView: { width: w }, viewport: { once: true, amount: 0.6 }, transition: { duration: 1.3, delay, ease } });
  const num = "font-display font-semibold tracking-tight";
  return (
    <Frame caption={caption}>
      <div className="flex flex-col gap-5">
        {[{ v: 28967, l: t.a, w: "100%", bg: "#622FFD", I: <MousePointerClick className="h-5 w-5" aria-hidden="true" /> }, { v: 10722, l: t.b, w: "37%", bg: "#25D366", I: <WhatsGlyph className="h-5 w-5" /> }].map((r, i) => (
          <Fragment key={r.l}>
            <div>
              <p className="flex flex-wrap items-baseline gap-x-3"><BigNumber value={r.v} className={`${num} text-4xl md:text-6xl`} /><span className="inline-flex items-center gap-2 text-white/75">{r.I}{r.l}</span></p>
              <div className="mt-3 h-10 w-full overflow-hidden rounded-xl bg-white/[0.06] md:h-14"><motion.div {...grow(r.w, i * 0.5)} className="h-full rounded-xl" style={{ background: r.bg }} /></div>
            </div>
          </Fragment>
        ))}
      </div>
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-[0.7fr_0.7fr_1.6fr]">
        <div className="rounded-2xl border border-white/10 p-5"><BigNumber value={37} suffix="%" className={`${num} block text-4xl`} /><span className="mt-1 block text-sm text-white/70">{t.c}</span></div>
        <div className="rounded-2xl border border-white/10 p-5"><span className={`${num} block text-4xl`}>{t.price}</span><span className="mt-1 block text-sm text-white/70">{t.d}</span></div>
        <div className="rounded-2xl bg-[#622FFD] p-5 sm:col-span-2 md:col-span-1">
          <div className="flex items-center gap-5"><BigNumber value={79} suffix="%" className={`${num} text-5xl`} /><span className="text-sm leading-snug text-white">{t.e}</span></div>
          <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-white/25"><motion.div {...grow("79%", 0.4)} className="h-full rounded-full bg-white" /></div>
        </div>
      </div>
    </Frame>
  );
}
