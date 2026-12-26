export type Lang = 'fa' | 'en';

export type FortuneType =
  | 'hafez'
  | 'rumi'
  | 'coffee'
  | 'istikhara'
  | 'tarot'
  | 'dream'
  | 'astrology';

export type AppView =
  | 'home'
  | 'tarot'
  | 'hafez'
  | 'rumi'
  | 'coffee'
  | 'dreams'
  | 'astrology'
  | 'encyclopedia'
  | 'countries'
  | 'istikhara'
  | 'ai'
  | 'history'
  | 'plans'
  | 'admin';

export type IntentionCategory = 'general' | 'work' | 'relationship' | 'travel' | 'trade';

export interface Couplet {
  first: string;
  second: string;
}

export interface GlossaryEntry {
  word: string;
  meaning: string;
}

export interface CategoryNotes {
  general: string;
  work: string;
  relationship: string;
  travel: string;
}

export interface PoemFortune {
  id: string;
  poet: 'hafez' | 'rumi';
  reference: string;
  matla: string;
  theme: string;
  couplets: Couplet[];
  interpretation: string;
  guidance: string;
  omen: 'خوش‌یمن' | 'امیدوارکننده' | 'پندآموز';
  glossary: GlossaryEntry[];
  categoryNotes: CategoryNotes;
}

export type CoffeeSymbolKey =
  | 'bird'
  | 'key'
  | 'path'
  | 'moon'
  | 'tree'
  | 'heart'
  | 'star'
  | 'ship'
  | 'fish'
  | 'eye'
  | 'bridge'
  | 'candle'
  | 'mirror'
  | 'feather'
  | 'mountain'
  | 'crown'
  | 'ring'
  | 'book'
  | 'butterfly'
  | 'gate';

export interface CoffeeSymbol {
  id: CoffeeSymbolKey;
  name: string;
  shortTitle: string;
  meaning: string;
  guidance: string;
  energy: 'گشایش' | 'روشنی' | 'تأمل';
}

export interface CoffeePositionSlot {
  id: 'rim' | 'middle' | 'base';
  label: string;
  timeframe: string;
  x: number;
  y: number;
  symbol: CoffeeSymbol;
}

export interface CoffeeReading {
  id: string;
  slots: CoffeePositionSlot[];
  summary: string;
  pairInsight: string;
  omen: 'خوش‌یمن' | 'امیدوارکننده' | 'پندآموز';
}

export type IstikharaRulingKey = 'very_good' | 'good' | 'moderate' | 'bad' | 'very_bad';

export type IstikharaMethod = 'quran' | 'tasbih';

export interface IstikharaEntry {
  id: string;
  surahName: string;
  surahNumber: number;
  ayahNumber: number;
  ayahLabel: string;
  pageNumber: number;
  arabicText: string;
  translation: string;
  ruling: IstikharaRulingKey;
  rulingLabel: 'بسیار خوب' | 'خوب' | 'میانه / با احتیاط' | 'بد / نهی' | 'بسیار بد';
  generalMeaning: string;
  workMeaning: string;
  marriageMeaning: string;
  cautionNote: string;
  sourceNote: string;
}

export interface TasbihResult {
  id: string;
  remainder: 1 | 2 | 3;
  countPulled: number;
  ruling: 'good' | 'moderate' | 'bad';
  rulingLabel: 'خوب' | 'میانه / با مشورت' | 'ترک / نهی';
  title: string;
  meaning: string;
  guidance: string;
}

export interface SavedReading {
  id: string;
  contentKey: string;
  type: FortuneType;
  title: string;
  excerpt: string;
  interpretation: string;
  guidance: string;
  intention: string;
  category?: IntentionCategory;
  note?: string;
  omen: string;
  rulingGroup?: 'good' | 'moderate' | 'bad';
  reference: string;
  createdAt: string;
  favorite: boolean;
  couplets?: Couplet[];
  coffeeSymbols?: Array<{
    id: CoffeeSymbolKey;
    name: string;
    position: string;
    meaning: string;
  }>;
  pairInsight?: string;
  istikharaMethod?: IstikharaMethod;
  arabicText?: string;
  translation?: string;
  payload?: Record<string, unknown>;
}
