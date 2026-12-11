"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useLocale } from "@/lib/i18n/locale-context";
import { ThemeToggle } from "@/components/theme-toggle";
import { LanguageSwitcher } from "@/components/language-switcher";
import { SkipLink } from "@/components/skip-link";

export function CaseHeader({
  label,
}: {
  label?: string;
}) {
  const { t } = useLocale();
  const c = t.home.common;

  return (
    <>
    <SkipLink />
    <header className="fixed inset-x-0 top-0 z-30 border-b border-ink/[0.06] bg-canvas/80 backdrop-blur-xl">
      <div className="container flex h-14 items-center justify-between md:h-16">

        {/* Voltar ao portfólio */}
        <Link
          href="/"
          className="group flex min-h-11 items-center gap-2 text-sm font-medium text-ink/65 transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#622FFD]"
        >
          <ArrowLeft
            className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5"
            aria-hidden="true"
          />
          <span>{c.backToPortfolio}</span>
        </Link>

        {/* Logo central */}
        <Link
          href="/"
          className="flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#622FFD] focus-visible:ring-offset-2"
          aria-label={c.backToPortfolioAria}
        >
          <img
            src="/logo.svg"
            alt=""
            aria-hidden="true"
            className="h-7 w-7 shrink-0"
          />
          <span className="font-display text-base font-semibold text-ink">
            Jhon
          </span>
        </Link>

        {/* Identificador do case (desktop) + idioma, disponível em todo case */}
        <div className="flex items-center gap-4">
          <span className="hidden text-[11px] font-semibold uppercase tracking-[0.2em] text-ink/65 lg:block">
            {label}
          </span>
          <ThemeToggle />
          <LanguageSwitcher />
        </div>
      </div>
    </header>
    </>
  );
}
