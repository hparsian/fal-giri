import { useEffect, useRef, useState } from 'react';
import { Bookmark, Check, Copy, Download, RefreshCw } from 'lucide-react';
import type { CoffeeReading } from '../types';
import { CoffeeSymbolArt } from './CoffeeSymbolArt';
import { copyTextWithFallback } from '../utils/clipboard';
import { downloadShareCard } from '../utils/share';
import coffeeCupImg from '../assets/images/persian_coffee_cup_1798275038503.jpg';

interface CoffeeViewProps {
  reading: CoffeeReading | null;
  intention: string;
  isSaved: boolean;
  isTurning: boolean;
  onIntentionChange: (val: string) => void;
  onDraw: () => void;
  onSave: () => void;
}

export function CoffeeView({
  reading,
  intention,
  isSaved,
  isTurning,
  onIntentionChange,
  onDraw,
  onSave,
}: CoffeeViewProps) {
  const [selectedSlotId, setSelectedSlotId] = useState<'rim' | 'middle' | 'base'>('rim');
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');
  const [exportStatus, setExportStatus] = useState<'idle' | 'done' | 'error'>('idle');
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    setSelectedSlotId('rim');
  }, [reading?.id]);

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

  const activeSlot = reading?.slots.find((slot) => slot.id === selectedSlotId) ?? reading?.slots[0] ?? null;

  const handleCopy = async () => {
    if (!reading) return;
    const symbolsText = reading.slots
      .map((s) => `${s.label} (${s.timeframe}): ${s.symbol.name} — ${s.symbol.meaning}`)
      .join('\n');
    const intentionLine = intention.trim() ? `نیت: ${intention.trim()}\n\n` : '';
    const text = `فال قهوه\n${intentionLine}${symbolsText}\n\nترکیب نشان‌ها:\n${reading.pairInsight}\n\nجمع‌بندی:\n${reading.summary}`;

    const ok = await copyTextWithFallback(text);
    setCopyStatus(ok ? 'copied' : 'error');
    scheduleReset(() => setCopyStatus('idle'));
  };

  const handleDownloadCard = async () => {
    if (!reading) return;
    const ok = await downloadShareCard({
      kindLabel: 'فال قهوه',
      reference: 'سه جایگاه فنجان',
      title: reading.slots.map((s) => s.symbol.name).join(' · '),
      lines: reading.slots.map(
        (s) => `${s.label}: ${s.symbol.name} — ${s.symbol.shortTitle}`,
      ),
      interpretation: `${reading.pairInsight} ${reading.summary}`,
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
            خواندن نشان‌های ته‌نشین‌شده
          </p>
          <h1
            className="mt-3 text-3xl font-bold text-[#1C1917] lg:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            فال قهوه
          </h1>
          <p className="mt-4 max-w-prose text-[15px] leading-8 text-[#57534E]">
            در سنت فال قهوه، فنجان پس از نیت به آرامی بر نعلبکی برگردانده می‌شود و سه بخش لبه، میانه و ته فنجان به همراه هم‌نشینی نمادها خوانده می‌شوند.
          </p>

          <figure className="mt-8">
            <div className="aspect-[4/3] overflow-hidden border border-[#DDD4C6] bg-[#F2ECE2]">
              <img
                src={coffeeCupImg}
                alt="فنجان چینی سنتی قهوه با طرح لاجوردی و قهوه‌جوش برنجی روی سنگ تراورتن"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-2.5 text-xs text-[#57534E]">
              فنجان چینی لاجوردی و نعلبکی پس از برگرداندن
            </figcaption>
          </figure>

          <div className="mt-8 border-t border-[#DDD4C6] pt-6">
            <label
              htmlFor="intention-coffee"
              className="block text-sm font-medium text-[#1C1917]"
            >
              نیت شما (اختیاری)
            </label>
            <textarea
              id="intention-coffee"
              rows={2}
              value={intention}
              onChange={(e) => onIntentionChange(e.target.value)}
              placeholder="موضوع یا آرزویی که برای آن فنجان را برمی‌گردانید..."
              className="mt-2 w-full resize-none border border-[#DDD4C6] bg-[#FFFFFF] px-4 py-3 text-sm leading-7 text-[#1C1917] placeholder:text-[#57534E]/70 focus:border-[#1B3B6F] focus:outline-none"
            />
            <div className="mt-4 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onDraw}
                disabled={isTurning}
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap bg-[#1B3B6F] px-6 py-2.5 text-sm font-medium text-[#FAF7F2] transition-colors hover:bg-[#12294D] disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B6F]"
              >
                <RefreshCw
                  className={`h-4 w-4 ${isTurning ? 'animate-spin' : ''}`}
                  aria-hidden="true"
                />
                {isTurning
                  ? 'در حال برگرداندن فنجان...'
                  : reading
                    ? 'برگرداندن فنجان تازه'
                    : 'برگرداندن فنجان'}
              </button>
              <span className="text-xs text-[#57534E]">۲۰ نشان سنتی</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="border border-[#DDD4C6] bg-[#FFFFFF] p-7 sm:p-10">
            {!reading || isTurning ? (
              <div className="flex min-h-[460px] flex-col items-center justify-center py-10 text-center">
                <div
                  className={`relative flex h-56 w-56 items-center justify-center rounded-full border-2 border-[#DDD4C6] bg-[#FAF7F2] ${
                    isTurning ? 'animate-cup-turn' : ''
                  }`}
                >
                  <div className="h-44 w-44 rounded-full border border-dashed border-[#8A6522]/50 bg-[#F2ECE2]/70 p-4">
                    <div className="flex h-full w-full items-center justify-center rounded-full border border-[#1B3B6F]/30 bg-gradient-to-br from-[#3B2A20] via-[#2A1D15] to-[#4A3527]">
                      <div className="h-16 w-16 rounded-full border border-[#C6B39B]/25 bg-[#1C140F]/70" />
                    </div>
                  </div>
                  <div
                    aria-hidden="true"
                    className="absolute -left-5 top-1/2 h-10 w-6 -translate-y-1/2 rounded-l-full border-y-2 border-l-2 border-[#DDD4C6] bg-[#FAF7F2]"
                  />
                </div>
                <h2 className="mt-8 font-poetry text-2xl font-bold text-[#1C1917]">
                  {isTurning ? 'اندکی شکیبا باشید تا نقش‌ها بنشینند' : 'فنجان آماده است'}
                </h2>
                <p className="mt-3 max-w-sm text-sm leading-7 text-[#57534E]">
                  نیت کنید و فنجان را برگردانید تا سه نشان لبه، میانه و ته فنجان آشکار شوند.
                </p>
                {!isTurning ? (
                  <button
                    type="button"
                    onClick={onDraw}
                    className="mt-7 min-h-[44px] border border-[#1B3B6F] px-7 py-2.5 text-sm font-medium text-[#1B3B6F] transition-colors hover:bg-[#1B3B6F] hover:text-[#FAF7F2]"
                  >
                    مشاهده نشان‌های فنجان
                  </button>
                ) : null}
              </div>
            ) : (
              <div key={reading.id} className="animate-fade-up">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DDD4C6] pb-5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E]">
                    <span className="font-medium text-[#1B3B6F]">خوانش فنجان</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#8A6522]">{reading.omen}</span>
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

                <div className="mt-8 grid items-center gap-8 md:grid-cols-12">
                  <div className="flex justify-center md:col-span-5">
                    <div className="relative h-64 w-64 rounded-full border-2 border-[#1B3B6F]/30 bg-[#FAF7F2] p-3">
                      <div className="relative h-full w-full rounded-full border border-[#8A6522]/40 bg-[radial-gradient(circle_at_45%_45%,#F5EFE6_0%,#E3D5C1_52%,#9B8066_78%,#5C4432_100%)]">
                        <div className="pointer-events-none absolute inset-6 rounded-full border border-dashed border-[#4A3527]/25" />
                        <div className="pointer-events-none absolute inset-14 rounded-full border border-[#4A3527]/20" />

                        {reading.slots.map((slot) => {
                          const isSelected = slot.id === activeSlot?.id;
                          return (
                            <button
                              key={slot.id}
                              type="button"
                              onClick={() => setSelectedSlotId(slot.id)}
                              style={{ left: `${slot.x}%`, top: `${slot.y}%` }}
                              aria-label={`${slot.label}: ${slot.symbol.name}`}
                              className={`absolute flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B6F] ${
                                isSelected
                                  ? 'scale-110 bg-[#1B3B6F] text-[#FAF7F2]'
                                  : 'bg-[#FAF7F2]/90 text-[#2A1D15] hover:scale-105'
                              }`}
                            >
                              <CoffeeSymbolArt symbol={slot.symbol.id} className="h-6 w-6" />
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="md:col-span-7">
                    <div className="flex flex-wrap gap-2 border-b border-[#DDD4C6] pb-3">
                      {reading.slots.map((slot) => {
                        const isSelected = slot.id === activeSlot?.id;
                        return (
                          <button
                            key={slot.id}
                            type="button"
                            onClick={() => setSelectedSlotId(slot.id)}
                            className={`min-h-[38px] whitespace-nowrap px-3.5 py-1.5 text-xs font-medium transition-colors ${
                              isSelected
                                ? 'bg-[#1B3B6F] text-[#FAF7F2]'
                                : 'bg-[#F2ECE2] text-[#57534E] hover:text-[#1C1917]'
                            }`}
                          >
                            {slot.label}: {slot.symbol.name}
                          </button>
                        );
                      })}
                    </div>

                    {activeSlot ? (
                      <div className="mt-5">
                        <p className="text-xs text-[#8A6522]">
                          {activeSlot.label} · {activeSlot.timeframe}
                        </p>
                        <h3 className="mt-1.5 font-poetry text-2xl font-bold text-[#1C1917]">
                          {activeSlot.symbol.name} — {activeSlot.symbol.shortTitle}
                        </h3>
                        <p className="mt-3 text-sm leading-8 text-[#57534E]">
                          {activeSlot.symbol.meaning}
                        </p>
                        <p className="mt-3 text-sm leading-7 text-[#1C1917]">
                          پیشنهاد: {activeSlot.symbol.guidance}
                        </p>
                      </div>
                    ) : null}
                  </div>
                </div>

                <div className="mt-8 space-y-4 border-t border-[#DDD4C6] pt-6">
                  <div className="bg-[#F2ECE2]/75 p-5">
                    <h2 className="text-sm font-semibold text-[#1B3B6F]">
                      پیوند و ترکیب نشان‌ها
                    </h2>
                    <p className="mt-2 text-sm leading-7 text-[#1C1917]">
                      {reading.pairInsight}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-base font-semibold text-[#1C1917]">
                      جمع‌بندی فنجان
                    </h3>
                    <p className="mt-2 max-w-prose text-[15px] leading-8 text-[#57534E]">
                      {reading.summary}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
