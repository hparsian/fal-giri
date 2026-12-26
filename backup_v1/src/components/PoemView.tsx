import { useEffect, useRef, useState } from 'react';
import { Bookmark, Check, Copy, Download, RefreshCw } from 'lucide-react';
import type { CategoryNotes, PoemFortune } from '../types';
import { copyTextWithFallback } from '../utils/clipboard';
import { downloadShareCard } from '../utils/share';

type PoemCategoryKey = keyof CategoryNotes;

const CATEGORY_OPTIONS: Array<{ id: PoemCategoryKey; label: string }> = [
  { id: 'general', label: 'کلی' },
  { id: 'work', label: 'کار و تصمیم' },
  { id: 'relationship', label: 'عاطفی و دوستی' },
  { id: 'travel', label: 'سفر و تغییر' },
];

interface PoemViewProps {
  poet: 'hafez' | 'rumi';
  title: string;
  subtitle: string;
  imagePath: string;
  imageAlt: string;
  imageCaption: string;
  ritualNote: string;
  fortunes: PoemFortune[];
  activeFortune: PoemFortune | null;
  intention: string;
  isSaved: boolean;
  onIntentionChange: (val: string) => void;
  onDraw: () => void;
  onSave: () => void;
}

export function PoemView({
  poet,
  title,
  subtitle,
  imagePath,
  imageAlt,
  imageCaption,
  ritualNote,
  fortunes,
  activeFortune,
  intention,
  isSaved,
  onIntentionChange,
  onDraw,
  onSave,
}: PoemViewProps) {
  const [category, setCategory] = useState<PoemCategoryKey>('general');
  const [showGlossary, setShowGlossary] = useState(false);
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');
  const [exportStatus, setExportStatus] = useState<'idle' | 'done' | 'error'>('idle');
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    setShowGlossary(false);
  }, [activeFortune?.id]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const scheduleReset = (fn: () => void) => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(fn, 2400);
  };

  const handleCopy = async () => {
    if (!activeFortune) return;
    const versesText = activeFortune.couplets
      .map((c) => `${c.first}\n${c.second}`)
      .join('\n\n');
    const intentionLine = intention.trim() ? `نیت: ${intention.trim()}\n\n` : '';
    const text = `${title} — ${activeFortune.reference}\n${intentionLine}${versesText}\n\nتعبیر:\n${activeFortune.interpretation}\n\nنگاه ویژه به موضوع:\n${activeFortune.categoryNotes[category]}\n\nپیشنهاد:\n${activeFortune.guidance}`;

    const ok = await copyTextWithFallback(text);
    setCopyStatus(ok ? 'copied' : 'error');
    scheduleReset(() => setCopyStatus('idle'));
  };

  const handleDownloadCard = async () => {
    if (!activeFortune) return;
    const ok = await downloadShareCard({
      kindLabel: title,
      reference: activeFortune.reference,
      title: activeFortune.matla,
      lines: activeFortune.couplets.map((c) => `${c.first}  /  ${c.second}`),
      interpretation: activeFortune.interpretation,
      accentColor: '#1B3B6F',
    });
    setExportStatus(ok ? 'done' : 'error');
    scheduleReset(() => setExportStatus('idle'));
  };

  return (
    <section className="mx-auto max-w-[1200px] px-6 py-12 lg:py-16">
      <div className="grid items-start gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-xs font-medium text-[#8A6522]">
            {poet === 'hafez' ? 'دیوان خواجه شمس‌الدین محمد حافظ' : 'دیوان شمس و مثنوی معنوی'}
          </p>
          <h1
            className="mt-3 text-3xl font-bold text-[#1C1917] lg:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            {title}
          </h1>
          <p className="mt-4 max-w-prose text-[15px] leading-8 text-[#57534E]">
            {subtitle}
          </p>

          <figure className="mt-8">
            <div className="aspect-[4/3] overflow-hidden border border-[#DDD4C6] bg-[#F2ECE2]">
              <img
                src={imagePath}
                alt={imageAlt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-2.5 text-xs text-[#57534E]">
              {imageCaption}
            </figcaption>
          </figure>

          <div className="mt-8 space-y-5 border-t border-[#DDD4C6] pt-6">
            <div>
              <p className="mb-2 text-xs font-medium text-[#57534E]">
                زاویه نگاه تعبیر
              </p>
              <div className="flex flex-wrap gap-1.5">
                {CATEGORY_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setCategory(opt.id)}
                    className={`min-h-[36px] whitespace-nowrap px-3 text-xs font-medium transition-colors ${
                      category === opt.id
                        ? 'bg-[#1B3B6F] text-[#FAF7F2]'
                        : 'border border-[#DDD4C6] bg-[#FFFFFF] text-[#57534E] hover:border-[#1B3B6F]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label
                htmlFor={`intention-${poet}`}
                className="block text-sm font-medium text-[#1C1917]"
              >
                نیت شما (اختیاری)
              </label>
              <textarea
                id={`intention-${poet}`}
                rows={2}
                value={intention}
                onChange={(e) => onIntentionChange(e.target.value)}
                placeholder="موضوع یا پرسشی را که در دل دارید بنویسید..."
                className="mt-2 w-full resize-none border border-[#DDD4C6] bg-[#FFFFFF] px-4 py-3 text-sm leading-7 text-[#1C1917] placeholder:text-[#57534E]/70 focus:border-[#1B3B6F] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onDraw}
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap bg-[#1B3B6F] px-6 py-2.5 text-sm font-medium text-[#FAF7F2] transition-colors hover:bg-[#12294D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B6F]"
              >
                <RefreshCw className="h-4 w-4" aria-hidden="true" />
                {activeFortune ? 'گرفتن فال دیگر' : 'گشودن دیوان'}
              </button>
              <span className="text-xs tabular-nums text-[#57534E]">
                {fortunes.length.toLocaleString('fa-IR')} غزل و پند برگزیده
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          {!activeFortune ? (
            <div className="flex min-h-[460px] flex-col items-center justify-center border border-[#DDD4C6] bg-[#F2ECE2]/60 px-8 py-16 text-center">
              <div className="mb-6 flex items-center gap-3" aria-hidden="true">
                <span className="h-px w-12 bg-[#8A6522]/60" />
                <span className="h-2 w-2 rotate-45 border border-[#8A6522]" />
                <span className="h-px w-12 bg-[#8A6522]/60" />
              </div>
              <h2 className="font-poetry text-2xl font-bold text-[#1C1917] lg:text-3xl">
                {ritualNote}
              </h2>
              <p className="mt-4 max-w-md text-sm leading-8 text-[#57534E]">
                چشمانتان را برای لحظه‌ای ببندید، نفس آرامی بکشید و هرگاه آماده بودید، دیوان را بگشایید تا فال امروزتان آشکار شود.
              </p>
              <button
                type="button"
                onClick={onDraw}
                className="mt-8 min-h-[44px] border border-[#1B3B6F] bg-transparent px-7 py-2.5 text-sm font-medium text-[#1B3B6F] transition-colors hover:bg-[#1B3B6F] hover:text-[#FAF7F2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B6F]"
              >
                اکنون دیوان را بگشایید
              </button>
            </div>
          ) : (
            <article
              key={activeFortune.id}
              className="animate-fade-up border border-[#DDD4C6] bg-[#FFFFFF] p-7 sm:p-10 lg:p-12"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DDD4C6] pb-5">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E]">
                  <span className="font-medium text-[#1B3B6F]">
                    {activeFortune.reference}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeFortune.theme}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#8A6522]">{activeFortune.omen}</span>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap text-xs font-medium text-[#57534E] transition-colors hover:text-[#1C1917]"
                  >
                    {copyStatus === 'copied' ? (
                      <>
                        <Check className="h-4 w-4 text-[#1B3B6F]" aria-hidden="true" />
                        کپی شد
                      </>
                    ) : copyStatus === 'error' ? (
                      'کپی انجام نشد'
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        کپی متن
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadCard}
                    className="inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap text-xs font-medium text-[#57534E] transition-colors hover:text-[#1C1917]"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    {exportStatus === 'done'
                      ? 'ذخیره تصویر شد'
                      : exportStatus === 'error'
                        ? 'خطا در تصویر'
                        : 'کارت تصویری'}
                  </button>
                  <button
                    type="button"
                    onClick={onSave}
                    disabled={isSaved}
                    className={`inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap text-xs font-medium transition-colors ${
                      isSaved
                        ? 'cursor-default text-[#8A6522]'
                        : 'text-[#1B3B6F] hover:text-[#12294D]'
                    }`}
                  >
                    <Bookmark
                      className="h-4 w-4"
                      fill={isSaved ? 'currentColor' : 'none'}
                      aria-hidden="true"
                    />
                    {isSaved ? 'ذخیره شد' : 'ذخیره'}
                  </button>
                </div>
              </div>

              {intention.trim() ? (
                <p className="mt-5 text-xs text-[#57534E]">
                  نیت: <span className="text-[#1C1917]">{intention.trim()}</span>
                </p>
              ) : null}

              <div className="mt-8 space-y-6 border-b border-[#DDD4C6] pb-10 text-center">
                {activeFortune.couplets.map((couplet, idx) => (
                  <div
                    key={`${activeFortune.id}-${idx}`}
                    className="font-poetry grid gap-2 text-xl text-[#1C1917] sm:grid-cols-2 sm:gap-8 sm:text-[22px]"
                  >
                    <p className="sm:text-left">{couplet.first}</p>
                    <p className="sm:text-right">{couplet.second}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 space-y-6">
                <div>
                  <h2 className="text-base font-semibold text-[#1C1917]">
                    تعبیر فال
                  </h2>
                  <p className="mt-2.5 max-w-prose text-[15px] leading-8 text-[#57534E]">
                    {activeFortune.interpretation}
                  </p>
                </div>

                <div className="border-t border-[#DDD4C6] pt-5">
                  <p className="text-xs font-medium text-[#8A6522]">
                    پاسخ ویژه با محور «{CATEGORY_OPTIONS.find((c) => c.id === category)?.label}»
                  </p>
                  <p className="mt-2 text-sm leading-7 text-[#1C1917]">
                    {activeFortune.categoryNotes[category]}
                  </p>
                </div>

                <div className="bg-[#F2ECE2]/70 p-5">
                  <h3 className="text-sm font-semibold text-[#1B3B6F]">
                    نشان و پیشنهاد
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-[#1C1917]">
                    {activeFortune.guidance}
                  </p>
                </div>

                {activeFortune.glossary.length > 0 ? (
                  <div className="border-t border-[#DDD4C6] pt-4">
                    <button
                      type="button"
                      onClick={() => setShowGlossary((prev) => !prev)}
                      className="text-xs font-medium text-[#1B3B6F] hover:text-[#12294D]"
                    >
                      {showGlossary ? 'بستن واژه‌نامه ابیات' : 'مشاهده واژه‌نامه و معنی واژگان دشوار'}
                    </button>
                    {showGlossary ? (
                      <dl className="mt-4 divide-y divide-[#DDD4C6]/70 border-y border-[#DDD4C6]/70">
                        {activeFortune.glossary.map((entry) => (
                          <div
                            key={entry.word}
                            className="flex flex-wrap items-baseline justify-between gap-2 py-2.5 text-sm"
                          >
                            <dt className="font-poetry font-bold text-[#1C1917]">
                              {entry.word}
                            </dt>
                            <dd className="text-xs leading-6 text-[#57534E]">
                              {entry.meaning}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    ) : null}
                  </div>
                ) : null}
              </div>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}
