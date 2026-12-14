"use client";

import { useRef, useState } from "react";
import { ArrowUpRight, Monitor, MousePointerClick, Smartphone } from "lucide-react";

import { useLocale } from "@/lib/i18n/locale-context";
import { ASSET, WnHeading } from "@/components/cases/whatsapp-next/wn-primitives";

type Device = "desktop" | "mobile";

/*
 * O site real dentro do case: a pessoa escolhe Blog, Artigo ou Landing page,
 * troca entre computador e celular e navega clicando, sem sair do portfólio.
 * O site só carrega depois do clique (performance e privacidade); até lá mostra a captura.
 */
export function WnLive() {
  const { t } = useLocale();
  const c = t.whatsappNext.live;
  const [pageId, setPageId] = useState(c.pages[0].id);
  const [device, setDevice] = useState<Device>("desktop");
  const [active, setActive] = useState(false);
  const [loading, setLoading] = useState(true);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const page = c.pages.find((p) => p.id === pageId) ?? c.pages[0];

  const choose = (id: string) => {
    if (id === pageId) return;
    setPageId(id);
    setLoading(true);
  };
  const onTabKey = (e: React.KeyboardEvent, i: number) => {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = (i + dir + c.pages.length) % c.pages.length;
    choose(c.pages[next].id);
    tabs.current[next]?.focus();
  };

  const phone = device === "mobile";

  return (
    <section className="relative bg-[#020403] py-24 md:py-32" aria-label={c.ariaLabel}>
      <div className="container">
        <WnHeading eyebrow={c.eyebrow} title={c.title} description={c.description} />

        {/* Controles: qual página e qual tela */}
        <div className="mx-auto mt-12 flex max-w-5xl flex-col items-center justify-between gap-4 md:flex-row">
          <div role="tablist" aria-label={c.eyebrow} className="flex rounded-full border border-white/10 bg-white/[0.03] p-1">
            {c.pages.map((p, i) => {
              const on = p.id === pageId;
              return (
                <button
                  key={p.id}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  aria-controls="wn-live-frame"
                  tabIndex={on ? 0 : -1}
                  onClick={() => choose(p.id)}
                  onKeyDown={(e) => onTabKey(e, i)}
                  className={`min-h-[44px] rounded-full px-4 font-sans text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#87ff0b] md:px-5 ${
                    on ? "bg-[#87ff0b] text-[#020403]" : "text-[#c8d6cc] hover:text-[#f5fff8]"
                  }`}
                >
                  {p.label}
                </button>
              );
            })}
          </div>

          {/* No celular a tela já é estreita: o seletor só aparece do tablet para cima */}
          <div role="group" aria-label={c.devicesLabel} className="hidden rounded-full border border-white/10 bg-white/[0.03] p-1 md:flex">
            {(
              [
                ["desktop", c.desktop, Monitor],
                ["mobile", c.mobile, Smartphone],
              ] as const
            ).map(([id, label, Icon]) => {
              const on = device === id;
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setDevice(id)}
                  className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 font-sans text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#87ff0b] ${
                    on ? "bg-white/10 text-[#f5fff8]" : "text-[#9bada1] hover:text-[#f5fff8]"
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* A janela do navegador */}
        <div
          id="wn-live-frame"
          role="tabpanel"
          className={`mx-auto mt-6 overflow-hidden border border-white/10 bg-[#07100a] shadow-[0_40px_100px_-30px_rgba(135,255,11,0.25)] transition-[max-width,border-radius] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            phone ? "max-w-[400px] rounded-[32px]" : "max-w-5xl rounded-2xl"
          }`}
        >
          <div className="flex h-11 items-center gap-3 border-b border-white/[0.08] px-4">
            <span className="flex gap-2" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            </span>
            <span className="min-w-0 flex-1 truncate rounded bg-white/[0.06] px-3 py-1 text-center font-mono text-[11px] text-[#9bada1]">{page.display}</span>
            <a
              href={page.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${c.open}: ${page.label}`}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[#9bada1] transition-colors hover:bg-white/10 hover:text-[#87ff0b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#87ff0b]"
            >
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className={`relative w-full bg-[#020403] ${phone ? "h-[760px]" : "h-[72vh] min-h-[520px] max-h-[820px]"}`}>
            {active ? (
              <>
                {loading && (
                  <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
                    <span className="h-8 w-8 animate-spin rounded-full border-2 border-[#87ff0b]/30 border-t-[#87ff0b]" />
                  </div>
                )}
                <iframe
                  key={page.url}
                  src={page.url}
                  title={`${c.frameTitle}: ${page.label}`}
                  onLoad={() => setLoading(false)}
                  sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
                  referrerPolicy="strict-origin-when-cross-origin"
                  className={`relative h-full w-full border-0 transition-opacity duration-300 ${loading ? "opacity-0" : "opacity-100"}`}
                />
              </>
            ) : (
              <button
                type="button"
                onClick={() => setActive(true)}
                className="group absolute inset-0 block w-full overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#87ff0b]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`${ASSET}/${phone ? page.poster.replace("desktop", "mobile").replace("lp-hero", "lp-mobile") : page.poster}`}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className="h-full w-full object-cover object-top opacity-60 transition duration-500 group-hover:scale-[1.01] group-hover:opacity-45"
                />
                <span className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-t from-[#020403]/90 via-[#020403]/30 to-transparent px-6 text-center">
                  <span className="inline-flex h-14 items-center gap-2 rounded-full bg-[#87ff0b] px-7 font-sans text-base font-semibold text-[#020403] shadow-[0_12px_40px_-12px_rgba(135,255,11,0.7)] transition-transform group-hover:-translate-y-0.5">
                    <MousePointerClick className="h-5 w-5" aria-hidden="true" />
                    {c.load}
                  </span>
                  <span className="font-sans text-sm text-[#c8d6cc]">{c.loadHint}</span>
                </span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
