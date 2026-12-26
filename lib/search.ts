import { superstitionCategories } from "@/lib/data/superstitions";
import { dreamSymbols } from "@/lib/data/dreams";
import { symbols } from "@/lib/data/symbols";
import { countries } from "@/lib/data/countries";
import { stories } from "@/lib/data/stories";
import { quizzes } from "@/lib/data/quizzes";
import { tools } from "@/lib/data/tools";
import { normalizeFa } from "@/lib/utils";

export type SearchResult = {
  title: string;
  href: string;
  kind: string;
  description: string;
  score: number;
};

type IndexEntry = Omit<SearchResult, "score"> & { tokens: string };

let cachedIndex: IndexEntry[] | null = null;

export function buildIndex(): IndexEntry[] {
  if (cachedIndex) return cachedIndex;
  const list: IndexEntry[] = [];

  for (const cat of superstitionCategories) {
    list.push({
      title: cat.title,
      href: `/superstitions/${cat.slug}`,
      kind: "دسته‌بندی",
      description: cat.description,
      tokens: normalizeFa(`${cat.title} ${cat.short} ${cat.description}`),
    });
    for (const a of cat.articles) {
      list.push({
        title: a.title,
        href: `/superstitions/${cat.slug}/${a.slug}`,
        kind: "دانشنامه",
        description: a.summary,
        tokens: normalizeFa(
          `${a.title} ${a.summary} ${a.quick} ${a.faq.map((f) => f.q).join(" ")} ${cat.title}`
        ),
      });
    }
  }
  for (const d of dreamSymbols) {
    list.push({
      title: `تعبیر خواب ${d.name}`,
      href: `/dream-meaning/${d.slug}`,
      kind: "تعبیر خواب",
      description: d.quick,
      tokens: normalizeFa(`تعبیر خواب ${d.name} ${d.keywords.join(" ")} ${d.summary} ${d.quick}`),
    });
  }
  for (const s of symbols) {
    list.push({
      title: `نماد ${s.name}`,
      href: `/symbols/${s.slug}`,
      kind: "نماد",
      description: s.summary,
      tokens: normalizeFa(`${s.name} ${s.summary} ${s.quick} ${s.meanings.join(" ")}`),
    });
  }
  for (const c of countries) {
    list.push({
      title: `باورهای ${c.name}`,
      href: `/countries/${c.slug}`,
      kind: "کشور",
      description: c.summary,
      tokens: normalizeFa(`${c.name} ${c.intro} ${c.summary} ${c.beliefs.join(" ")}`),
    });
  }
  for (const st of stories) {
    list.push({
      title: st.title,
      href: `/stories/${st.slug}`,
      kind: "داستان",
      description: st.summary,
      tokens: normalizeFa(`${st.title} ${st.kind} ${st.summary} ${st.body.join(" ")}`),
    });
  }
  for (const q of quizzes) {
    list.push({
      title: q.title,
      href: `/quizzes/${q.slug}`,
      kind: "آزمون",
      description: q.summary,
      tokens: normalizeFa(`${q.title} ${q.summary}`),
    });
  }
  for (const t of tools) {
    list.push({
      title: t.title,
      href: t.href,
      kind: "ابزار",
      description: t.description,
      tokens: normalizeFa(`${t.title} ${t.short} ${t.description}`),
    });
  }
  cachedIndex = list;
  return list;
}

export function searchAll(query: string, limit = 30): SearchResult[] {
  const q = normalizeFa(query);
  if (!q) return [];
  const terms = q.split(" ").filter((t) => t.length >= 2);
  const index = buildIndex();
  const results: SearchResult[] = [];
  for (const entry of index) {
    const normTitle = normalizeFa(entry.title);
    let score = 0;
    if (normTitle === q) score += 100;
    else if (normTitle.includes(q)) score += 50;
    if (entry.tokens.includes(q)) score += 20;
    for (const t of terms) {
      if (normTitle.includes(t)) score += 12;
      else if (entry.tokens.includes(t)) score += 4;
    }
    if (score > 0) results.push({ ...entry, score });
  }
  return results.sort((a, b) => b.score - a.score).slice(0, limit);
}
