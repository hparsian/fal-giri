import type { Article, SuperstitionCategory } from "../types";
import { evilEye } from "./evil-eye";
import { luck } from "./luck";
import { magic } from "./magic";
import { animals } from "./animals";
import { home } from "./home";
import { love } from "./love";
import { numbers } from "./numbers";

export const superstitionCategories: SuperstitionCategory[] = [
  evilEye,
  luck,
  magic,
  animals,
  home,
  love,
  numbers,
];

export function getCategory(slug: string): SuperstitionCategory | undefined {
  return superstitionCategories.find((c) => c.slug === slug);
}

export function getSuperstitionArticle(
  categorySlug: string,
  articleSlug: string
): { category: SuperstitionCategory; article: Article } | undefined {
  const category = getCategory(categorySlug);
  if (!category) return undefined;
  const article = category.articles.find((a) => a.slug === articleSlug);
  if (!article) return undefined;
  return { category, article };
}

export const allSuperstitionArticles: {
  category: SuperstitionCategory;
  article: Article;
}[] = superstitionCategories.flatMap((category) =>
  category.articles.map((article) => ({ category, article }))
);

export const totalSuperstitionCount = allSuperstitionArticles.length;
