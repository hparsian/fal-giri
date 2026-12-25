import type { DreamCategory, DreamSymbol } from "./types";
import { dreamsA } from "./dreams-a";
import { dreamsB } from "./dreams-b";

export const DREAM_CATEGORIES: {
  key: DreamCategory;
  label: string;
  icon: string;
  description: string;
}[] = [
  { key: "water", label: "آب و دریا", icon: "eye", description: "آب، دریا، باران و احساسات" },
  { key: "animals", label: "مار و حیوانات", icon: "cat", description: "مار، سگ، گربه، ماهی" },
  { key: "dead", label: "مردگان", icon: "sparkles", description: "فرد فوت‌شده، مردن، سوگ" },
  { key: "marriage", label: "ازدواج", icon: "heart", description: "عروسی، تعهد، پیوند" },
  { key: "pregnancy", label: "بارداری", icon: "star", description: "بارداری، زایمان، تولد" },
  { key: "money", label: "پول و طلا", icon: "crown", description: "پول، طلا، جواهر" },
  { key: "house", label: "خانه", icon: "home", description: "خانه، اتاق، در" },
  { key: "travel", label: "سفر", icon: "compass", description: "سفر، راه، وسیله‌ی نقلیه" },
  { key: "falling", label: "سقوط", icon: "flame", description: "افتادن، از دست دادن تعادل" },
  { key: "flying", label: "پرواز", icon: "feather", description: "پریدن، اوج گرفتن" },
  { key: "teeth", label: "دندان", icon: "sparkles", description: "دندان، افتادن، سلامت" },
  { key: "hair", label: "مو", icon: "feather", description: "مو، سفیدی، ریزش" },
  { key: "clothes", label: "لباس", icon: "crown", description: "لباس، رنگ، پوشش" },
  { key: "colors", label: "رنگ‌ها", icon: "palette", description: "رنگ‌ها و حال درونی" },
  { key: "numbers", label: "اعداد", icon: "hash", description: "اعداد و پیام‌های نمادین" },
  { key: "chase", label: "تعقیب و فرار", icon: "compass", description: "تعقیب، فرار، اضطراب" },
];

export const dreamSymbols: DreamSymbol[] = [...dreamsA, ...dreamsB];

export function getDream(slug: string): DreamSymbol | undefined {
  return dreamSymbols.find((d) => d.slug === slug);
}

export function dreamsByCategory(key: DreamCategory): DreamSymbol[] {
  return dreamSymbols.filter((d) => d.category === key);
}

/**
 * Finds dream symbols mentioned in a free-text dream description.
 * Matches on the symbol name and keywords; returns symbols ranked by number of hits.
 */
export function matchDreams(text: string, limit = 5): { symbol: DreamSymbol; hits: number }[] {
  const normalized = text.replace(/[\u064B-\u065F]/g, "").replace(/\u200c/g, " ");
  const tokens = normalized.split(/[\s،,.:;!؟?\-()«»\[\]\n]+/).filter(Boolean);
  const results: { symbol: DreamSymbol; hits: number }[] = [];
  for (const symbol of dreamSymbols) {
    let hits = 0;
    const terms = [symbol.name, ...symbol.keywords];
    for (const term of terms) {
      const t = term.replace(/\u200c/g, " ").trim();
      if (t.length < 2) continue;
      // Short terms (2 letters, e.g. "آب" or "مو") must match a whole word so
      // that "آبی" or "مورد" do not count as the symbol.
      const matched = t.length <= 2 ? tokens.includes(t) : normalized.includes(t);
      if (matched) hits++;
    }
    if (hits > 0) results.push({ symbol, hits });
  }
  return results.sort((a, b) => b.hits - a.hits).slice(0, limit);
}
