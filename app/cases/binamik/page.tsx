"use client";

import { useLocale } from "@/lib/i18n/locale-context";
import { CaseHeader } from "@/components/case-lp/case-header";
import { NextCase } from "@/components/case-lp/next-case";
import { CaseFooter } from "@/components/case-lp/case-footer";
import { BK, BkHero, BkProblem, BkResearch, BkXpert, BkAlert, BkOrb, BkSystem, BkPlatform, BkResults, BkLearning, BkChapters } from "@/components/cases/binamik/bk";

export default function CaseBinamikPage() {
  const { t } = useLocale();
  const c = t.binamik;
  return (
    // overflow-x-clip (e não hidden) para não quebrar o scroll das figuras
    <div className="relative min-h-screen overflow-x-clip" style={{ background: BK.bg, color: BK.text }}>
      <CaseHeader label={c.nav.label} />
      <main id="conteudo">
      <BkChapters />
      <BkHero />
      <BkProblem />
      <BkResearch />
      <BkXpert />
      <BkAlert />
      <BkOrb />
      <BkSystem />
      <BkPlatform />
      <BkResults />
      <BkLearning />
      <NextCase eyebrow={c.nextCase.eyebrow} title={c.nextCase.title} description={c.nextCase.description} href="/cases/clint-site" />
      </main>
      <CaseFooter />
    </div>
  );
}
