import { useEffect, useMemo, useState } from 'react';
import { BookOpen, Check, Clock, Copy, Search } from 'lucide-react';
import {
  ENCYCLOPEDIA_ARTICLES,
  ENCYCLOPEDIA_CATEGORIES,
  type EncyclopediaArticle,
} from '../data/encyclopedia';
import type { Lang } from '../types';
import { copyTextWithFallback } from '../utils/clipboard';
import { CelestialCanvas } from './CelestialCanvas';
import symbolsImg from '../assets/images/falgir_encyclopedia_symbols_1798288819369.jpg';

interface EncyclopediaViewProps {
  lang: Lang;
  initialCategory?: string;
}

export function EncyclopediaView({ lang, initialCategory = 'all' }: EncyclopediaViewProps) {
  const isFa = lang === 'fa';
  const [articles, setArticles] = useState<EncyclopediaArticle[]>(ENCYCLOPEDIA_ARTICLES);
  const [category, setCategory] = useState(initialCategory);
  const [query, setQuery] = useState('');
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let mounted = true;
    const loadArticles = async () => {
      try {
        const res = await fetch('/api/articles');
        if (!res.ok) return;
        const data = (await res.json()) as { articles?: EncyclopediaArticle[] };
        if (mounted && Array.isArray(data.articles) && data.articles.length > 0) {
          // Merge DB articles with bundled expanded set so newly added articles stay visible
          const map = new Map<string, EncyclopediaArticle>();
          ENCYCLOPEDIA_ARTICLES.forEach((a) => map.set(a.slug, a));
          data.articles.forEach((a) => map.set(a.slug, a));
          setArticles(Array.from(map.values()));
        }
      } catch {
        // Keep full 24 bundled articles
      }
    };
    void loadArticles();
    return () => {
      mounted = false;
    };
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((a) => {
      if (category !== 'all' && a.category !== category) return false;
      if (!q) return true;
      return `${a.titleFa} ${a.titleEn} ${a.summaryFa} ${a.summaryEn} ${a.contentFa}`
        .toLowerCase()
        .includes(q);
    });
  }, [articles, category, query]);

  const activeArticle = selectedSlug
    ? articles.find((a) => a.slug === selectedSlug) ?? null
    : filtered[0] ?? null;

  const categoryLabel = (id: string) => {
    const found = ENCYCLOPEDIA_CATEGORIES.find((c) => c.id === id);
    return found ? (isFa ? found.labelFa : found.labelEn) : id;
  };

  const readingMinutes = (text: string) =>
    Math.max(1, Math.ceil(text.trim().split(/\s+/).length / 180));

  const handleCopyArticle = async () => {
    if (!activeArticle) return;
    const text = `${isFa ? activeArticle.titleFa : activeArticle.titleEn}\n\n${isFa ? activeArticle.contentFa : activeArticle.contentEn}\n\n${activeArticle.sources}`;
    const ok = await copyTextWithFallback(text);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <section className="relative min-h-[82vh] overflow-hidden bg-[#080D1A] text-[#F5EFE4]">
      <CelestialCanvas density={40} />
      <div className="relative mx-auto max-w-[1240px] px-6 py-12 lg:py-16">
        <div className="grid items-end gap-8 border-b border-[#D6B36A]/25 pb-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.18em] text-[#D6B36A]">
              {isFa
                ? `${articles.length.toLocaleString('fa-IR')} مقاله مستند · مردم‌شناسی و تاریخ`
                : `${articles.length} Articles · Folklore & Anthropology`}
            </p>
            <h1 className="mt-2.5 font-poetry text-4xl font-bold text-[#F5EFE4] lg:text-5xl">
              {isFa ? 'دانشنامه خرافات و باورهای عامیانه' : 'Folklore Encyclopedia'}
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-8 text-[#9BA5B8]">
              {isFa
                ? 'مرجع فرهنگی و تاریخی باورهایی مانند چشم‌زخم، خوش‌شانسی، اعداد، تاریخ جادو، حیوانات و آیین‌های خانه و عشق — به‌دور از خرافه‌هراسی.'
                : 'Historical origins behind evil-eye customs, luck symbols, legends, and everyday traditions.'}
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
                  isFa ? 'جست‌وجو (چشم‌زخم، آینه، چتر، سیمرغ، ازدواج...)' : 'Search articles...'
                }
                className={`min-h-[48px] w-full border border-[#D6B36A]/35 bg-[#0D1526] py-2.5 text-sm text-[#F5EFE4] placeholder:text-[#9BA5B8]/70 focus:border-[#F0DCA7] focus:outline-none ${
                  isFa ? 'pl-4 pr-11' : 'pl-11 pr-4'
                }`}
              />
            </div>
          </div>
          <figure className="overflow-hidden border border-[#D6B36A]/35 bg-[#0D1526] lg:col-span-5">
            <div className="aspect-[16/9]">
              <img
                src={symbolsImg}
                alt={isFa ? 'مهره چشم‌آبی، کلید برنجی و نعل اسب' : 'Protective folklore symbols'}
                className="h-full w-full object-cover"
              />
            </div>
          </figure>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {ENCYCLOPEDIA_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                setCategory(cat.id);
                setSelectedSlug(null);
              }}
              className={`min-h-[38px] border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                category === cat.id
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
                {isFa ? 'مقاله‌ای در این دسته یافت نشد.' : 'No articles match this filter.'}
              </div>
            ) : (
              filtered.map((article) => {
                const active = activeArticle?.slug === article.slug;
                return (
                  <button
                    key={article.slug}
                    type="button"
                    onClick={() => setSelectedSlug(article.slug)}
                    className={`block w-full p-5 text-start transition-colors ${
                      active ? 'bg-[#D6B36A]/18' : 'hover:bg-[#152038]'
                    }`}
                  >
                    <p className="text-[11px] font-medium text-[#D6B36A]">
                      {categoryLabel(article.category)}
                    </p>
                    <h2 className="mt-1.5 font-poetry text-xl font-bold leading-8 text-[#F5EFE4]">
                      {isFa ? article.titleFa : article.titleEn}
                    </h2>
                    <p className="mt-1.5 text-xs leading-6 text-[#9BA5B8]">
                      {isFa ? article.summaryFa : article.summaryEn}
                    </p>
                  </button>
                );
              })
            )}
          </div>

          <div className="lg:col-span-7">
            {activeArticle ? (
              <article className="obsidian-panel p-7 sm:p-10">
                <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
                  <div className="flex flex-wrap items-center gap-2 text-[#D6B36A]">
                    <BookOpen className="h-4 w-4" />
                    <span>{categoryLabel(activeArticle.category)}</span>
                    <span className="text-[#9BA5B8]">·</span>
                    <span className="inline-flex items-center gap-1 text-[#9BA5B8]">
                      <Clock className="h-3.5 w-3.5" />
                      {readingMinutes(isFa ? activeArticle.contentFa : activeArticle.contentEn).toLocaleString(
                        isFa ? 'fa-IR' : 'en-US',
                      )}{' '}
                      {isFa ? 'دقیقه مطالعه' : 'min read'}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => void handleCopyArticle()}
                    className="inline-flex items-center gap-1.5 border border-[#D6B36A]/35 px-3 py-1.5 text-xs text-[#F0DCA7] hover:bg-[#152038]"
                  >
                    {copied ? <Check className="h-3.5 w-3.5 text-[#6EE7B7]" /> : <Copy className="h-3.5 w-3.5" />}
                    {copied ? (isFa ? 'کپی شد' : 'Copied') : isFa ? 'کپی مقاله' : 'Copy'}
                  </button>
                </div>

                <h2 className="mt-4 font-poetry text-3xl font-bold leading-tight text-[#F5EFE4]">
                  {isFa ? activeArticle.titleFa : activeArticle.titleEn}
                </h2>
                <p className="mt-3 text-sm font-medium leading-7 text-[#F0DCA7]">
                  {isFa ? activeArticle.summaryFa : activeArticle.summaryEn}
                </p>

                <div className="my-6 border-t border-[#D6B36A]/20" />

                <div className="space-y-4 text-[15px] leading-8 text-[#F5EFE4]/90">
                  {(isFa ? activeArticle.contentFa : activeArticle.contentEn)
                    .split('\n\n')
                    .map((para, idx) => (
                      <p key={idx}>{para}</p>
                    ))}
                </div>

                {activeArticle.culturalNoteFa ? (
                  <div className="mt-7 border border-[#D6B36A]/35 bg-[#080D1A]/85 p-5 text-xs leading-7 text-[#F5EFE4]/85">
                    <span className="font-semibold text-[#F0DCA7]">
                      {isFa ? 'یادداشت فرهنگی و علمی: ' : 'Cultural Note: '}
                    </span>
                    {activeArticle.culturalNoteFa}
                  </div>
                ) : null}

                {activeArticle.sources ? (
                  <p className="mt-5 border-t border-[#D6B36A]/20 pt-4 text-xs leading-6 text-[#9BA5B8]">
                    {isFa ? 'منابع: ' : 'Sources: '}
                    {activeArticle.sources}
                  </p>
                ) : null}
              </article>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
