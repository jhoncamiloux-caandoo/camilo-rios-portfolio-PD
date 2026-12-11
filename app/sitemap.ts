import type { MetadataRoute } from "next";
import { posts } from "@/lib/blog/posts";
import { isOnPrimary } from "@/lib/blog/canonical";

const BASE_URL = "https://camilo-rios-portfolio.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "", priority: 1, changeFrequency: "monthly" as const },
    { path: "/cases/acquire", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/cases/intelligence", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/cases/scale", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/cases/whatsapp-next", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/cases/servientrega", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/cases/binamik", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/cases/clint-site", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/blog", priority: 0.7, changeFrequency: "weekly" as const },
    // Só artigos cujo endereço oficial é este site; os demais estão no sitemap do blog principal.
    ...posts.filter((p) => !isOnPrimary(p.slug)).map((p) => ({ path: `/blog/${p.slug}`, priority: 0.6, changeFrequency: "yearly" as const, lastModified: new Date(p.updated ?? p.date) })),
  ];

  return routes.map((route) => ({
    url: `${BASE_URL}${route.path}`,
    lastModified: "lastModified" in route && route.lastModified ? route.lastModified : new Date(),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
