import type { Metadata } from "next";
import { posts, CATEGORIES } from "@/lib/blog/posts";
import { SERIES, coverSmall } from "@/lib/blog/series";
import { Jornal, type JPost, type JSeries } from "@/components/blog/jornal/jornal";
import { jornalFonts } from "@/components/blog/jornal/fonts";

/* Teste: o blog como uma publicação editorial viva (recortes, fita, marca-texto, carimbo).
   Fora do índice até aprovar. */
export const metadata: Metadata = {
  title: "O Diário do Produto (teste)",
  robots: { index: false, follow: false },
};

export default function JornalPage() {
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  const list: JPost[] = sorted.map((p) => ({
    slug: p.slug,
    title: p.title,
    description: p.description,
    date: p.date,
    category: CATEGORIES[p.category],
    cover: p.cover,
    thumb: coverSmall(p),
    summary: p.summary?.[0],
  }));
  const series: JSeries[] = SERIES.map((s) => ({
    id: s.id,
    title: s.title,
    intro: s.intro,
    items: s.slugs.map((slug) => list.find((p) => p.slug === slug)).filter((p): p is JPost => !!p),
  })).filter((s) => s.items.length);
  return (
    <div className={jornalFonts}>
      <Jornal posts={list} series={series} categories={Object.values(CATEGORIES)} />
    </div>
  );
}
