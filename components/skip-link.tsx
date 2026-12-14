"use client";

import { useLocale } from "@/lib/i18n/locale-context";

/* Primeiro item do Tab: leva direto ao conteúdo, pulando o cabeçalho (WCAG 2.4.1).
   Fica invisível até receber foco. Todas as páginas marcam o conteúdo com <main id="conteudo">. */
export function SkipLink() {
  const { t } = useLocale();
  return (
    <a
      href="#conteudo"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-full focus:bg-[#622FFD] focus:px-5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-white"
    >
      {t.home.common.skipToContent}
    </a>
  );
}
