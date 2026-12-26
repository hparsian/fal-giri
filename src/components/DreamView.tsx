import { useEffect, useMemo, useState } from 'react';
import { Bookmark, Moon, Search } from 'lucide-react';
import {
  DREAM_CATEGORIES,
  DREAM_SYMBOLS,
  searchDreamSymbols,
  type DreamSymbolItem,
} from '../data/dreams';
import type { Lang, SavedReading } from '../types';
import { CelestialCanvas } from './CelestialCanvas';
import dreamsImg from '../assets/images/falgir_dreams_moon_1798288819480.jpg';

interface DreamViewProps {
  lang: Lang;
  savedContentKeys: Set<string>;
  onSaveReading: (reading: SavedReading) => void;
}

const DREAM_MOODS = ['آرامش‌بخش', 'مبهم', 'اضطراب‌آور', 'تکراری'];

export function DreamView({ lang, savedContentKeys, onSaveReading }: DreamViewProps) {
  const isFa = lang === 'fa';
  const [symbols, setSymbols] = useState<DreamSymbolItem[]>(DREAM_SYMBOLS);
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');
  const [activeSlug, setActiveSlug] = useState<string>(DREAM_SYMBOLS[0]?.slug ?? '');
  const [journalText, setJournalText] = useState('');
  const [journalMood, setJournalMood] = useState(DREAM_MOODS[0]);
  const [journalSaved, setJournalSaved] = useState(false);

  useEffect(() => {
    let mounted = true;
    const loadFromDb = async () => {
      try {
        const res = await fetch('/api/dream-symbols');
        if (!res.ok) return;
        const data = (await res.json()) as {
          symbols?: Array<{
            slug: string;
            category: string;
            categoryFa?: string;
            nameFa: string;
            nameEn: string;
            keywords?: string[] | string;
            shortMeaningFa: string;
            traditionalFa: string;
            psychologicalFa?: string;
            psychologicalPerspectiveFa?: string;
            culturalComparisonFa: string;
          }>;
        };
        if (mounted && Array.isArray(data.symbols) && data.symbols.length >= DREAM_SYMBOLS.length) {
          const catMap = new Map(DREAM_CATEGORIES.map((c) => [c.id, c.labelFa]));
          setSymbols(
            data.symbols.map((row) => ({
              slug: row.slug,
              category: row.category,
              categoryFa: row.categoryFa ?? catMap.get(row.category) ?? row.category,
              nameFa: row.nameFa,
              nameEn: row.nameEn,
              keywords: Array.isArray(row.keywords)
                ? row.keywords
                : typeof row.keywords === 'string' && row.keywords.trim()
                  ? row.keywords.split(',').map((k) => k.trim()).filter(Boolean)
                  : [row.nameFa, row.nameEn.toLowerCase(), row.shortMeaningFa],
              shortMeaningFa: row.shortMeaningFa,
              traditionalFa: row.traditionalFa,
              psychologicalFa: row.psychologicalFa ?? row.psychologicalPerspectiveFa ?? '',
              culturalComparisonFa: row.culturalComparisonFa,
            })),
          );
        }
      } catch {
        // Keep full 40-symbol bundled dictionary
      }
    };
    void loadFromDb();
    return () => {
      mounted = false;
    };
  }, []);

  const filtered = useMemo(() => {
    if (symbols === DREAM_SYMBOLS) {
      return searchDreamSymbols(query, category);
    }
    const q = query.trim().toLowerCase();
    return symbols.filter((item) => {
      if (category !== 'all' && item.category !== category) return false;
      if (!q) return true;
      return `${item.nameFa} ${item.nameEn} ${item.keywords.join(' ')} ${item.shortMeaningFa} ${item.traditionalFa}`
        .toLowerCase()
        .includes(q);
    });
  }, [symbols, query, category]);

  const activeItem = filtered.find((s) => s.slug === activeSlug) ?? filtered[0] ?? null;

  const handleSaveSymbol = (item: DreamSymbolItem) => {
    const contentKey = `dream:${item.slug}`;
    if (savedContentKeys.has(contentKey)) return;
    onSaveReading({
      id: `dream-${item.slug}-${Date.now()}`,
      contentKey,
      type: 'dream',
      title: isFa ? `تعبیر خواب: ${item.nameFa}` : `Dream Symbol: ${item.nameEn}`,
      excerpt: item.shortMeaningFa,
      interpretation: `${item.traditionalFa}\n\n${item.psychologicalFa}`,
      guidance: item.culturalComparisonFa,
      intention: journalText.trim(),
      omen: isFa ? 'نمادشناسی خواب' : 'Dream Reflection',
      reference: item.categoryFa,
      createdAt: new Date().toISOString(),
      favorite: false,
    });
  };

  const handleSaveJournal = () => {
    const text = journalText.trim();
    if (!text) return;
    const id = `dream-journal-${Date.now()}`;
    onSaveReading({
      id,
      contentKey: `dream:journal:${id}`,
      type: 'dream',
      title: isFa ? `دفترچه خواب (${journalMood}): ${text.slice(0, 26)}${text.length > 26 ? '…' : ''}` : `Dream Journal`,
      excerpt: text.slice(0, 140),
      interpretation: text,
      guidance: isFa
        ? 'مرور نوشته‌های خواب پس از چند روز می‌تواند الگوهای ذهنی و احساسی را روشن‌تر کند.'
        : 'Reviewing dream notes highlights recurring emotional themes.',
      intention: activeItem ? (isFa ? `نماد مرتبط: ${activeItem.nameFa}` : activeItem.nameEn) : '',
      omen: journalMood,
      reference: isFa ? 'دفترچه خواب' : 'Dream Journal',
      createdAt: new Date().toISOString(),
      favorite: false,
    });
    setJournalText('');
    setJournalSaved(true);
    window.setTimeout(() => setJournalSaved(false), 2600);
  };

  const popularShortcuts = ['مار', 'پرواز', 'دندان', 'آب', 'آتش', 'مرگ'];

  return (
    <section className="relative min-h-[82vh] overflow-hidden bg-[#080D1A] text-[#F5EFE4]">
      <CelestialCanvas density={45} />
      <div className="relative mx-auto max-w-[1240px] px-6 py-12 lg:py-16">
        <div className="grid items-end gap-8 border-b border-[#D6B36A]/25 pb-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.18em] text-[#D6B36A]">
              {isFa
                ? `${symbols.length.toLocaleString('fa-IR')} نماد سه‌زاویه · سنتی، بازتابی و جهانی`
                : `${symbols.length} Symbols · Traditional, Reflective & Global`}
            </p>
            <h1 className="mt-2.5 font-poetry text-4xl font-bold text-[#F5EFE4] lg:text-5xl">
              {isFa ? 'فرهنگ جامع تعبیر خواب' : 'Dream Interpretation Dictionary'}
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-8 text-[#9BA5B8]">
              {isFa
                ? 'نمادهای خواب را از سه زاویه سنتی، روان‌شناسی بازتابی و فرهنگ‌های جهان بخوانید. این بخش جایگزین تشخیص پزشکی نیست.'
                : 'Explore dream motifs through folklore, reflective psychology, and global traditions.'}
            </p>

            <div className="relative mt-6 max-w-xl">
              <Search
                className={`pointer-events-none absolute top-1/2 h-4 w-4 -translate-y-1/2 text-[#D6B36A] ${
                  isFa ? 'right-3.5' : 'left-3.5'
                }`}
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  isFa ? 'جست‌وجوی نماد خواب (مار، باران، کلید، آینه...)' : 'Search dream symbols...'
                }
                className={`min-h-[48px] w-full border border-[#D6B36A]/35 bg-[#0D1526] py-2.5 text-sm text-[#F5EFE4] placeholder:text-[#9BA5B8]/70 focus:border-[#F0DCA7] focus:outline-none ${
                  isFa ? 'pl-4 pr-11' : 'pl-11 pr-4'
                }`}
              />
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
              <span className="text-[#9BA5B8]">{isFa ? 'پرجست‌وجو:' : 'Quick:'}</span>
              {popularShortcuts.map((word) => (
                <button
                  key={word}
                  type="button"
                  onClick={() => {
                    setCategory('all');
                    setQuery(word);
                  }}
                  className="border border-[#D6B36A]/25 bg-[#0D1526] px-2.5 py-1 text-[#F0DCA7] hover:border-[#D6B36A]"
                >
                  {word}
                </button>
              ))}
            </div>
          </div>

          <figure className="overflow-hidden border border-[#D6B36A]/35 bg-[#0D1526] lg:col-span-5">
            <div className="aspect-[16/9]">
              <img
                src={dreamsImg}
                alt={isFa ? 'هلال ماه بر فراز دریای شب از قاب طاق ایرانی' : 'Crescent moon over calm sea'}
                className="h-full w-full object-cover"
              />
            </div>
          </figure>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {DREAM_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategory(cat.id)}
              className={`min-h-[38px] border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                cat.id === category
                  ? 'border-[#D6B36A] bg-[#D6B36A] text-[#080D1A]'
                  : 'border-[#D6B36A]/20 bg-[#0D1526] text-[#9BA5B8] hover:text-[#F5EFE4]'
              }`}
            >
              {isFa ? cat.labelFa : cat.labelEn}
            </button>
          ))}
        </div>

        <div className="mt-8 grid items-start gap-8 lg:grid-cols-12">
          <div className="max-h-[680px] divide-y divide-[#D6B36A]/15 overflow-y-auto border border-[#D6B36A]/25 bg-[#0D1526]/90 lg:col-span-5">
            {filtered.length === 0 ? (
              <div className="p-8 text-center text-sm text-[#9BA5B8]">
                {isFa ? 'نمادی با این عبارت یافت نشد.' : 'No matching dream symbols found.'}
              </div>
            ) : (
              filtered.map((item) => {
                const active = activeItem?.slug === item.slug;
                return (
                  <button
                    key={item.slug}
                    type="button"
                    onClick={() => setActiveSlug(item.slug)}
                    className={`block w-full p-5 text-start transition-colors ${
                      active ? 'bg-[#D6B36A]/18' : 'hover:bg-[#152038]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="font-poetry text-xl font-bold text-[#F5EFE4]">
                        {isFa ? item.nameFa : item.nameEn}
                      </h2>
                      <span className="text-[11px] text-[#D6B36A]">{item.categoryFa}</span>
                    </div>
                    <p className="mt-1.5 text-xs leading-6 text-[#9BA5B8]">{item.shortMeaningFa}</p>
                  </button>
                );
              })
            )}
          </div>

          <div className="space-y-6 lg:col-span-7">
            {activeItem ? (
              <article className="obsidian-panel p-7 sm:p-9">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#D6B36A]/25 pb-5">
                  <div>
                    <p className="text-xs font-medium text-[#D6B36A]">{activeItem.categoryFa}</p>
                    <h2 className="mt-1.5 font-poetry text-3xl font-bold text-[#F5EFE4]">
                      {isFa ? activeItem.nameFa : activeItem.nameEn}
                    </h2>
                    <p className="mt-1 text-xs text-[#9BA5B8]">
                      {isFa ? activeItem.nameEn : activeItem.nameFa}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleSaveSymbol(activeItem)}
                    disabled={savedContentKeys.has(`dream:${activeItem.slug}`)}
                    className={`inline-flex min-h-[38px] items-center gap-1.5 border px-4 text-xs font-medium ${
                      savedContentKeys.has(`dream:${activeItem.slug}`)
                        ? 'border-[#6EE7B7]/40 text-[#6EE7B7]'
                        : 'border-[#D6B36A]/55 text-[#F0DCA7] hover:bg-[#D6B36A] hover:text-[#080D1A]'
                    }`}
                  >
                    <Bookmark
                      className="h-4 w-4"
                      fill={savedContentKeys.has(`dream:${activeItem.slug}`) ? 'currentColor' : 'none'}
                    />
                    {savedContentKeys.has(`dream:${activeItem.slug}`)
                      ? isFa ? 'ذخیره شد' : 'Saved'
                      : isFa ? 'ذخیره نماد' : 'Save Symbol'}
                  </button>
                </div>

                <p className="mt-5 text-[15px] font-medium leading-8 text-[#F0DCA7]">
                  {activeItem.shortMeaningFa}
                </p>

                <div className="mt-6 space-y-4">
                  <div className="border border-[#D6B36A]/20 bg-[#080D1A]/80 p-5">
                    <h3 className="text-sm font-semibold text-[#F0DCA7]">
                      {isFa ? 'روایت سنتی و کهن' : 'Traditional View'}
                    </h3>
                    <p className="mt-2 text-sm leading-8 text-[#F5EFE4]/90">{activeItem.traditionalFa}</p>
                  </div>
                  <div className="border border-[#D6B36A]/20 bg-[#080D1A]/80 p-5">
                    <h3 className="text-sm font-semibold text-[#F0DCA7]">
                      {isFa ? 'نگاه روان‌شناختی و بازتابی' : 'Reflective Perspective'}
                    </h3>
                    <p className="mt-2 text-sm leading-8 text-[#F5EFE4]/90">{activeItem.psychologicalFa}</p>
                  </div>
                  <div className="border border-[#D6B36A]/40 bg-[#152038]/85 p-5">
                    <h3 className="text-sm font-semibold text-[#F0DCA7]">
                      {isFa ? 'مقایسه در فرهنگ‌های جهان' : 'Global Cultural Comparison'}
                    </h3>
                    <p className="mt-2 text-sm leading-8 text-[#F5EFE4]/90">
                      {activeItem.culturalComparisonFa}
                    </p>
                  </div>
                </div>
              </article>
            ) : null}

            <div className="obsidian-panel p-6 sm:p-7">
              <div className="flex items-center gap-2 text-[#F0DCA7]">
                <Moon className="h-4 w-4" aria-hidden="true" />
                <h3 className="text-base font-bold">
                  {isFa ? 'دفترچه شخصی خواب' : 'Personal Dream Journal'}
                </h3>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {DREAM_MOODS.map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setJournalMood(m)}
                    className={`border px-3 py-1 text-[11px] font-medium ${
                      journalMood === m
                        ? 'border-[#D6B36A] bg-[#D6B36A] text-[#080D1A]'
                        : 'border-[#D6B36A]/20 bg-[#080D1A] text-[#9BA5B8]'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
              <textarea
                rows={3}
                value={journalText}
                onChange={(e) => setJournalText(e.target.value)}
                placeholder={isFa ? 'دیشب خواب دیدم...' : 'Last night I dreamed...'}
                className="mt-3 w-full resize-none border border-[#D6B36A]/25 bg-[#080D1A] px-4 py-3 text-sm leading-7 text-[#F5EFE4] placeholder:text-[#9BA5B8]/60 focus:border-[#D6B36A] focus:outline-none"
              />
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={handleSaveJournal}
                  disabled={!journalText.trim()}
                  className="min-h-[42px] bg-[#D6B36A] px-5 text-xs font-bold text-[#080D1A] hover:bg-[#F0DCA7] disabled:opacity-50"
                >
                  {isFa ? 'ثبت در تاریخچه شخصی' : 'Save to Journal'}
                </button>
                {journalSaved ? (
                  <span className="text-xs font-medium text-[#6EE7B7]">
                    {isFa ? 'در آرشیو شخصی ذخیره شد.' : 'Saved to archive.'}
                  </span>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
