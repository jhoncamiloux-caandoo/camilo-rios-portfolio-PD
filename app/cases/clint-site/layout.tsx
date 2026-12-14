import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Case: Site da Clint 2026 · UX, UI, Design System e Motion",
  description:
    "Como o novo useclint.com foi pensado para vender IA a donos de pequenas empresas que desconfiam de IA: objetivos, jornada, arquitetura, anatomia de página, registro de decisões, motion e mobile, do Figma ao código publicado.",
  keywords: ["Product Design", "UX/UI", "UX Research", "Design System", "Motion Design", "Arquitetura da informação", "Site institucional", "SaaS", "IA", "Clint"],
  openGraph: {
    title: "Case: Site da Clint 2026 · Jhon Camilo Rios",
    description: "Como vender IA para quem desconfia de IA: o novo useclint.com, do porquê ao código publicado.",
    locale: "pt_BR",
    type: "article",
    images: [{ url: "/cases/clint-site/page-home.webp", width: 1200, height: 750 }],
  },
  alternates: { canonical: "/cases/clint-site" },
};

export default function CaseClintSiteLayout({ children }: { children: React.ReactNode }) {
  return children;
}
