/* Gera i18n-work/pt/<slug>.json a partir dos posts (fonte para traduzir EN/ES).
   Uso: npx tsx scripts/blog-i18n-export.mts [slug ...]  (sem slug: todos) */
import fs from "fs";
import { posts } from "../lib/blog/posts";

const only = process.argv.slice(2);
fs.mkdirSync("i18n-work/pt", { recursive: true });
for (const p of posts) {
  if (only.length && !only.includes(p.slug)) continue;
  const o: Record<string, unknown> = { slug: p.slug, title: p.title, description: p.description };
  if (p.updateNote) o.updateNote = p.updateNote;
  if (p.summary?.length) o.summary = p.summary;
  o.related = { title: p.related.title, body: p.related.body };
  o.blocks = p.blocks;
  fs.writeFileSync(`i18n-work/pt/${p.slug}.json`, JSON.stringify(o, null, 1));
}
console.log("ok");
