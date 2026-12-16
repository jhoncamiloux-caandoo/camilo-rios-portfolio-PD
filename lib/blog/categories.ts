/* Separado de posts.ts para o navegador não baixar o texto de todos os artigos junto. */
export type Category = "ux" | "ai" | "growth" | "ds" | "career";

export const CATEGORIES: Record<Category, string> = {
  ux: "Product Design & UX",
  ai: "AI + Design",
  growth: "Growth & CRO",
  ds: "Design Systems",
  career: "Carreira",
};
