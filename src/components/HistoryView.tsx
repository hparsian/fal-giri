import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Bookmark,
  Check,
  Copy,
  Download,
  Search,
  Trash2,
} from 'lucide-react';
import type { AppView, FortuneType, SavedReading } from '../types';
import { CoffeeSymbolArt } from './CoffeeSymbolArt';
import { CelestialCanvas } from './CelestialCanvas';
import { copyTextWithFallback } from '../utils/clipboard';
import { downloadShareCard } from '../utils/share';

interface HistoryViewProps {
  readings: SavedReading[];
  onToggleFavorite: (id: string) => void;
  onUpdateNote: (id: string, note: string) => void;
  onDelete: (id: string) => void;
  onClearAll: () => void;
  onNavigate: (view: AppView) => void;
}

type FilterOption = 'all' | FortuneType | 'favorites';
type RulingFilter = 'all' | 'good' | 'moderate' | 'bad';

const FILTER_TABS: Array<{ id: FilterOption; label: string }> = [
  { id: 'all', label: 'همه' },
  { id: 'tarot', label: 'تاروت' },
  { id: 'hafez', label: 'حافظ' },
  { id: 'rumi', label: 'مولانا' },
  { id: 'coffee', label: 'قهوه' },
  { id: 'dream', label: 'خواب' },
  { id: 'istikhara', label: 'استخاره' },
  { id: 'favorites', label: 'نشان‌شده‌ها' },
];

const RULING_TABS: Array<{ id: RulingFilter; label: string }> = [
  { id: 'all', label: 'همه نتایج' },
  { id: 'good', label: 'خوب' },
  { id: 'moderate', label: 'میانه' },
  { id: 'bad', label: 'ترک / بد' },
];

const TYPE_LABELS: Record<FortuneType, string> = {
  tarot: 'فال تاروت',
  hafez: 'فال حافظ',
  rumi: 'فال مولانا',
  coffee: 'فال قهوه',
  dream: 'تعبیر خواب',
  astrology: 'طالع‌بینی',
  istikhara: 'استخاره',
};

export function HistoryView({
  readings,
  onToggleFavorite,
  onUpdateNote,
  onDelete,
  onClearAll,
  onNavigate,
}: HistoryViewProps) {
  const [filter, setFilter] = useState<FilterOption>('all');
  const [rulingFilter, setRulingFilter] = useState<RulingFilter>('all');
  const [query, setQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copyErrorId, setCopyErrorId] = useState<string | null>(null);
  const [confirmClear, setConfirmClear] = useState(false);
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [noteDraft, setNoteDraft] = useState('');
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const stats = useMemo(() => {
    const byType: Record<FortuneType, number> = {
      tarot: 0,
      hafez: 0,
      rumi: 0,
      coffee: 0,
      dream: 0,
      astrology: 0,
      istikhara: 0,
    };
    let favorites = 0;
    let noted = 0;
    readings.forEach((r) => {
      byType[r.type] += 1;
      if (r.favorite) favorites += 1;
      if (r.note && r.note.trim()) noted += 1;
    });
    return { total: readings.length, favorites, noted, byType };
  }, [readings]);

  const normalizedQuery = query.trim().toLowerCase();

  const filteredReadings = readings.filter((entry) => {
    if (filter === 'favorites' && !entry.favorite) return false;
    if (filter !== 'all' && filter !== 'favorites' && entry.type !== filter) {
      return false;
    }
    if (filter === 'istikhara' && rulingFilter !== 'all' && entry.rulingGroup !== rulingFilter) {
      return false;
    }
    if (normalizedQuery) {
      const haystack = `${entry.title} ${entry.interpretation} ${entry.intention} ${entry.reference} ${entry.note ?? ''}`.toLowerCase();
      if (!haystack.includes(normalizedQuery)) return false;
    }
    return true;
  });

  const handleCopy = async (entry: SavedReading) => {
    const coupletsText = entry.couplets
      ? `\n\n${entry.couplets.map((c) => `${c.first}\n${c.second}`).join('\n\n')}`
      : '';
    const arabicPart = entry.arabicText ? `\n\n${entry.arabicText}` : '';
    const notePart = entry.note ? `\n\nیادداشت من:\n${entry.note}` : '';
    const text = `${TYPE_LABELS[entry.type]} — ${entry.title}${arabicPart}${coupletsText}\n\nتعبیر:\n${entry.interpretation}${notePart}`;

    const ok = await copyTextWithFallback(text);
    if (ok) {
      setCopiedId(entry.id);
      setCopyErrorId(null);
    } else {
      setCopyErrorId(entry.id);
      setCopiedId(null);
    }
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setCopiedId(null);
      setCopyErrorId(null);
    }, 2200);
  };

  const handleExportJson = () => {
    try {
      const blob = new Blob([JSON.stringify(readings, null, 2)], {
        type: 'application/json;charset=utf-8',
      });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `fal-giri-backup-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch {
      // Ignore export error
    }
  };

  const handleDownloadCard = async (entry: SavedReading) => {
    await downloadShareCard({
      kindLabel: TYPE_LABELS[entry.type],
      reference: entry.reference,
      title: entry.title,
      arabicLine: entry.arabicText,
      lines: entry.couplets
        ? entry.couplets.map((c) => `${c.first} / ${c.second}`)
        : entry.translation
          ? [entry.translation]
          : entry.coffeeSymbols
            ? entry.coffeeSymbols.map((s) => `${s.position}: ${s.name}`)
            : [],
      interpretation: entry.interpretation,
      accentColor: entry.type === 'istikhara' ? '#164E3B' : '#1B3B6F',
    });
  };

  return (
    <section className="relative min-h-[82vh] overflow-hidden bg-[#080D1A] text-[#F5EFE4]">
      <CelestialCanvas density={35} />
      <div className="relative mx-auto max-w-[1040px] px-6 py-12 lg:py-16">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#D6B36A]/25 pb-7">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] text-[#D6B36A]">
              آرشیو شخصی مرورگر و همگام‌سازی ابری
            </p>
            <h1 className="mt-2 font-poetry text-4xl font-bold text-[#F5EFE4] lg:text-5xl">
              تاریخچه و یادداشت‌ها
            </h1>
            <p className="mt-2.5 text-sm leading-7 text-[#9BA5B8]">
              تمامی موارد در مرورگر ذخیره می‌شوند و در صورت ورود به حساب کاربری با فضای شخصی شما همگام‌سازی خواهند شد.
            </p>
          </div>

          {readings.length > 0 ? (
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={handleExportJson}
                className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap border border-[#D6B36A]/45 bg-[#0D1526] px-4 text-xs font-medium text-[#F0DCA7] transition-colors hover:border-[#F0DCA7]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                خروجی پشتیبان JSON
              </button>
              {confirmClear ? (
                <div className="flex items-center gap-2">
                  <span className="text-xs text-[#9BA5B8]">همه موارد پاک شوند؟</span>
                  <button
                    type="button"
                    onClick={() => {
                      onClearAll();
                      setConfirmClear(false);
                    }}
                    className="min-h-[36px] bg-[#9A3412] px-3 text-xs font-medium text-[#FAF7F2]"
                  >
                    تأیید حذف
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmClear(false)}
                    className="min-h-[36px] border border-[#D6B36A]/30 px-3 text-xs text-[#9BA5B8]"
                  >
                    انصراف
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmClear(true)}
                  className="min-h-[38px] whitespace-nowrap text-xs font-medium text-[#9BA5B8] transition-colors hover:text-[#FCA5A5]"
                >
                  پاک‌کردن تاریخچه
                </button>
              )}
            </div>
          ) : null}
        </div>

        {/* Personal Summary Stats Strip */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="obsidian-panel p-4 text-center">
            <p className="text-[11px] text-[#9BA5B8]">کل ذخیره‌شده‌ها</p>
            <p className="mt-1 font-poetry text-2xl font-bold text-[#F0DCA7]">
              {stats.total.toLocaleString('fa-IR')}
            </p>
          </div>
          <div className="obsidian-panel p-4 text-center">
            <p className="text-[11px] text-[#9BA5B8]">نشان‌شده‌ها</p>
            <p className="mt-1 font-poetry text-2xl font-bold text-[#D6B36A]">
              {stats.favorites.toLocaleString('fa-IR')}
            </p>
          </div>
          <div className="obsidian-panel p-4 text-center">
            <p className="text-[11px] text-[#9BA5B8]">دارای یادداشت</p>
            <p className="mt-1 font-poetry text-2xl font-bold text-[#F5EFE4]">
              {stats.noted.toLocaleString('fa-IR')}
            </p>
          </div>
          <div className="obsidian-panel p-4 text-center">
            <p className="text-[11px] text-[#9BA5B8]">استخاره‌های جداشده</p>
            <p className="mt-1 font-poetry text-2xl font-bold text-[#6EE7B7]">
              {stats.byType.istikhara.toLocaleString('fa-IR')}
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-1 border border-[#D6B36A]/25 bg-[#0D1526] p-1">
            {FILTER_TABS.map((tab) => {
              const isActive = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`min-h-[38px] whitespace-nowrap px-3.5 py-1.5 text-xs font-medium transition-colors sm:text-sm ${
                    isActive
                      ? tab.id === 'istikhara'
                        ? 'bg-[#164E3B] text-[#ECFDF5]'
                        : 'bg-[#D6B36A] text-[#080D1A]'
                      : 'text-[#9BA5B8] hover:text-[#F5EFE4]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-64">
            <Search
              className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#D6B36A]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="جستجو در عنوان، نیت یا یادداشت..."
              className="min-h-[42px] w-full border border-[#D6B36A]/35 bg-[#0D1526] py-2 pl-3 pr-9 text-xs text-[#F5EFE4] placeholder:text-[#9BA5B8]/70 focus:border-[#F0DCA7] focus:outline-none"
            />
          </div>
        </div>

        {filter === 'istikhara' ? (
          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
            <span className="text-[#9BA5B8]">فیلتر نتیجه:</span>
            {RULING_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setRulingFilter(tab.id)}
                className={`min-h-[34px] px-3 font-medium transition-colors ${
                  rulingFilter === tab.id
                    ? 'bg-[#164E3B] text-[#ECFDF5]'
                    : 'border border-[#D6B36A]/25 bg-[#0D1526] text-[#9BA5B8]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        ) : null}

        {filteredReadings.length === 0 ? (
          <div className="obsidian-panel mt-10 px-6 py-16 text-center">
            <h2 className="font-poetry text-3xl font-bold text-[#F5EFE4]">
              موردی برای نمایش یافت نشد
            </h2>
            <p className="mt-3 text-sm text-[#9BA5B8]">
              {readings.length === 0
                ? 'پس از گرفتن فال، تعبیر خواب یا استخاره می‌توانید آن را برای مرور و ثبت یادداشت ذخیره کنید.'
                : 'عبارت جستجو یا فیلتر انتخابی را تغییر دهید.'}
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('hafez')}
                className="min-h-[44px] bg-[#D6B36A] px-6 py-2.5 text-sm font-semibold text-[#080D1A] hover:bg-[#F0DCA7]"
              >
                فال حافظ
              </button>
              <button
                type="button"
                onClick={() => onNavigate('tarot')}
                className="min-h-[44px] border border-[#D6B36A]/55 px-6 py-2.5 text-sm font-medium text-[#F0DCA7] hover:bg-[#D6B36A]/15"
              >
                تاروت
              </button>
              <button
                type="button"
                onClick={() => onNavigate('istikhara')}
                className="min-h-[44px] border border-[#6EE7B7]/45 px-6 py-2.5 text-sm font-medium text-[#6EE7B7] hover:bg-[#164E3B]/40"
              >
                استخاره
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-6 space-y-4">
            {filteredReadings.map((entry) => {
              const isExpanded = expandedId === entry.id;
              const dateLabel = new Intl.DateTimeFormat('fa-IR', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              }).format(new Date(entry.createdAt));

              return (
                <article
                  key={entry.id}
                  className={`obsidian-panel p-5 sm:p-6 ${
                    entry.type === 'istikhara' ? 'border-[#6EE7B7]/30' : ''
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? null : entry.id)}
                      className="flex-1 text-right focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D6B36A]"
                    >
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#9BA5B8]">
                        <span
                          className={`font-semibold ${
                            entry.type === 'istikhara' ? 'text-[#6EE7B7]' : 'text-[#F0DCA7]'
                          }`}
                        >
                          {TYPE_LABELS[entry.type]}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{entry.reference}</span>
                        <span aria-hidden="true">·</span>
                        <span>{dateLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#D6B36A]">{entry.omen}</span>
                      </div>
                      <h2 className="mt-2 font-poetry text-2xl font-bold text-[#F5EFE4]">
                        {entry.title}
                      </h2>
                      {entry.intention ? (
                        <p className="mt-1.5 text-xs text-[#9BA5B8]">
                          نیت: {entry.intention}
                        </p>
                      ) : null}
                      {entry.note && !isExpanded ? (
                        <p className="mt-1.5 text-xs text-[#F0DCA7]/85">
                          یادداشت ثبت‌شده: {entry.note}
                        </p>
                      ) : null}
                    </button>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => onToggleFavorite(entry.id)}
                        aria-label={entry.favorite ? 'برداشتن نشان' : 'نشان‌کردن'}
                        className={`inline-flex h-10 w-10 items-center justify-center transition-colors ${
                          entry.favorite
                            ? 'text-[#F0DCA7]'
                            : 'text-[#9BA5B8] hover:text-[#F5EFE4]'
                        }`}
                      >
                        <Bookmark
                          className="h-4 w-4"
                          fill={entry.favorite ? 'currentColor' : 'none'}
                        />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDownloadCard(entry)}
                        aria-label="دانلود کارت تصویری"
                        className="inline-flex h-10 w-10 items-center justify-center text-[#9BA5B8] transition-colors hover:text-[#F0DCA7]"
                      >
                        <Download className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleCopy(entry)}
                        aria-label="کپی متن"
                        className="inline-flex h-10 w-10 items-center justify-center text-[#9BA5B8] transition-colors hover:text-[#F0DCA7]"
                      >
                        {copiedId === entry.id ? (
                          <Check className="h-4 w-4 text-[#6EE7B7]" />
                        ) : copyErrorId === entry.id ? (
                          <span className="text-[10px] text-[#FCA5A5]">خطا</span>
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(entry.id)}
                        aria-label="حذف از تاریخچه"
                        className="inline-flex h-10 w-10 items-center justify-center text-[#9BA5B8] transition-colors hover:text-[#FCA5A5]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  {isExpanded ? (
                    <div className="mt-6 border-t border-[#D6B36A]/20 pt-5">
                      {entry.arabicText ? (
                        <div className="mb-5 border border-[#6EE7B7]/25 bg-[#0A1F18]/80 p-5 text-center">
                          <p lang="ar" dir="rtl" className="font-quran text-2xl leading-[2.3] text-[#ECFDF5]">
                            {entry.arabicText}
                          </p>
                          {entry.translation ? (
                            <p className="mt-3 text-sm leading-7 text-[#D1FAE5]/85">
                              {entry.translation}
                            </p>
                          ) : null}
                        </div>
                      ) : null}

                      {entry.couplets && entry.couplets.length > 0 ? (
                        <div className="mb-6 space-y-3 border border-[#D6B36A]/20 bg-[#080D1A]/85 p-5 text-center">
                          {entry.couplets.map((c, idx) => (
                            <div
                              key={`${entry.id}-${idx}`}
                              className="font-poetry grid gap-1 text-lg text-[#F5EFE4] sm:grid-cols-2 sm:gap-6"
                            >
                              <p className="sm:text-left">{c.first}</p>
                              <p className="sm:text-right">{c.second}</p>
                            </div>
                          ))}
                        </div>
                      ) : null}

                      {entry.coffeeSymbols && entry.coffeeSymbols.length > 0 ? (
                        <div className="mb-5 grid gap-4 sm:grid-cols-3">
                          {entry.coffeeSymbols.map((s) => (
                            <div key={`${entry.id}-${s.position}`} className="border border-[#D6B36A]/20 bg-[#080D1A]/85 p-4">
                              <div className="flex items-center gap-2.5">
                                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D6B36A]/35 bg-[#D6B36A]/10 text-[#F0DCA7]">
                                  <CoffeeSymbolArt symbol={s.id} className="h-5 w-5" />
                                </span>
                                <div>
                                  <p className="text-[11px] text-[#D6B36A]">{s.position}</p>
                                  <p className="font-poetry text-lg font-bold text-[#F5EFE4]">
                                    {s.name}
                                  </p>
                                </div>
                              </div>
                              <p className="mt-2.5 text-xs leading-6 text-[#9BA5B8]">
                                {s.meaning}
                              </p>
                            </div>
                          ))}
                        </div>
                      ) : null}

                      {entry.pairInsight ? (
                        <p className="mb-4 border border-[#D6B36A]/25 bg-[#152038]/80 p-3.5 text-xs leading-7 text-[#F0DCA7]">
                          ترکیب نشان‌ها: {entry.pairInsight}
                        </p>
                      ) : null}

                      <p className="max-w-prose text-sm leading-8 text-[#F5EFE4]/90">
                        {entry.interpretation}
                      </p>
                      <p className="mt-3 text-sm leading-7 text-[#F0DCA7]">
                        پیشنهاد: {entry.guidance}
                      </p>

                      <div className="mt-6 border-t border-[#D6B36A]/20 pt-4">
                        {editingNoteId === entry.id ? (
                          <div className="space-y-2.5">
                            <label className="block text-xs font-medium text-[#F0DCA7]">
                              یادداشت شخصی / پیگیری نتیجه
                            </label>
                            <textarea
                              rows={2}
                              value={noteDraft}
                              onChange={(e) => setNoteDraft(e.target.value)}
                              placeholder="مثلاً: نتیجه پس از یک هفته چه شد..."
                              className="w-full resize-none border border-[#D6B36A]/35 bg-[#080D1A] px-3 py-2 text-xs leading-6 text-[#F5EFE4] placeholder:text-[#9BA5B8]/60 focus:border-[#F0DCA7] focus:outline-none"
                            />
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => {
                                  onUpdateNote(entry.id, noteDraft.trim());
                                  setEditingNoteId(null);
                                }}
                                className="min-h-[36px] bg-[#D6B36A] px-4 text-xs font-semibold text-[#080D1A]"
                              >
                                ذخیره یادداشت
                              </button>
                              <button
                                type="button"
                                onClick={() => setEditingNoteId(null)}
                                className="min-h-[36px] border border-[#D6B36A]/30 px-4 text-xs text-[#9BA5B8]"
                              >
                                انصراف
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <p className="text-xs leading-6 text-[#9BA5B8]">
                              {entry.note
                                ? `یادداشت شما: ${entry.note}`
                                : 'هنوز یادداشتی برای پیگیری این مورد ثبت نشده است.'}
                            </p>
                            <button
                              type="button"
                              onClick={() => {
                                setEditingNoteId(entry.id);
                                setNoteDraft(entry.note ?? '');
                              }}
                              className="text-xs font-medium text-[#F0DCA7] hover:text-[#F5EFE4]"
                            >
                              {entry.note ? 'ویرایش یادداشت' : 'افزودن یادداشت'}
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setExpandedId(entry.id)}
                      className="mt-3 text-xs font-medium text-[#D6B36A] hover:text-[#F0DCA7]"
                    >
                      مشاهده کامل جزئیات و یادداشت
                    </button>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
