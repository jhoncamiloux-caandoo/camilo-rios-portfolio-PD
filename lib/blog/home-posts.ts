import { posts, toCard } from "./posts";

// Os 10 artigos mais recentes do blog próprio; "ver todos" leva a /blog.
// Home mostra só artigos com capa ilustrada.
// Destaques fixos primeiro; o restante segue por data.
const FEATURED = ["12-metricas-de-ux", "acessibilidade-digital-melhora-a-experiencia-de-todos", "design-alem-do-design-produto-growth-negocio", "ia-acelera-mas-ate-que-ponto", "design-systems-como-criar-e-manter"];
const withCover = posts.filter((p) => p.cover && !p.coverArt);
export const homePosts = [
  ...FEATURED.map((s) => withCover.find((p) => p.slug === s)).filter((p): p is (typeof posts)[number] => !!p),
  ...withCover.filter((p) => !FEATURED.includes(p.slug)).sort((a, b) => b.date.localeCompare(a.date)),
].slice(0, 10).map(toCard);
export const totalPosts = posts.length;
