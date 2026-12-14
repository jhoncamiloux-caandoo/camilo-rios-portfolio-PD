"use client";

import { useLocale } from "@/lib/i18n/locale-context";
import { CaseHeader } from "@/components/case-lp/case-header";
import { NextCase } from "@/components/case-lp/next-case";
import { CaseFooter } from "@/components/case-lp/case-footer";
import {
  CS,
  CsArchitecture,
  CsChapters,
  CsDecisions,
  CsHero,
  CsLearning,
  CsMobile,
  CsMotion,
  CsNext,
  CsObjectives,
  CsPeople,
  CsProblem,
  CsSystem,
} from "@/components/cases/clint-site/cs";

export default function CaseClintSitePage() {
  const { t } = useLocale();
  const c = t.clintSite;
  return (
    // overflow-x-clip (e não hidden) para não quebrar o sticky da anatomia
    <div className="relative min-h-screen overflow-x-clip" style={{ background: CS.bg, color: CS.text }}>
      <CaseHeader label={c.nav.label} />
      <main id="conteudo">
        <CsChapters />
        <CsHero />
        <CsProblem />
        <CsObjectives />
        <CsPeople />
        <CsArchitecture />
        <CsSystem />
        <CsDecisions />
        <CsMotion />
        <CsMobile />
        <CsNext />
        <CsLearning />
        <NextCase eyebrow={c.nextCase.eyebrow} title={c.nextCase.title} description={c.nextCase.description} href="/cases/servientrega" />
      </main>
      <CaseFooter />
    </div>
  );
}
