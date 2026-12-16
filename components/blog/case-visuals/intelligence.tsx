"use client";

import { useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, Database, History, Loader2, MessageCircle, Pencil, RotateCcw, Send, Sparkles, Target, ThumbsUp, User, X } from "lucide-react";
import { MetricGrid, ease } from "@/components/case-lp/case-primitives";
import { HeroCrm } from "@/components/cases/intelligence/hero-crm";
import { Ch02Problem } from "@/components/cases/intelligence/ch-02-problem";
import { Ch05Showcase } from "@/components/cases/intelligence/ch-05-showcase";
import { AgentBuilderCard, AgentMarquee } from "@/components/cases/intelligence/ch-06-results";
import { useLocale } from "@/lib/i18n/locale-context";
import { Caption, Frame, ring, usePlay, useText } from "./kit";

type P = { caption?: string };

/* Conversa fictícia usada nos exemplos: a mesma história em três idiomas. */
const CHAT = {
  pt: { who: "Ana", msgs: ["Oi! Vocês têm horário para limpeza na quinta?", "Só consigo depois das 17h.", "É a primeira vez que vou aí."], reply: "Oi, Ana! Temos quinta às 17h30. Como é a sua primeira vez, posso te mandar o endereço e como chegar?", tag: "Sugestão da IA", ask: "Responder a Ana com um horário na quinta", sent: "Mensagem enviada para Ana" },
  en: { who: "Ana", msgs: ["Hi! Do you have an opening for a cleaning on Thursday?", "I can only make it after 5 pm.", "It's my first time there."], reply: "Hi, Ana! We have Thursday at 5:30 pm. Since it's your first visit, can I send you the address and directions?", tag: "AI suggestion", ask: "Reply to Ana with a Thursday slot", sent: "Message sent to Ana" },
  es: { who: "Ana", msgs: ["¡Hola! ¿Tienen turno para una limpieza el jueves?", "Solo puedo después de las 17 h.", "Es la primera vez que voy."], reply: "¡Hola, Ana! Tenemos el jueves a las 17:30. Como es tu primera vez, ¿te envío la dirección y cómo llegar?", tag: "Sugerencia de la IA", ask: "Responder a Ana con un horario el jueves", sent: "Mensaje enviado a Ana" },
};

/* 1. O funil vivo: o agente cuida dos negócios. */
export function IntCrm({ caption }: P) {
  const c = useLocale().t.intelligence.ch01;
  return (
    <figure className="mx-[calc(50%-min(50vw-1rem,560px))] my-14 md:my-20">
      <div role="img" aria-label={c.heroImageAlt} className="rounded-3xl bg-[#EFEBFF] px-6 pb-12 pt-10 sm:px-12 md:pb-20 md:pt-24"><div className="mx-auto max-w-[680px]"><HeroCrm /></div></div>
      <Caption text={caption} />
    </figure>
  );
}

/* 2. IA sem UX e IA desenhada, lado a lado. */
export function IntProblem({ caption }: P) {
  return <Frame caption={caption}><Ch02Problem embedded /></Frame>;
}

/* 3. Oito estados, oito decisões de interface. */
export function IntStates({ caption }: P) {
  const c = useLocale().t.intelligence.ch03;
  const { ref, step, pick } = usePlay(c.states.length, 3400);
  const m = useText(CHAT);
  const t = useText({
    pt: { ctx: ["Histórico da conversa", "Dados do CRM", "Etapa do funil"], think: "Entendendo o pedido", act: "Agendar horário", why: "Por que esta sugestão?", r: ["Pediu quinta-feira", "Só pode depois das 17h"], ok: "Aprovar", ed: "Editar", no: "Rejeitar", fb: "Ana confirmou o horário", fb2: "A próxima sugestão parte desse resultado" },
    en: { ctx: ["Conversation history", "CRM data", "Funnel stage"], think: "Understanding the request", act: "Book a slot", why: "Why this suggestion?", r: ["Asked for Thursday", "Only free after 5 pm"], ok: "Approve", ed: "Edit", no: "Reject", fb: "Ana confirmed the slot", fb2: "The next suggestion builds on this result" },
    es: { ctx: ["Historial de la conversación", "Datos del CRM", "Etapa del embudo"], think: "Entendiendo el pedido", act: "Agendar horario", why: "¿Por qué esta sugerencia?", r: ["Pidió el jueves", "Solo puede después de las 17 h"], ok: "Aprobar", ed: "Editar", no: "Rechazar", fb: "Ana confirmó el horario", fb2: "La próxima sugerencia parte de ese resultado" },
  });
  const ctxI = [History, Database, Target];
  const card = "rounded-2xl border border-white/10 bg-[#17171f] p-4 md:p-5";
  const reply = <div className={card}><p className="flex items-center gap-2 text-sm font-semibold text-[#c9b8ff]"><Sparkles className="h-4 w-4" aria-hidden="true" />{m.tag}</p><p className="mt-2 leading-snug">{m.reply}</p></div>;
  const ui: ReactNode[] = [
    <div key={0} className="flex items-center gap-3 rounded-2xl border border-[#8b6bff] bg-[#17171f] p-4"><span className="flex-1">{m.ask}<motion.span animate={{ opacity: [1, 0, 1] }} transition={{ duration: 1, repeat: 3 }} className="ml-0.5 inline-block h-5 w-0.5 translate-y-1 bg-[#A48BFF]" /></span><span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#622FFD]"><Send className="h-4 w-4" /></span></div>,
    <div key={1} className="flex flex-col gap-2.5">{t.ctx.map((x, i) => { const I = ctxI[i]; return <motion.div key={x} initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.25, duration: 0.45, ease }} className={`${card} flex items-center gap-3 !py-3.5`}><I className="h-5 w-5 text-[#A48BFF]" />{x}<Check className="ml-auto h-4 w-4 text-[#A3E635]" /></motion.div>; })}</div>,
    <div key={2} className={`${card} flex flex-col gap-4`}><span className="flex items-center gap-3"><Loader2 className="h-5 w-5 animate-spin text-[#A48BFF] motion-reduce:animate-none" />{t.think}</span><motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="w-fit rounded-full bg-[#622FFD] px-4 py-1.5 text-sm font-semibold">{t.act}</motion.span></div>,
    reply,
    <div key={4} className="flex flex-col gap-2.5">{reply}<div className="rounded-2xl bg-[#622FFD]/20 p-4"><p className="text-sm font-semibold">{t.why}</p>{t.r.map((x) => <p key={x} className="mt-1.5 flex items-center gap-2 text-sm text-white/85"><Check className="h-4 w-4 text-[#A3E635]" />{x}</p>)}</div></div>,
    <div key={5} className="flex flex-col gap-2.5">{reply}<div className="grid grid-cols-3 gap-2 text-center text-sm font-semibold"><motion.span animate={{ scale: [1, 1.06, 1] }} transition={{ delay: 0.8, duration: 0.6 }} className="rounded-full bg-[#A3E635] py-2.5 text-[#0d0d12]">{t.ok}</motion.span><span className="rounded-full border border-white/20 py-2.5">{t.ed}</span><span className="rounded-full border border-white/20 py-2.5">{t.no}</span></div></div>,
    <div key={6} className="flex flex-col items-end gap-2"><motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="max-w-[90%] rounded-2xl rounded-br-md bg-[#005c4b] p-4 leading-snug">{m.reply}</motion.p><span className="flex items-center gap-1.5 text-sm text-[#A3E635]"><Check className="h-4 w-4" />{m.sent}</span></div>,
    <div key={7} className={card}><p className="flex items-center gap-3 font-semibold"><ThumbsUp className="h-5 w-5 text-[#A3E635]" />{t.fb}</p><p className="mt-3 flex items-center gap-3 text-white/75"><RotateCcw className="h-5 w-5 text-[#A48BFF]" />{t.fb2}</p></div>,
  ];
  return (
    <Frame caption={caption}>
      <div ref={ref} className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-12">
        <ol className="order-2 flex flex-col md:order-1">
          {c.states.map((s, i) => (
            <li key={s.title}>
              <button type="button" aria-pressed={i === step} onClick={() => pick(i)} className={`grid w-full grid-cols-[28px_1fr] gap-3 rounded-xl px-3 py-2.5 text-left transition duration-300 ${ring} ${i === step ? "bg-white/[0.08]" : "hover:bg-white/[0.04]"}`}>
                <span className={`flex h-7 w-7 items-center justify-center rounded-full font-mono text-xs transition ${i <= step ? "bg-[#622FFD] text-white" : "bg-white/10 text-white/70"}`}>{i + 1}</span>
                <span><span className={`block font-display font-semibold ${i === step ? "text-white" : "text-white/85"}`}>{s.title}</span><span className="block text-sm leading-snug text-white/65">{s.description}</span></span>
              </button>
            </li>
          ))}
        </ol>
        <div aria-hidden="true" className="order-1 flex min-h-[300px] items-center rounded-2xl bg-[radial-gradient(70%_70%_at_50%_30%,rgba(98,47,253,0.32),transparent_75%)] md:order-2 md:p-4">
          <AnimatePresence mode="wait">
            <motion.div key={step} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35, ease }} className="w-full">
              <p className="mb-3 font-display text-2xl font-semibold">{c.states[step].title}</p>
              {ui[step]}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Frame>
  );
}

/* 4. Quem lê decide: aprovar, editar ou rejeitar. */
export function IntApprove({ caption }: P) {
  const m = useText(CHAT);
  const t = useText({
    pt: { you: "Agora é você que decide", ok: "Aprovar", ed: "Editar", no: "Rejeitar", send: "Enviar editada", rej: "Nada foi enviado. Você responde do seu jeito.", again: "Tentar de novo", label: "Texto da resposta" },
    en: { you: "Now it's your call", ok: "Approve", ed: "Edit", no: "Reject", send: "Send edited", rej: "Nothing was sent. You reply your own way.", again: "Try again", label: "Reply text" },
    es: { you: "Ahora decides tú", ok: "Aprobar", ed: "Editar", no: "Rechazar", send: "Enviar editada", rej: "No se envió nada. Respondes a tu manera.", again: "Probar de nuevo", label: "Texto de la respuesta" },
  });
  const [st, setSt] = useState<"idle" | "edit" | "sent" | "no">("idle");
  const [draft, setDraft] = useState<string | null>(null);
  const text = draft ?? m.reply;
  const btn = `inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-5 text-[15px] font-semibold transition ${ring}`;
  const reset = () => { setSt("idle"); setDraft(null); };
  return (
    <Frame tone="light" caption={caption}>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-10">
        <div className="flex min-h-[300px] flex-col justify-end gap-2 rounded-2xl bg-[#EFE9E1] p-4 md:p-6">
          {m.msgs.map((x) => <p key={x} className="max-w-[85%] self-start rounded-2xl rounded-tl-md bg-white px-4 py-2.5 text-[15px] leading-snug shadow-sm">{x}</p>)}
          <AnimatePresence>
            {st === "sent" && <motion.p initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="max-w-[85%] self-end rounded-2xl rounded-tr-md bg-[#D6F8C6] px-4 py-2.5 text-[15px] leading-snug shadow-sm">{text}</motion.p>}
          </AnimatePresence>
        </div>
        <div className="flex flex-col justify-center">
          <p className="font-display text-2xl font-semibold md:text-3xl">{t.you}</p>
          <div className="mt-5 rounded-2xl border border-[#622FFD]/30 bg-white p-5">
            <p className="flex items-center gap-2 text-sm font-semibold text-[#622FFD]"><Sparkles className="h-4 w-4" aria-hidden="true" />{m.tag}</p>
            {st === "edit" ? (
              <textarea aria-label={t.label} value={text} onChange={(e) => setDraft(e.target.value)} rows={4} className={`mt-3 w-full resize-none rounded-xl border border-[#622FFD] p-3 text-base leading-snug ${ring}`} />
            ) : (
              <p className={`mt-3 text-[17px] leading-snug transition ${st === "no" ? "text-[#0A0A0A]/45 line-through" : ""}`}>{text}</p>
            )}
          </div>
          <div className="mt-4 min-h-[104px] sm:min-h-[52px]" aria-live="polite">
            {st === "idle" && (
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                <button type="button" onClick={() => setSt("sent")} className={`${btn} bg-[#622FFD] text-white hover:bg-[#4f1fe0]`}><Check className="h-4 w-4" aria-hidden="true" />{t.ok}</button>
                <button type="button" onClick={() => setSt("edit")} className={`${btn} border border-black/15 bg-white hover:border-black/40`}><Pencil className="h-4 w-4" aria-hidden="true" />{t.ed}</button>
                <button type="button" onClick={() => setSt("no")} className={`${btn} border border-black/15 bg-white hover:border-black/40`}><X className="h-4 w-4" aria-hidden="true" />{t.no}</button>
              </div>
            )}
            {st === "edit" && <button type="button" onClick={() => setSt("sent")} className={`${btn} bg-[#622FFD] text-white`}><Send className="h-4 w-4" aria-hidden="true" />{t.send}</button>}
            {(st === "sent" || st === "no") && (
              <div className="flex flex-wrap items-center gap-3">
                <span className="flex items-center gap-2 font-semibold">{st === "sent" ? <Check className="h-5 w-5 text-[#15803D]" aria-hidden="true" /> : <X className="h-5 w-5 text-[#B83303]" aria-hidden="true" />}{st === "sent" ? m.sent : t.rej}</span>
                <button type="button" onClick={reset} className={`${btn} border border-black/15 bg-white`}><RotateCcw className="h-4 w-4" aria-hidden="true" />{t.again}</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* 5. O porquê: cada motivo aponta para a mensagem que o gerou. */
export function IntWhy({ caption }: P) {
  const m = useText(CHAT);
  const { ref, step, pick } = usePlay(3, 2400);
  const t = useText({
    pt: { why: "Por que esta sugestão?", r: ["Pediu quinta-feira", "Só pode depois das 17h", "É a primeira visita"] },
    en: { why: "Why this suggestion?", r: ["Asked for Thursday", "Only free after 5 pm", "It's the first visit"] },
    es: { why: "¿Por qué esta sugerencia?", r: ["Pidió el jueves", "Solo puede después de las 17 h", "Es la primera visita"] },
  });
  return (
    <Frame caption={caption}>
      <div ref={ref} className="grid grid-cols-1 items-center gap-6 md:grid-cols-2 md:gap-12">
        <div className="flex flex-col gap-3">
          <p className="flex items-center gap-2 text-sm text-white/70"><User className="h-4 w-4" aria-hidden="true" />{m.who} · WhatsApp</p>
          {m.msgs.map((x, i) => (
            <motion.p key={x} animate={{ x: step === i ? 10 : 0, opacity: step === i ? 1 : 0.55 }} transition={{ duration: 0.4, ease }} className={`max-w-[92%] rounded-2xl rounded-tl-md border px-4 py-3 leading-snug ${step === i ? "border-[#A3E635] bg-[#A3E635]/15" : "border-transparent bg-white/10"}`}>{x}</motion.p>
          ))}
        </div>
        <div className="rounded-2xl border border-white/10 bg-[#17171f] p-5 md:p-6">
          <p className="flex items-center gap-2 text-sm font-semibold text-[#c9b8ff]"><Sparkles className="h-4 w-4" aria-hidden="true" />{m.tag}</p>
          <p className="mt-3 text-[17px] leading-snug">{m.reply}</p>
          <p className="mt-6 text-sm font-semibold">{t.why}</p>
          <ul className="mt-2 flex flex-col gap-1.5">
            {t.r.map((r, i) => (
              <li key={r}><button type="button" aria-pressed={step === i} onClick={() => pick(i)} className={`flex min-h-[44px] w-full items-center gap-3 rounded-xl px-3 text-left transition ${ring} ${step === i ? "bg-[#A3E635] font-semibold text-[#0d0d12]" : "bg-white/[0.06] text-white/85"}`}><Check className="h-4 w-4 shrink-0" aria-hidden="true" />{r}</button></li>
            ))}
          </ul>
        </div>
      </div>
    </Frame>
  );
}

/* 6. Duas pistas: rotina segue direto, risco maior para numa pessoa. */
export function IntAutonomy({ caption }: P) {
  const reduce = useReducedMotion();
  const t = useText({
    pt: { a: "Rotina", b: "Maior risco", ai: "IA", you: "Pessoa decide", end: "Cliente", ax: ["Lembrar um horário", "Confirmar presença"], bx: ["Negociar um atraso", "Enviar uma proposta"], ar: "Segue direto", br: "Para e espera o seu ok" },
    en: { a: "Routine", b: "Higher risk", ai: "AI", you: "A person decides", end: "Customer", ax: ["Remind someone of a slot", "Confirm attendance"], bx: ["Negotiate a late payment", "Send a proposal"], ar: "Goes straight through", br: "Stops and waits for your ok" },
    es: { a: "Rutina", b: "Mayor riesgo", ai: "IA", you: "La persona decide", end: "Cliente", ax: ["Recordar un horario", "Confirmar asistencia"], bx: ["Negociar un atraso", "Enviar una propuesta"], ar: "Sigue directo", br: "Se detiene y espera tu ok" },
  });
  const lane = (risk: boolean) => (
    <div className={`rounded-2xl border p-5 md:p-6 ${risk ? "border-[#F59E0B]/50 bg-white" : "border-black/[0.07] bg-white/60"}`}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4"><p className="font-display text-xl font-semibold">{risk ? t.b : t.a}</p><p className="text-sm text-[#0A0A0A]/70">{(risk ? t.bx : t.ax).join(" · ")}</p></div>
      <div className="relative mt-6 h-12" aria-hidden="true">
        <span className="absolute left-5 right-5 top-1/2 h-1 -translate-y-1/2 rounded-full bg-black/10" />
        <span className="absolute left-0 top-0 flex h-12 w-12 items-center justify-center rounded-full bg-[#622FFD] text-white"><Sparkles className="h-5 w-5" /></span>
        {risk && <motion.span animate={reduce ? undefined : { scale: [1, 1, 1.16, 1, 1] }} transition={{ duration: 5, repeat: Infinity, times: [0, 0.35, 0.5, 0.62, 1] }} className="absolute left-1/2 top-0 z-10 -ml-6 flex h-12 w-12 items-center justify-center rounded-full bg-[#F59E0B] text-[#0A0A0A]"><User className="h-5 w-5" /></motion.span>}
        <span className="absolute right-0 top-0 flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-[#04260f]"><MessageCircle className="h-5 w-5" /></span>
        {!reduce && <motion.span className="absolute top-1/2 -mt-2 h-4 w-4 rounded-full bg-[#0A0A0A]" animate={risk ? { left: ["6%", "calc(50% - 44px)", "calc(50% - 44px)", "92%", "92%"], opacity: [0, 1, 1, 1, 0] } : { left: ["6%", "92%", "92%"], opacity: [0, 1, 0] }} transition={risk ? { duration: 5, repeat: Infinity, times: [0, 0.3, 0.58, 0.9, 1], ease: "easeInOut" } : { duration: 2.5, repeat: Infinity, times: [0, 0.85, 1], ease: "easeInOut" }} />}
      </div>
      <div className="mt-2 flex justify-between text-sm font-semibold"><span>{t.ai}</span>{risk && <span>{t.you}</span>}<span>{t.end}</span></div>
      <p className="mt-4 text-[15px] text-[#0A0A0A]/75">{risk ? t.br : t.ar}</p>
    </div>
  );
  return <Frame tone="light" caption={caption}><div className="flex flex-col gap-4">{lane(false)}{lane(true)}</div></Frame>;
}

/* 7. O produto guiado pela leitura: conversa, card, tarefa, agenda e indicador. */
export function IntDemo({ caption }: P) {
  return (
    <figure className="mx-[calc(50%-50vw)] my-12 md:my-16">
      <Ch05Showcase embedded />
      <Caption text={caption} />
    </figure>
  );
}

/* 8. Dez papéis na mesma arquitetura. */
export function IntAgents({ caption }: P) {
  return <Frame caption={caption}><AgentBuilderCard /><div className="mt-6"><AgentMarquee /></div></Frame>;
}

/* 9. Tela real: o agente em teste. */
export function IntReal({ caption }: P) {
  const c = useLocale().t.intelligence.ch06;
  return (
    <Frame caption={caption}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/cases/clint/intelligence/conversa-agente-baloes.webp" width={1260} height={874} alt={c.realAgentImageAlt} loading="lazy" decoding="async" className="mx-auto block h-auto w-full max-w-4xl" />
    </Frame>
  );
}

/* 10. Médias comunicadas pela plataforma. */
export function IntMetrics({ caption }: P) {
  const c = useLocale().t.intelligence.ch06;
  return <Frame caption={caption}><MetricGrid dark items={c.metrics} /></Frame>;
}
