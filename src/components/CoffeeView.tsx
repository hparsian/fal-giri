import { useEffect, useMemo, useRef, useState, type ChangeEvent } from 'react';
import { Bookmark, BookOpen, Camera, Check, Coffee, Copy, Download, RefreshCw, Search, Smartphone } from 'lucide-react';
import type { CoffeeReading } from '../types';
import { COFFEE_SYMBOLS } from '../data/coffee';
import { CoffeeSymbolArt } from './CoffeeSymbolArt';
import { CelestialCanvas } from './CelestialCanvas';
import { copyTextWithFallback } from '../utils/clipboard';
import { downloadShareCard } from '../utils/share';
import { playCupSettle } from '../utils/sound';
import { optionalAuthFetch } from '../lib/firebase';
import coffeeCupImg from '../assets/images/falgir_coffee_velvet_1798289423697.jpg';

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
  const [mode, setMode] = useState<'ritual' | 'dictionary'>('ritual');
  const [symbolQuery, setSymbolQuery] = useState('');
  const [selectedSlotId, setSelectedSlotId] = useState<'rim' | 'middle' | 'base'>('rim');
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');
  const [exportStatus, setExportStatus] = useState<'idle' | 'post' | 'story' | 'error'>('idle');
  const [visionLoading, setVisionLoading] = useState(false);
  const [visionError, setVisionError] = useState<string | null>(null);
  const [visionResult, setVisionResult] = useState<{
    isCoffeeCup: boolean;
    confidence: number;
    detectedSymbols: string[];
    note: string;
  } | null>(null);
  const [visionEditNote, setVisionEditNote] = useState('');
  const timerRef = useRef<number | null>(null);
  const prevTurningRef = useRef(false);

  useEffect(() => {
    setSelectedSlotId('rim');
  }, [reading?.id]);

  useEffect(() => {
    if (prevTurningRef.current && !isTurning && reading) {
      playCupSettle();
    }
    prevTurningRef.current = isTurning;
  }, [isTurning, reading]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const scheduleReset = (fn: () => void) => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(fn, 2400);
  };

  const filteredSymbols = useMemo(() => {
    const q = symbolQuery.trim().toLowerCase();
    if (!q) return COFFEE_SYMBOLS;
    return COFFEE_SYMBOLS.filter((s) =>
      `${s.name} ${s.shortTitle} ${s.meaning} ${s.energy}`.toLowerCase().includes(q),
    );
  }, [symbolQuery]);

  const activeSlot =
    reading?.slots.find((slot) => slot.id === selectedSlotId) ?? reading?.slots[0] ?? null;

  const handleCopy = async () => {
    if (!reading) return;
    const symbolsText = reading.slots
      .map((s) => `${s.label} (${s.timeframe}): ${s.symbol.name} — ${s.symbol.meaning}`)
      .join('\n');
    const intentionLine = intention.trim() ? `نیت: ${intention.trim()}\n\n` : '';
    const text = `فال قهوه FALGIR\n${intentionLine}${symbolsText}\n\nترکیب نشان‌ها:\n${reading.pairInsight}\n\nجمع‌بندی:\n${reading.summary}`;
    const ok = await copyTextWithFallback(text);
    setCopyStatus(ok ? 'copied' : 'error');
    scheduleReset(() => setCopyStatus('idle'));
  };

  const handleDownloadCard = async (format: 'post' | 'story') => {
    if (!reading) return;
    const ok = await downloadShareCard({
      kindLabel: 'فال قهوه فالگیر',
      reference: 'سه جایگاه فنجان',
      title: reading.slots.map((s) => s.symbol.name).join(' · '),
      lines: reading.slots.map((s) => `${s.label}: ${s.symbol.name} — ${s.symbol.shortTitle}`),
      interpretation: `${reading.pairInsight} ${reading.summary}`,
      theme: 'obsidian',
      format,
    });
    setExportStatus(ok ? format : 'error');
    scheduleReset(() => setExportStatus('idle'));
  };

  const handlePhotoUpload = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (file.size > 4 * 1024 * 1024) {
      setVisionError('حجم تصویر باید حداکثر ۴ مگابایت باشد.');
      return;
    }
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setVisionError('فرمت تصویر باید JPG، PNG یا WebP باشد.');
      return;
    }
    setVisionError(null);
    setVisionResult(null);
    setVisionLoading(true);
    try {
      const base64 = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
          const raw = String(reader.result ?? '');
          resolve(raw.includes(',') ? raw.split(',')[1] : raw);
        };
        reader.onerror = () => reject(new Error('read_failed'));
        reader.readAsDataURL(file);
      });
      const res = await optionalAuthFetch('/api/ai/coffee-vision', {
        method: 'POST',
        body: JSON.stringify({ imageBase64: base64, mimeType: file.type }),
      });
      const data = (await res.json()) as {
        analysis?: {
          isCoffeeCup: boolean;
          confidence: number;
          detectedSymbols: string[];
          note: string;
        };
        error?: string;
      };
      if (!res.ok || !data.analysis) {
        setVisionError(data.error || 'تحلیل تصویری هوش مصنوعی در این لحظه در دسترس نیست.');
        return;
      }
      setVisionResult(data.analysis);
      setVisionEditNote(data.analysis.detectedSymbols.join('، '));
    } catch {
      setVisionError('خطا در ارسال یا تحلیل تصویر. لطفاً نمادها را به‌صورت دستی بخوانید.');
    } finally {
      setVisionLoading(false);
      event.target.value = '';
    }
  };

  return (
    <section className="relative min-h-[82vh] overflow-hidden bg-[#080D1A] text-[#F5EFE4]">
      <CelestialCanvas density={40} />
      <div className="relative mx-auto max-w-[1240px] px-6 py-12 lg:py-16">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#D6B36A]/25 pb-7">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] text-[#D6B36A]">
              خواندن نشان‌های ته‌نشین‌شده · ۲۰ نماد سنتی
            </p>
            <h1 className="mt-2 font-poetry text-4xl font-bold text-[#F5EFE4] lg:text-5xl">
              فال قهوه و خوانش فنجان
            </h1>
          </div>
          <div className="flex gap-1.5 border border-[#D6B36A]/30 bg-[#0D1526] p-1">
            <button
              type="button"
              onClick={() => setMode('ritual')}
              className={`inline-flex min-h-[40px] items-center gap-2 px-4 text-xs font-medium ${
                mode === 'ritual' ? 'bg-[#D6B36A] text-[#080D1A]' : 'text-[#9BA5B8] hover:text-[#F5EFE4]'
              }`}
            >
              <Coffee className="h-3.5 w-3.5" />
              برگرداندن فنجان
            </button>
            <button
              type="button"
              onClick={() => setMode('dictionary')}
              className={`inline-flex min-h-[40px] items-center gap-2 px-4 text-xs font-medium ${
                mode === 'dictionary' ? 'bg-[#D6B36A] text-[#080D1A]' : 'text-[#9BA5B8] hover:text-[#F5EFE4]'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" />
              فرهنگ ۲۰ نماد
            </button>
          </div>
        </div>

        {mode === 'dictionary' ? (
          <div className="mt-8">
            <div className="relative max-w-md">
              <Search className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#D6B36A]" />
              <input
                type="search"
                value={symbolQuery}
                onChange={(e) => setSymbolQuery(e.target.value)}
                placeholder="جست‌وجوی نماد در فنجان (مثلاً پرنده، کلید، ماه)..."
                className="min-h-[46px] w-full border border-[#D6B36A]/35 bg-[#0D1526] py-2 pl-4 pr-11 text-sm text-[#F5EFE4] placeholder:text-[#9BA5B8]/70 focus:border-[#F0DCA7] focus:outline-none"
              />
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {filteredSymbols.map((sym) => (
                <article key={sym.id} className="obsidian-panel p-5">
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center border border-[#D6B36A]/45 bg-[#080D1A] text-[#F0DCA7]">
                      <CoffeeSymbolArt symbol={sym.id} className="h-6 w-6" />
                    </span>
                    <span className="text-[11px] text-[#D6B36A]">{sym.energy}</span>
                  </div>
                  <h2 className="mt-4 font-poetry text-xl font-bold text-[#F5EFE4]">{sym.name}</h2>
                  <p className="mt-1 text-xs font-medium text-[#F0DCA7]">{sym.shortTitle}</p>
                  <p className="mt-2 text-xs leading-6 text-[#9BA5B8]">{sym.meaning}</p>
                  <p className="mt-2.5 border-t border-[#D6B36A]/15 pt-2 text-[11px] leading-6 text-[#F5EFE4]/80">
                    {sym.guidance}
                  </p>
                </article>
              ))}
            </div>
          </div>
        ) : (
          <div className="mt-10 grid items-start gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <figure className="overflow-hidden border border-[#D6B36A]/30 bg-[#0D1526]">
                <div className="aspect-[4/3]">
                  <img
                    src={coffeeCupImg}
                    alt="فنجان چینی لاجوردی و طلایی قهوه ترک کنار قهوه‌جوش برنجی روی مخمل سرمه‌ای"
                    className="h-full w-full object-cover"
                  />
                </div>
              </figure>

              <div className="obsidian-panel p-6">
                <label htmlFor="intention-coffee" className="block text-xs font-semibold text-[#F0DCA7]">
                  نیت شما (اختیاری)
                </label>
                <textarea
                  id="intention-coffee"
                  rows={2}
                  value={intention}
                  onChange={(e) => onIntentionChange(e.target.value)}
                  placeholder="موضوع یا آرزویی که برای آن فنجان را برمی‌گردانید..."
                  className="mt-2 w-full resize-none border border-[#D6B36A]/25 bg-[#080D1A] px-4 py-3 text-sm leading-7 text-[#F5EFE4] placeholder:text-[#9BA5B8]/60 focus:border-[#D6B36A] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={onDraw}
                  disabled={isTurning}
                  className="mt-4 inline-flex min-h-[48px] w-full items-center justify-center gap-2 bg-gradient-to-l from-[#D6B36A] to-[#F0DCA7] px-6 text-sm font-bold text-[#080D1A] hover:opacity-95 disabled:opacity-60"
                >
                  <RefreshCw className={`h-4 w-4 ${isTurning ? 'animate-spin' : ''}`} />
                  {isTurning
                    ? 'در حال برگرداندن فنجان...'
                    : reading
                      ? 'برگرداندن فنجان تازه'
                      : 'برگرداندن فنجان'}
                </button>
              </div>

              <div className="obsidian-panel p-5">
                <div className="flex items-center gap-2 text-[#F0DCA7]">
                  <Camera className="h-4 w-4" aria-hidden="true" />
                  <h2 className="text-sm font-semibold">تحلیل تصویری فنجان (آزمایشی با AI)</h2>
                </div>
                <p className="mt-2 text-xs leading-6 text-[#9BA5B8]">
                  عکس فنجان خود را بارگذاری کنید تا سرویس هوشمند سرور نمادهای احتمالی را با درصد اطمینان تقریبی پیشنهاد دهد.
                </p>
                <label className="mt-3 inline-flex min-h-[40px] cursor-pointer items-center justify-center border border-[#D6B36A]/50 px-4 text-xs font-medium text-[#F0DCA7] hover:bg-[#D6B36A]/15">
                  {visionLoading ? 'در حال بررسی تصویر...' : 'انتخاب عکس فنجان'}
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={(e) => void handlePhotoUpload(e)}
                    className="sr-only"
                    disabled={visionLoading}
                  />
                </label>
                {visionError ? (
                  <p className="mt-3 border border-[#F59E0B]/40 bg-[#451A03]/45 p-3 text-xs leading-6 text-[#FDE68A]">
                    {visionError}
                  </p>
                ) : null}
                {visionResult ? (
                  <div className="mt-4 space-y-2.5 border border-[#D6B36A]/25 bg-[#080D1A] p-4 text-xs leading-6 text-[#F5EFE4]/90">
                    <p>
                      <span className="font-semibold text-[#F0DCA7]">اطمینان بصری تقریبی:</span>{' '}
                      {visionResult.confidence.toLocaleString('fa-IR')}٪
                    </p>
                    <p>{visionResult.note}</p>
                    <label className="block pt-1">
                      <span className="font-medium text-[#D6B36A]">ویرایش دستی نمادهای دیده‌شده:</span>
                      <input
                        type="text"
                        value={visionEditNote}
                        onChange={(e) => setVisionEditNote(e.target.value)}
                        className="mt-1.5 min-h-[38px] w-full border border-[#D6B36A]/25 bg-[#0D1526] px-3 text-xs text-[#F5EFE4]"
                      />
                    </label>
                  </div>
                ) : null}
              </div>
            </div>

            <div className="obsidian-panel min-h-[540px] p-7 sm:p-10 lg:col-span-7">
              {!reading || isTurning ? (
                <div className="flex min-h-[460px] flex-col items-center justify-center py-10 text-center">
                  <div
                    className={`relative flex h-60 w-60 items-center justify-center rounded-full border-2 border-[#D6B36A]/55 bg-[#080D1A] shadow-[0_0_50px_rgba(214,179,106,0.12)] ${
                      isTurning ? 'animate-cup-turn' : ''
                    }`}
                  >
                    <div className="h-48 w-48 rounded-full border border-dashed border-[#D6B36A]/45 bg-[#121C33] p-4">
                      <div className="flex h-full w-full items-center justify-center rounded-full border border-[#D6B36A]/35 bg-gradient-to-br from-[#3B2A20] via-[#1C140F] to-[#4A3527]">
                        <div className="h-16 w-16 rounded-full border border-[#D6B36A]/25 bg-[#0D0906]/80" />
                      </div>
                    </div>
                  </div>
                  <h2 className="mt-8 font-poetry text-3xl font-bold text-[#F5EFE4]">
                    {isTurning ? 'اندکی شکیبا باشید تا نقش‌ها بنشینند' : 'فنجان آماده است'}
                  </h2>
                  <p className="mt-3 max-w-sm text-sm leading-7 text-[#9BA5B8]">
                    نیت کنید و فنجان را برگردانید تا سه نشان لبه، میانه و ته فنجان آشکار شوند.
                  </p>
                </div>
              ) : (
                <div key={reading.id} className="animate-fade-up">
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D6B36A]/20 pb-5">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-semibold text-[#F0DCA7]">خوانش فنجان</span>
                      <span className="text-[#9BA5B8]">·</span>
                      <span className="text-[#D6B36A]">{reading.omen}</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex items-center gap-1.5 text-xs text-[#9BA5B8] hover:text-[#F0DCA7]"
                      >
                        {copyStatus === 'copied' ? <Check className="h-4 w-4 text-[#6EE7B7]" /> : <Copy className="h-4 w-4" />}
                        {copyStatus === 'copied' ? 'کپی شد' : 'کپی'}
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleDownloadCard('post')}
                        className="inline-flex items-center gap-1.5 text-xs text-[#9BA5B8] hover:text-[#F0DCA7]"
                      >
                        <Download className="h-4 w-4" />
                        {exportStatus === 'post' ? 'ذخیره شد' : 'کارت پست'}
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleDownloadCard('story')}
                        className="inline-flex items-center gap-1.5 text-xs text-[#D6B36A] hover:text-[#F0DCA7]"
                      >
                        <Smartphone className="h-4 w-4" />
                        {exportStatus === 'story' ? 'ذخیره استوری' : 'کارت استوری'}
                      </button>
                      <button
                        type="button"
                        onClick={onSave}
                        disabled={isSaved}
                        className={`inline-flex items-center gap-1.5 text-xs font-medium ${
                          isSaved ? 'text-[#6EE7B7]' : 'text-[#F0DCA7] hover:underline'
                        }`}
                      >
                        <Bookmark className="h-4 w-4" fill={isSaved ? 'currentColor' : 'none'} />
                        {isSaved ? 'ذخیره شد' : 'ذخیره'}
                      </button>
                    </div>
                  </div>

                  <div className="mt-8 grid items-center gap-8 md:grid-cols-12">
                    <div className="flex justify-center md:col-span-5">
                      <div className="relative h-64 w-64 rounded-full border-2 border-[#D6B36A]/55 bg-[#080D1A] p-3">
                        <div className="relative h-full w-full rounded-full border border-[#D6B36A]/35 bg-[radial-gradient(circle_at_45%_45%,#E5D6BF_0%,#B79B79_50%,#5D4330_80%,#241811_100%)]">
                          <div className="pointer-events-none absolute inset-6 rounded-full border border-dashed border-[#241811]/30" />
                          {reading.slots.map((slot) => {
                            const isSelected = slot.id === activeSlot?.id;
                            return (
                              <button
                                key={slot.id}
                                type="button"
                                onClick={() => setSelectedSlotId(slot.id)}
                                style={{ left: `${slot.x}%`, top: `${slot.y}%` }}
                                aria-label={`${slot.label}: ${slot.symbol.name}`}
                                className={`absolute flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full transition-transform ${
                                  isSelected
                                    ? 'scale-110 bg-[#080D1A] text-[#F0DCA7] ring-2 ring-[#F0DCA7]'
                                    : 'bg-[#F6F3ED]/90 text-[#1C140F] hover:scale-105'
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
                      <div className="flex flex-wrap gap-2 border-b border-[#D6B36A]/20 pb-3">
                        {reading.slots.map((slot) => (
                          <button
                            key={slot.id}
                            type="button"
                            onClick={() => setSelectedSlotId(slot.id)}
                            className={`min-h-[38px] border px-3.5 text-xs font-medium ${
                              slot.id === activeSlot?.id
                                ? 'border-[#D6B36A] bg-[#D6B36A] text-[#080D1A]'
                                : 'border-[#D6B36A]/20 bg-[#080D1A] text-[#9BA5B8]'
                            }`}
                          >
                            {slot.label}: {slot.symbol.name}
                          </button>
                        ))}
                      </div>
                      {activeSlot ? (
                        <div className="mt-5">
                          <p className="text-xs text-[#D6B36A]">
                            {activeSlot.label} · {activeSlot.timeframe}
                          </p>
                          <h3 className="mt-1.5 font-poetry text-2xl font-bold text-[#F5EFE4]">
                            {activeSlot.symbol.name} — {activeSlot.symbol.shortTitle}
                          </h3>
                          <p className="mt-3 text-sm leading-8 text-[#9BA5B8]">
                            {activeSlot.symbol.meaning}
                          </p>
                          <p className="mt-3 text-sm leading-7 text-[#F0DCA7]">
                            پیشنهاد: {activeSlot.symbol.guidance}
                          </p>
                        </div>
                      ) : null}
                    </div>
                  </div>

                  <div className="mt-8 space-y-4 border-t border-[#D6B36A]/20 pt-6">
                    <div className="border border-[#D6B36A]/30 bg-[#080D1A]/85 p-5">
                      <h2 className="text-sm font-semibold text-[#F0DCA7]">پیوند و ترکیب نشان‌ها</h2>
                      <p className="mt-2 text-sm leading-7 text-[#F5EFE4]/90">{reading.pairInsight}</p>
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-[#F5EFE4]">جمع‌بندی فنجان</h3>
                      <p className="mt-2 text-[15px] leading-8 text-[#9BA5B8]">{reading.summary}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
