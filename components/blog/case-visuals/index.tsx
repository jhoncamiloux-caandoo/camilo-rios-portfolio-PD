"use client";

import dynamic from "next/dynamic";
import type { ComponentType } from "react";

/* Visuais dos cases dentro dos artigos. Cada um vira um pedaço de código à parte:
   só baixa no artigo que usa, e o texto continua no HTML do servidor. */
type V = ComponentType<{ caption?: string }>;

const VISUALS: Record<string, V> = {
  "acquire-path": dynamic(() => import("./acquire").then((m) => m.AcqPath)),
  "acquire-friction": dynamic(() => import("./acquire").then((m) => m.AcqFriction)),
  "acquire-discovery": dynamic(() => import("./acquire").then((m) => m.AcqDiscovery)),
  "acquire-video": dynamic(() => import("./acquire").then((m) => m.AcqVideo)),
  "acquire-annotated": dynamic(() => import("./acquire").then((m) => m.AcqAnnotated)),
  "acquire-sections": dynamic(() => import("./acquire").then((m) => m.AcqSections)),
  "acquire-cta": dynamic(() => import("./acquire").then((m) => m.AcqCta)),
  "acquire-typebot": dynamic(() => import("./acquire").then((m) => m.AcqTypebot)),
  "acquire-flow": dynamic(() => import("./acquire").then((m) => m.AcqFlow)),
  "acquire-loop": dynamic(() => import("./acquire").then((m) => m.AcqLoop)),
  "acquire-results": dynamic(() => import("./acquire").then((m) => m.AcqResults)),
  "intelligence-crm": dynamic(() => import("./intelligence").then((m) => m.IntCrm)),
  "intelligence-problem": dynamic(() => import("./intelligence").then((m) => m.IntProblem)),
  "intelligence-states": dynamic(() => import("./intelligence").then((m) => m.IntStates)),
  "intelligence-approve": dynamic(() => import("./intelligence").then((m) => m.IntApprove)),
  "intelligence-why": dynamic(() => import("./intelligence").then((m) => m.IntWhy)),
  "intelligence-autonomy": dynamic(() => import("./intelligence").then((m) => m.IntAutonomy)),
  "intelligence-demo": dynamic(() => import("./intelligence").then((m) => m.IntDemo)),
  "intelligence-agents": dynamic(() => import("./intelligence").then((m) => m.IntAgents)),
  "intelligence-real": dynamic(() => import("./intelligence").then((m) => m.IntReal)),
  "intelligence-metrics": dynamic(() => import("./intelligence").then((m) => m.IntMetrics)),
  "scale-hero": dynamic(() => import("./scale").then((m) => m.ScaHero)),
  "scale-before": dynamic(() => import("./scale").then((m) => m.ScaBefore)),
  "scale-tokens": dynamic(() => import("./scale").then((m) => m.ScaTokens)),
  "scale-live": dynamic(() => import("./scale").then((m) => m.ScaLive)),
  "scale-spacing": dynamic(() => import("./scale").then((m) => m.ScaSpacing)),
  "scale-components": dynamic(() => import("./scale").then((m) => m.ScaComponents)),
  "scale-contrast": dynamic(() => import("./scale").then((m) => m.ScaContrast)),
  "scale-agent": dynamic(() => import("./scale").then((m) => m.ScaAgent)),
  "scale-context": dynamic(() => import("./scale").then((m) => m.ScaContext)),
  "scale-rules": dynamic(() => import("./scale").then((m) => m.ScaRules)),
  "scale-flow": dynamic(() => import("./scale").then((m) => m.ScaFlow)),
  "scale-results": dynamic(() => import("./scale").then((m) => m.ScaResults)),
  "scale-campaign": dynamic(() => import("./scale").then((m) => m.ScaCampaign)),
};

export function CaseVisual({ id, caption }: { id: string; caption?: string }) {
  const C = VISUALS[id];
  return C ? <C caption={caption} /> : null;
}
