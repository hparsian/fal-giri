import { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Coffee,
  Compass,
  Globe,
  Moon,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { ALL_TAROT_CARDS } from '../data/tarot';
import { DREAM_SYMBOLS } from '../data/dreams';
import { ENCYCLOPEDIA_ARTICLES } from '../data/encyclopedia';
import { WORLD_COUNTRIES } from '../data/countries';
import { WESTERN_ZODIAC } from '../data/astrology';
import { HAFEZ_FORTUNES } from '../data/hafez';
import { COFFEE_SYMBOLS } from '../data/coffee';
import { ISTIKHARA_ENTRIES } from '../data/istikhara';
import type { AppView, Lang } from '../types';

interface CommandSearchModalProps {
  open: boolean;
  lang: Lang;
  onClose: () => void;
  onNavigate: (view: AppView) => void;
}

interface SearchItem {
  id: string;
  view: AppView;
  groupFa: string;
  groupEn: string;
  title: string;
  subtitle: string;
  icon: typeof Sparkles;
}

export function CommandSearchModal({ open, lang, onClose, onNavigate }: CommandSearchModalProps) {
  const isFa = lang === 'fa';
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const timer = window.setTimeout(() => inputRef.current?.focus(), 60);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const index = useMemo<SearchItem[]>(() => {
    const items: SearchItem[] = [];
    ALL_TAROT_CARDS.forEach((c) =>
      items.push({
        id: `t-${c.id}`,
        view: 'tarot',
        groupFa: c.suit === 'major' ? 'تاروت کبیر' : 'تاروت صغیر',
        groupEn: 'Tarot',
        title: `${c.nameFa} · ${c.nameEn}`,
        subtitle: c.keywordsFa,
        icon: Sparkles,
      }),
    );
    DREAM_SYMBOLS.forEach((d) =>
      items.push({
        id: `d-${d.slug}`,
        view: 'dreams',
        groupFa: 'تعبیر خواب',
        groupEn: 'Dreams',
        title: `${d.nameFa} · ${d.nameEn}`,
        subtitle: d.shortMeaningFa,
        icon: Moon,
      }),
    );
    ENCYCLOPEDIA_ARTICLES.forEach((a) =>
      items.push({
        id: `e-${a.slug}`,
        view: 'encyclopedia',
        groupFa: 'دانشنامه',
        groupEn: 'Encyclopedia',
        title: isFa ? a.titleFa : a.titleEn,
        subtitle: isFa ? a.summaryFa : a.summaryEn,
        icon: BookOpen,
      }),
    );
    WORLD_COUNTRIES.forEach((c) =>
      items.push({
        id: `c-${c.slug}`,
        view: 'countries',
        groupFa: 'باورهای کشورها',
        groupEn: 'World',
        title: `${c.nameFa} · ${c.nameEn}`,
        subtitle: c.regionFa,
        icon: Globe,
      }),
    );
    WESTERN_ZODIAC.forEach((z) =>
      items.push({
        id: `z-${z.id}`,
        view: 'astrology',
        groupFa: 'طالع‌بینی',
        groupEn: 'Zodiac',
        title: `${z.symbol} ${z.nameFa} · ${z.nameEn}`,
        subtitle: z.traitsFa,
        icon: Compass,
      }),
    );
    COFFEE_SYMBOLS.forEach((s) =>
      items.push({
        id: `cf-${s.id}`,
        view: 'coffee',
        groupFa: 'نماد قهوه',
        groupEn: 'Coffee Symbol',
        title: s.name,
        subtitle: s.shortTitle,
        icon: Coffee,
      }),
    );
    HAFEZ_FORTUNES.forEach((h) =>
      items.push({
        id: `h-${h.id}`,
        view: 'hafez',
        groupFa: 'غزل حافظ',
        groupEn: 'Hafez',
        title: h.matla,
        subtitle: h.reference,
        icon: BookOpen,
      }),
    );
    ISTIKHARA_ENTRIES.forEach((ist) =>
      items.push({
        id: `ist-${ist.id}`,
        view: 'istikhara',
        groupFa: 'استخاره قرآن',
        groupEn: 'Istikhara',
        title: `سوره ${ist.surahName} — ${ist.ayahLabel}`,
        subtitle: `${ist.rulingLabel} · صفحه ${ist.pageNumber.toLocaleString('fa-IR')}`,
        icon: BookOpen,
      }),
    );
    return items;
  }, [isFa]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return index.slice(0, 10);
    return index
      .filter((item) =>
        `${item.title} ${item.subtitle} ${item.groupFa} ${item.groupEn}`.toLowerCase().includes(q),
      )
      .slice(0, 18);
  }, [index, query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#060911]/80 px-4 pt-20 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={isFa ? 'جست‌وجوی جامع فالگیر' : 'Global search'}
    >
      <div
        className="w-full max-w-2xl overflow-hidden border border-[#D6B36A]/45 bg-[#10182B] text-[#F5EFE4] shadow-[0_30px_80px_rgba(0,0,0,0.65)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[#D6B36A]/25 px-5 py-4">
          <Search className="h-5 w-5 shrink-0 text-[#F0DCA7]" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              isFa
                ? `جست‌وجوی آنی در ${index.length.toLocaleString('fa-IR')} مدخل: تاروت، خواب، حافظ، استخاره و باورهای جهان...`
                : `Search ${index.length} entries across tarot, dreams, Hafez, Istikhara & folklore...`
            }
            className="w-full bg-transparent text-sm text-[#F5EFE4] placeholder:text-[#9BA5B8] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label={isFa ? 'بستن' : 'Close'}
            className="text-[#9BA5B8] hover:text-[#F0DCA7]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[60vh] divide-y divide-[#D6B36A]/15 overflow-y-auto">
          {results.length === 0 ? (
            <p className="p-8 text-center text-sm text-[#9BA5B8]">
              {isFa ? 'نتیجه‌ای یافت نشد.' : 'No matching entries found.'}
            </p>
          ) : (
            results.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onNavigate(item.view);
                    onClose();
                  }}
                  className="flex w-full items-center gap-4 px-5 py-3.5 text-start transition-colors hover:bg-[#1B2942]"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#D6B36A]/35 bg-[#0B1222] text-[#F0DCA7]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-poetry text-lg font-bold text-[#F5EFE4]">
                      {item.title}
                    </p>
                    <p className="truncate text-xs text-[#9BA5B8]">{item.subtitle}</p>
                  </div>
                  <span className="shrink-0 text-[11px] font-medium text-[#D6B36A]">
                    {isFa ? item.groupFa : item.groupEn}
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[#D6B36A]/20 bg-[#0B1222] px-5 py-2.5 text-[11px] text-[#9BA5B8]">
          <span>
            {isFa
              ? `${index.length.toLocaleString('fa-IR')} مدخل نمایه‌شده`
              : `${index.length} indexed entries`}
          </span>
          <span>ESC</span>
        </div>
      </div>
    </div>
  );
}
