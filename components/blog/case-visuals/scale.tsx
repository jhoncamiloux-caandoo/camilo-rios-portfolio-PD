"use client";

import { useRef, type ReactNode } from "react";
import { useReducedMotion, useScroll, useTransform } from "framer-motion";
import { TokenDiagram } from "@/components/cases/scale/lab/sc-hero";
import { ScBeforeAfter } from "@/components/cases/scale/lab/sc-before-after";
import { ScTokenArch } from "@/components/cases/scale/lab/sc-token-arch";
import { ScSystemInterface } from "@/components/cases/scale/lab/sc-system-interface";
import { Spacing } from "@/components/cases/scale/lab/sc-system-lab";
import { ComponentExplorer } from "@/components/cases/scale/ch-05b-playground";
import { ScA11y } from "@/components/cases/scale/lab/sc-a11y";
import { ContextCompare, ScAi } from "@/components/cases/scale/lab/sc-ai";
import { ScGrowth } from "@/components/cases/scale/lab/sc-growth";
import { ScOps } from "@/components/cases/scale/lab/sc-ops";
import { Ch10Results } from "@/components/cases/scale/ch-10-results";
import { useLocale } from "@/lib/i18n/locale-context";
import { Frame } from "./kit";

type P = { caption?: string };

/* O sistema se monta conforme a leitura avança. */
export function ScaHero({ caption }: P) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.6"] });
  const p = useTransform(scrollYProgress, (v) => (reduce ? 1 : v));
  return <Frame caption={caption}><div ref={ref} className="mx-auto max-w-3xl"><TokenDiagram p={p} /></div></Frame>;
}

export function ScaComponents({ caption }: P) {
  const c = useLocale().t.scaleLab.lab;
  const cats = [
    { label: c.categories.actions, ids: ["button"] },
    { label: c.categories.forms, ids: ["input", "select", "controls"] },
    { label: c.categories.navigation, ids: ["tabs"] },
    { label: c.categories.feedback, ids: ["toast", "feedback", "overlay"] },
    { label: c.categories.data, ids: ["badge"] },
  ];
  return <Frame caption={caption}><ComponentExplorer categories={cats} /></Frame>;
}

const framed = (node: ReactNode, tone: "dark" | "light" = "dark") =>
  function ScaleVisual({ caption }: P) {
    return <Frame tone={tone} caption={caption}>{node}</Frame>;
  };

export const ScaBefore = framed(<ScBeforeAfter embedded />);
export const ScaTokens = framed(<ScTokenArch embedded />, "light");
export const ScaLive = framed(<ScSystemInterface embedded />);
export const ScaSpacing = framed(<Spacing />);
export const ScaContrast = framed(<ScA11y embedded />, "light");
export const ScaAgent = framed(<ScAi embedded />);
export const ScaContext = framed(<ContextCompare embedded />);
export const ScaRules = framed(<ScOps embedded part="gov" />);
export const ScaFlow = framed(<ScOps embedded part="flow" />);
export const ScaResults = framed(<Ch10Results embedded />);
export const ScaCampaign = framed(<ScGrowth embedded />, "light");
