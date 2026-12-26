export type ContentBlock = {
  heading?: string;
  paragraphs?: string[];
  list?: string[];
};

export type FaqItem = { q: string; a: string };

export type Article = {
  slug: string;
  title: string;
  summary: string;
  quick: string;
  minutes: number;
  updated: string;
  body: ContentBlock[];
  faq: FaqItem[];
  related?: string[];
};

export type SuperstitionCategory = {
  slug: string;
  title: string;
  short: string;
  description: string;
  icon: string;
  sources: string[];
  articles: Article[];
};

export type DreamCategory =
  | "water"
  | "animals"
  | "dead"
  | "marriage"
  | "pregnancy"
  | "money"
  | "house"
  | "travel"
  | "falling"
  | "flying"
  | "teeth"
  | "hair"
  | "clothes"
  | "colors"
  | "numbers"
  | "chase";

export type DreamSymbol = {
  slug: string;
  name: string;
  category: DreamCategory;
  keywords: string[];
  summary: string;
  quick: string;
  views: { label: string; text: string }[];
  psychological?: string;
  faq: FaqItem[];
};

export type SymbolEntry = {
  slug: string;
  name: string;
  icon: string;
  summary: string;
  quick: string;
  cultures: { label: string; text: string }[];
  meanings: string[];
  didYouKnow: string;
  faq: FaqItem[];
};

export type CountryEntry = {
  slug: string;
  name: string;
  localName?: string;
  flag: string;
  summary: string;
  intro: string;
  beliefs: string[];
  fortune: string[];
  lucky: string[];
  unlucky: string[];
  legends: string[];
  rituals: string[];
  sources: string[];
};

export type StoryEntry = {
  slug: string;
  title: string;
  kind: string;
  summary: string;
  ageOrRegion: string;
  body: string[];
  note: string;
};

export type QuizQuestion = {
  q: string;
  options: { label: string; score: Record<string, number> }[];
};

export type QuizEntry = {
  slug: string;
  title: string;
  summary: string;
  icon: string;
  minutes: number;
  kind: "entertainment" | "reflection";
  note: string;
  questions: QuizQuestion[];
  results: { key: string; title: string; text: string }[];
};
