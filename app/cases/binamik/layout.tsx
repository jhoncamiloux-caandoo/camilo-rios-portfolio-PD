import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Case: Binamik Xpert & Orb · UX/UI, IA e Design System",
  description:
    "Como o Xpert passou a montar roteiros de turismo sem conflito de horário e o Orb organizou a operação por trás da venda: +22% nas vendas online, −30% em problemas pós-venda e −46% no tempo das tarefas.",
  keywords: ["Product Design", "UX/UI", "UX Research", "Design System", "Storybook", "IA", "Turismo", "SaaS B2B", "Binamik"],
  openGraph: {
    title: "Case: Binamik Xpert & Orb · Jhon Camilo Rios",
    description: "A IA que impede o viajante de perder o passeio, e a plataforma que organiza a operação por trás dela.",
    locale: "pt_BR",
    type: "article",
    images: [{ url: "/cases/binamik/orb-hero.webp", width: 1600, height: 1076 }],
  },
  alternates: { canonical: "/cases/binamik" },
};

export default function CaseBinamikLayout({ children }: { children: React.ReactNode }) {
  return children;
}
