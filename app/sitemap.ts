import type { MetadataRoute } from "next";
import { allSuperstitionArticles, superstitionCategories } from "@/lib/data/superstitions";
import { dreamSymbols } from "@/lib/data/dreams";
import { symbols } from "@/lib/data/symbols";
import { countries } from "@/lib/data/countries";
import { stories } from "@/lib/data/stories";
import { quizzes } from "@/lib/data/quizzes";
import { zodiacSigns } from "@/lib/data/astrology";
import { tools } from "@/lib/data/tools";
import { SITE_URL } from "@/lib/utils";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_URL.replace(/\/$/, "");
  const now = new Date();
  const urls: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: now, changeFrequency: "daily", priority: 1 },
    { url: `${base}/tools`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/superstitions`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/dream-meaning`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/astrology`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    { url: `${base}/astrology/chinese`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/astrology/compatibility`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/symbols`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/countries`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/stories`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    { url: `${base}/quizzes`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    { url: `${base}/history`, lastModified: now, changeFrequency: "monthly", priority: 0.3 },
    { url: `${base}/premium`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${base}/about`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
    { url: `${base}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/sources`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
  ];

  for (const t of tools) {
    urls.push({ url: `${base}${t.href}`, lastModified: now, changeFrequency: "weekly", priority: t.popular ? 0.9 : 0.7 });
  }
  for (const c of superstitionCategories) {
    urls.push({ url: `${base}/superstitions/${c.slug}`, lastModified: now, changeFrequency: "weekly", priority: 0.8 });
  }
  for (const { category, article } of allSuperstitionArticles) {
    urls.push({
      url: `${base}/superstitions/${category.slug}/${article.slug}`,
      lastModified: new Date(article.updated),
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }
  for (const d of dreamSymbols) {
    urls.push({ url: `${base}/dream-meaning/${d.slug}`, lastModified: now, changeFrequency: "monthly", priority: 0.7 });
  }
  for (const s of symbols) {
    urls.push({ url: `${base}/symbols/${s.slug}`, lastModified: now, changeFrequency: "monthly", priority: 0.7 });
  }
  for (const c of countries) {
    urls.push({ url: `${base}/countries/${c.slug}`, lastModified: now, changeFrequency: "monthly", priority: 0.7 });
  }
  for (const s of stories) {
    urls.push({ url: `${base}/stories/${s.slug}`, lastModified: now, changeFrequency: "monthly", priority: 0.6 });
  }
  for (const q of quizzes) {
    urls.push({ url: `${base}/quizzes/${q.slug}`, lastModified: now, changeFrequency: "monthly", priority: 0.6 });
  }
  for (const z of zodiacSigns) {
    urls.push({ url: `${base}/astrology/${z.slug}`, lastModified: now, changeFrequency: "daily", priority: 0.8 });
  }
  return urls;
}
