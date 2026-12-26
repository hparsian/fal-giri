import { useEffect, useRef, useState } from 'react';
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
  { id: 'hafez', label: 'حافظ' },
  { id: 'rumi', label: 'مولانا' },
  { id: 'coffee', label: 'قهوه' },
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
  hafez: 'فال حافظ',
  rumi: 'فال مولانا',
  coffee: 'فال قهوه',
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
    <section className="mx-auto max-w-[980px] px-6 py-12 lg:py-16">
      <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#DDD4C6] pb-6">
        <div>
          <p className="text-xs font-medium text-[#8A6522]">آرشیو شخصی مرورگر</p>
          <h1 className="mt-2 text-3xl font-bold text-[#1C1917]">
            تاریخچه و یادداشت‌ها
          </h1>
          <p className="mt-2 text-sm text-[#57534E]">
            تمامی موارد در مرورگر همین دستگاه ذخیره می‌شوند؛ می‌توانید از آن‌ها پشتیبان بگیرید.
          </p>
        </div>

        {readings.length > 0 ? (
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={handleExportJson}
              className="inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap text-xs font-medium text-[#1B3B6F] hover:text-[#12294D]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              خروجی پشتیبان
            </button>
            {confirmClear ? (
              <div className="flex items-center gap-2">
                <span className="text-xs text-[#57534E]">همه موارد پاک شوند؟</span>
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
                  className="min-h-[36px] border border-[#DDD4C6] px-3 text-xs text-[#57534E]"
                >
                  انصراف
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmClear(true)}
                className="min-h-[38px] whitespace-nowrap text-xs font-medium text-[#57534E] transition-colors hover:text-[#9A3412]"
              >
                پاک‌کردن تاریخچه
              </button>
            )}
          </div>
        ) : null}
      </div>

      <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap items-center gap-1 bg-[#F2ECE2] p-1">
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
                      ? 'bg-[#FFFFFF] text-[#164E3B]'
                      : 'bg-[#FFFFFF] text-[#1B3B6F]'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-64">
          <Search
            className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#57534E]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="جستجو در عنوان، نیت یا یادداشت..."
            className="min-h-[42px] w-full border border-[#DDD4C6] bg-[#FFFFFF] py-2 pl-3 pr-9 text-xs text-[#1C1917] placeholder:text-[#57534E]/75 focus:border-[#1B3B6F] focus:outline-none"
          />
        </div>
      </div>

      {filter === 'istikhara' ? (
        <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
          <span className="text-[#57534E]">فیلتر نتیجه:</span>
          {RULING_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setRulingFilter(tab.id)}
              className={`min-h-[34px] px-3 font-medium transition-colors ${
                rulingFilter === tab.id
                  ? 'bg-[#164E3B] text-[#FAF7F2]'
                  : 'border border-[#DDD4C6] bg-[#FFFFFF] text-[#57534E]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      ) : null}

      {filteredReadings.length === 0 ? (
        <div className="mt-10 border border-[#DDD4C6] bg-[#FFFFFF] px-6 py-16 text-center">
          <h2 className="font-poetry text-2xl font-bold text-[#1C1917]">
            موردی برای نمایش یافت نشد
          </h2>
          <p className="mt-3 text-sm text-[#57534E]">
            {readings.length === 0
              ? 'پس از گرفتن فال یا استخاره می‌توانید آن را برای مرور و ثبت یادداشت ذخیره کنید.'
              : 'عبارت جستجو یا فیلتر انتخابی را تغییر دهید.'}
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('hafez')}
              className="min-h-[44px] bg-[#1B3B6F] px-6 py-2.5 text-sm font-medium text-[#FAF7F2] hover:bg-[#12294D]"
            >
              فال حافظ
            </button>
            <button
              type="button"
              onClick={() => onNavigate('istikhara')}
              className="min-h-[44px] border border-[#164E3B] px-6 py-2.5 text-sm font-medium text-[#164E3B] hover:bg-[#164E3B] hover:text-[#FAF7F2]"
            >
              استخاره
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-6 divide-y divide-[#DDD4C6] border-y border-[#DDD4C6]">
          {filteredReadings.map((entry) => {
            const isExpanded = expandedId === entry.id;
            const dateLabel = new Intl.DateTimeFormat('fa-IR', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            }).format(new Date(entry.createdAt));

            return (
              <article key={entry.id} className="bg-[#FFFFFF]/70 px-5 py-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : entry.id)}
                    className="flex-1 text-right focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B3B6F]"
                  >
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E]">
                      <span
                        className={`font-medium ${
                          entry.type === 'istikhara' ? 'text-[#164E3B]' : 'text-[#1B3B6F]'
                        }`}
                      >
                        {TYPE_LABELS[entry.type]}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{entry.reference}</span>
                      <span aria-hidden="true">·</span>
                      <span>{dateLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#8A6522]">{entry.omen}</span>
                    </div>
                    <h2 className="mt-2 font-poetry text-2xl font-bold text-[#1C1917]">
                      {entry.title}
                    </h2>
                    {entry.intention ? (
                      <p className="mt-1.5 text-xs text-[#57534E]">
                        نیت: {entry.intention}
                      </p>
                    ) : null}
                    {entry.note && !isExpanded ? (
                      <p className="mt-1.5 text-xs text-[#1B3B6F]">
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
                          ? 'text-[#8A6522]'
                          : 'text-[#57534E] hover:text-[#1C1917]'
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
                      className="inline-flex h-10 w-10 items-center justify-center text-[#57534E] transition-colors hover:text-[#1C1917]"
                    >
                      <Download className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleCopy(entry)}
                      aria-label="کپی متن"
                      className="inline-flex h-10 w-10 items-center justify-center text-[#57534E] transition-colors hover:text-[#1C1917]"
                    >
                      {copiedId === entry.id ? (
                        <Check className="h-4 w-4 text-[#1B3B6F]" />
                      ) : copyErrorId === entry.id ? (
                        <span className="text-[10px] text-[#9A3412]">خطا</span>
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(entry.id)}
                      aria-label="حذف از تاریخچه"
                      className="inline-flex h-10 w-10 items-center justify-center text-[#57534E] transition-colors hover:text-[#9A3412]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {isExpanded ? (
                  <div className="mt-6 border-t border-[#DDD4C6]/80 pt-5">
                    {entry.arabicText ? (
                      <div className="mb-5 bg-[#FAF7F2] p-5 text-center">
                        <p lang="ar" dir="rtl" className="font-quran text-2xl leading-[2.3] text-[#1C1917]">
                          {entry.arabicText}
                        </p>
                        {entry.translation ? (
                          <p className="mt-3 text-sm leading-7 text-[#57534E]">
                            {entry.translation}
                          </p>
                        ) : null}
                      </div>
                    ) : null}

                    {entry.couplets && entry.couplets.length > 0 ? (
                      <div className="mb-6 space-y-3 bg-[#FAF7F2] p-5 text-center">
                        {entry.couplets.map((c, idx) => (
                          <div
                            key={`${entry.id}-${idx}`}
                            className="font-poetry grid gap-1 text-lg text-[#1C1917] sm:grid-cols-2 sm:gap-6"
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
                          <div key={`${entry.id}-${s.position}`} className="bg-[#FAF7F2] p-4">
                            <div className="flex items-center gap-2.5">
                              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#1B3B6F]/10 text-[#1B3B6F]">
                                <CoffeeSymbolArt symbol={s.id} className="h-5 w-5" />
                              </span>
                              <div>
                                <p className="text-[11px] text-[#8A6522]">{s.position}</p>
                                <p className="font-poetry text-lg font-bold text-[#1C1917]">
                                  {s.name}
                                </p>
                              </div>
                            </div>
                            <p className="mt-2.5 text-xs leading-6 text-[#57534E]">
                              {s.meaning}
                            </p>
                          </div>
                        ))}
                      </div>
                    ) : null}

                    {entry.pairInsight ? (
                      <p className="mb-4 bg-[#F2ECE2]/70 p-3.5 text-xs leading-7 text-[#1C1917]">
                        ترکیب نشان‌ها: {entry.pairInsight}
                      </p>
                    ) : null}

                    <p className="max-w-prose text-sm leading-8 text-[#57534E]">
                      {entry.interpretation}
                    </p>
                    <p className="mt-3 text-sm leading-7 text-[#1C1917]">
                      پیشنهاد: {entry.guidance}
                    </p>

                    <div className="mt-6 border-t border-[#DDD4C6]/70 pt-4">
                      {editingNoteId === entry.id ? (
                        <div className="space-y-2.5">
                          <label className="block text-xs font-medium text-[#1C1917]">
                            یادداشت شخصی / پیگیری نتیجه
                          </label>
                          <textarea
                            rows={2}
                            value={noteDraft}
                            onChange={(e) => setNoteDraft(e.target.value)}
                            placeholder="مثلاً: نتیجه پس از یک هفته چه شد..."
                            className="w-full resize-none border border-[#DDD4C6] bg-[#FFFFFF] px-3 py-2 text-xs leading-6 text-[#1C1917] focus:border-[#1B3B6F] focus:outline-none"
                          />
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                onUpdateNote(entry.id, noteDraft.trim());
                                setEditingNoteId(null);
                              }}
                              className="min-h-[36px] bg-[#1B3B6F] px-4 text-xs font-medium text-[#FAF7F2]"
                            >
                              ذخیره یادداشت
                            </button>
                            <button
                              type="button"
                              onClick={() => setEditingNoteId(null)}
                              className="min-h-[36px] border border-[#DDD4C6] px-4 text-xs text-[#57534E]"
                            >
                              انصراف
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <p className="text-xs leading-6 text-[#57534E]">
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
                            className="text-xs font-medium text-[#1B3B6F] hover:text-[#12294D]"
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
                    className="mt-3 text-xs font-medium text-[#1B3B6F] hover:text-[#12294D]"
                  >
                    مشاهده کامل جزئیات و یادداشت
                  </button>
                )}
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
