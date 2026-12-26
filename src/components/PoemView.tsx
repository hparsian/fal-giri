import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Bookmark,
  BookOpen,
  Check,
  Copy,
  Download,
  RefreshCw,
  Search,
  Smartphone,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { CategoryNotes, PoemFortune } from '../types';
import { CelestialCanvas } from './CelestialCanvas';
import { copyTextWithFallback } from '../utils/clipboard';
import { downloadShareCard } from '../utils/share';
import { playPageTurn } from '../utils/sound';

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
  const [mode, setMode] = useState<'draw' | 'index'>('draw');
  const [indexQuery, setIndexQuery] = useState('');
  const [browsedFortune, setBrowsedFortune] = useState<PoemFortune | null>(null);
  const [category, setCategory] = useState<PoemCategoryKey>('general');
  const [showGlossary, setShowGlossary] = useState(false);
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');
  const [exportStatus, setExportStatus] = useState<'idle' | 'post' | 'story' | 'error'>('idle');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speechNote, setSpeechNote] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  const displayedFortune = mode === 'index' ? browsedFortune : activeFortune;

  const stopSpeech = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  };

  useEffect(() => {
    setShowGlossary(false);
    setSpeechNote(null);
    stopSpeech();
  }, [displayedFortune?.id]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      stopSpeech();
    };
  }, []);

  const filteredIndex = useMemo(() => {
    const q = indexQuery.trim().toLowerCase();
    if (!q) return fortunes;
    return fortunes.filter((f) =>
      `${f.matla} ${f.theme} ${f.reference} ${f.interpretation}`.toLowerCase().includes(q),
    );
  }, [fortunes, indexQuery]);

  const scheduleReset = (fn: () => void) => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(fn, 2400);
  };

  const handleDrawWithSound = () => {
    playPageTurn();
    onDraw();
  };

  const handleToggleRecite = () => {
    if (!displayedFortune) return;
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setSpeechNote('مرورگر شما از خوانش صوتی متن پشتیبانی نمی‌کند.');
      return;
    }
    if (isSpeaking) {
      stopSpeech();
      return;
    }
    const voices = window.speechSynthesis.getVoices();
    const persianVoice = voices.find((v) => v.lang.toLowerCase().startsWith('fa'));
    if (!persianVoice) {
      setSpeechNote('صدای فارسی در این دستگاه/مرورگر نصب نیست.');
      return;
    }
    setSpeechNote(null);
    const spokenText = displayedFortune.couplets
      .map((c) => `${c.first}. ${c.second}.`)
      .join(' ');
    const utterance = new SpeechSynthesisUtterance(spokenText);
    utterance.voice = persianVoice;
    utterance.lang = persianVoice.lang;
    utterance.rate = 0.88;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => {
      setIsSpeaking(false);
      setSpeechNote('پخش صوتی انجام نشد.');
    };
    window.speechSynthesis.cancel();
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const handleCopy = async () => {
    if (!displayedFortune) return;
    const versesText = displayedFortune.couplets.map((c) => `${c.first}\n${c.second}`).join('\n\n');
    const intentionLine = intention.trim() ? `نیت: ${intention.trim()}\n\n` : '';
    const text = `${title} — ${displayedFortune.reference}\n${intentionLine}${versesText}\n\nتعبیر:\n${displayedFortune.interpretation}\n\nپیشنهاد:\n${displayedFortune.guidance}`;
    const ok = await copyTextWithFallback(text);
    setCopyStatus(ok ? 'copied' : 'error');
    scheduleReset(() => setCopyStatus('idle'));
  };

  const handleDownloadCard = async (format: 'post' | 'story') => {
    if (!displayedFortune) return;
    const ok = await downloadShareCard({
      kindLabel: title,
      reference: displayedFortune.reference,
      title: displayedFortune.matla,
      lines: displayedFortune.couplets.map((c) => `${c.first}  /  ${c.second}`),
      interpretation: displayedFortune.interpretation,
      theme: 'obsidian',
      format,
    });
    setExportStatus(ok ? format : 'error');
    scheduleReset(() => setExportStatus('idle'));
  };


  return (
    <section className="relative min-h-[82vh] overflow-hidden bg-[#080D1A] text-[#F5EFE4]">
      <CelestialCanvas density={40} />
      <div className="relative mx-auto max-w-[1240px] px-6 py-12 lg:py-16">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#D6B36A]/25 pb-7">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] text-[#D6B36A]">
              {poet === 'hafez' ? 'دیوان خواجه شمس‌الدین محمد حافظ' : 'دیوان شمس و مثنوی معنوی'}
            </p>
            <h1 className="mt-2 font-poetry text-4xl font-bold text-[#F5EFE4] lg:text-5xl">
              {title}
            </h1>
          </div>

          <div className="flex gap-1.5 border border-[#D6B36A]/30 bg-[#0D1526] p-1">
            <button
              type="button"
              onClick={() => setMode('draw')}
              className={`inline-flex min-h-[40px] items-center gap-2 px-4 text-xs font-medium ${
                mode === 'draw' ? 'bg-[#D6B36A] text-[#080D1A]' : 'text-[#9BA5B8] hover:text-[#F5EFE4]'
              }`}
            >
              <RefreshCw className="h-3.5 w-3.5" />
              گشودن دیوان
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('index');
                if (!browsedFortune) setBrowsedFortune(fortunes[0] ?? null);
              }}
              className={`inline-flex min-h-[40px] items-center gap-2 px-4 text-xs font-medium ${
                mode === 'index' ? 'bg-[#D6B36A] text-[#080D1A]' : 'text-[#9BA5B8] hover:text-[#F5EFE4]'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" />
              فهرست کامل ({fortunes.length.toLocaleString('fa-IR')})
            </button>
          </div>
        </div>

        <div className="mt-10 grid items-start gap-10 lg:grid-cols-12">
          {/* Left Column */}
          <div className="lg:col-span-5">
            {mode === 'index' ? (
              <div className="obsidian-panel p-5">
                <div className="relative">
                  <Search className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#D6B36A]" />
                  <input
                    type="search"
                    value={indexQuery}
                    onChange={(e) => setIndexQuery(e.target.value)}
                    placeholder="جست‌وجو در مطلع یا مضمون..."
                    className="min-h-[44px] w-full border border-[#D6B36A]/30 bg-[#080D1A] py-2 pl-4 pr-10 text-xs text-[#F5EFE4] focus:border-[#F0DCA7] focus:outline-none"
                  />
                </div>
                <div className="mt-4 max-h-[540px] divide-y divide-[#D6B36A]/15 overflow-y-auto">
                  {filteredIndex.map((f) => {
                    const active = browsedFortune?.id === f.id;
                    return (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setBrowsedFortune(f)}
                        className={`block w-full p-4 text-start transition-colors ${
                          active ? 'bg-[#D6B36A]/18 text-[#F0DCA7]' : 'hover:bg-[#152038]'
                        }`}
                      >
                        <p className="text-[11px] text-[#D6B36A]">
                          {f.reference} · {f.theme}
                        </p>
                        <p className="mt-1 font-poetry text-lg font-bold text-[#F5EFE4]">
                          {f.matla}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <p className="text-sm leading-8 text-[#9BA5B8]">{subtitle}</p>
                <figure className="overflow-hidden border border-[#D6B36A]/30 bg-[#0D1526]">
                  <div className="aspect-[4/3]">
                    <img
                      src={imagePath}
                      alt={imageAlt}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <figcaption className="border-t border-[#D6B36A]/20 px-4 py-2.5 text-xs text-[#9BA5B8]">
                    {imageCaption}
                  </figcaption>
                </figure>

                <div className="obsidian-panel space-y-5 p-6">
                  <div>
                    <p className="mb-2 text-xs font-medium text-[#D6B36A]">زاویه نگاه تعبیر</p>
                    <div className="flex flex-wrap gap-1.5">
                      {CATEGORY_OPTIONS.map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setCategory(opt.id)}
                          className={`min-h-[36px] border px-3 text-xs font-medium ${
                            category === opt.id
                              ? 'border-[#D6B36A] bg-[#D6B36A] text-[#080D1A]'
                              : 'border-[#D6B36A]/20 bg-[#080D1A] text-[#9BA5B8]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label htmlFor={`intention-${poet}`} className="block text-xs font-medium text-[#F0DCA7]">
                      نیت شما (اختیاری)
                    </label>
                    <textarea
                      id={`intention-${poet}`}
                      rows={2}
                      value={intention}
                      onChange={(e) => onIntentionChange(e.target.value)}
                      placeholder="موضوع یا پرسشی را که در دل دارید بنویسید..."
                      className="mt-2 w-full resize-none border border-[#D6B36A]/25 bg-[#080D1A] px-4 py-3 text-sm text-[#F5EFE4] placeholder:text-[#9BA5B8]/60 focus:border-[#D6B36A] focus:outline-none"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handleDrawWithSound}
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 bg-gradient-to-l from-[#D6B36A] to-[#F0DCA7] px-6 text-sm font-bold text-[#080D1A] hover:opacity-95"
                  >
                    <RefreshCw className="h-4 w-4" />
                    {activeFortune ? 'گرفتن فال دیگر' : 'گشودن دیوان'}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Illuminated Manuscript Reader */}
          <div className="lg:col-span-7">
            {!displayedFortune ? (
              <div className="obsidian-panel flex min-h-[480px] flex-col items-center justify-center px-8 py-16 text-center">
                <div className="mb-6 flex items-center gap-3" aria-hidden="true">
                  <span className="h-px w-12 bg-[#D6B36A]/60" />
                  <span className="text-lg text-[#F0DCA7]">✦</span>
                  <span className="h-px w-12 bg-[#D6B36A]/60" />
                </div>
                <h2 className="font-poetry text-3xl font-bold text-[#F5EFE4]">{ritualNote}</h2>
                <p className="mt-4 max-w-md text-sm leading-8 text-[#9BA5B8]">
                  چشمانتان را برای لحظه‌ای ببندید، نیت خود را در دل مرور کنید و هرگاه آماده بودید دیوان را بگشایید.
                </p>
                <button
                  type="button"
                  onClick={handleDrawWithSound}
                  className="mt-8 min-h-[46px] border border-[#D6B36A] px-8 text-sm font-medium text-[#F0DCA7] hover:bg-[#D6B36A] hover:text-[#080D1A]"
                >
                  اکنون دیوان را بگشایید
                </button>
              </div>
            ) : (
              <article key={displayedFortune.id} className="obsidian-panel animate-fade-up p-7 sm:p-10">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D6B36A]/25 pb-5">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-semibold text-[#F0DCA7]">{displayedFortune.reference}</span>
                    <span className="text-[#9BA5B8]">·</span>
                    <span className="text-[#9BA5B8]">{displayedFortune.theme}</span>
                    <span className="text-[#9BA5B8]">·</span>
                    <span className="text-[#D6B36A]">{displayedFortune.omen}</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleToggleRecite}
                      className="inline-flex items-center gap-1.5 text-xs text-[#9BA5B8] hover:text-[#F0DCA7]"
                    >
                      {isSpeaking ? <VolumeX className="h-4 w-4 text-[#F0DCA7]" /> : <Volume2 className="h-4 w-4" />}
                      {isSpeaking ? 'توقف خوانش' : 'خوانش صوتی'}
                    </button>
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
                    {mode === 'draw' ? (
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
                    ) : null}
                  </div>
                </div>

                {speechNote ? (
                  <p className="mt-4 border border-[#D6B36A]/25 bg-[#080D1A]/75 px-3.5 py-2 text-xs text-[#F0DCA7]">
                    {speechNote}
                  </p>
                ) : null}

                {intention.trim() && mode === 'draw' ? (
                  <p className="mt-4 text-xs text-[#9BA5B8]">
                    نیت: <span className="text-[#F5EFE4]">{intention.trim()}</span>
                  </p>
                ) : null}

                <div className="mt-8 space-y-6 border-b border-[#D6B36A]/20 pb-10 text-center">
                  {displayedFortune.couplets.map((couplet, idx) => (
                    <div
                      key={`${displayedFortune.id}-${idx}`}
                      className="font-poetry grid gap-2 text-xl text-[#F5EFE4] sm:grid-cols-2 sm:gap-8 sm:text-[23px]"
                    >
                      <p className="sm:text-left">{couplet.first}</p>
                      <p className="sm:text-right">{couplet.second}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 space-y-6">
                  <div>
                    <h2 className="text-base font-semibold text-[#F0DCA7]">تعبیر و پیام ابیات</h2>
                    <p className="mt-2.5 text-[15px] leading-8 text-[#F5EFE4]/90">
                      {displayedFortune.interpretation}
                    </p>
                  </div>

                  <div className="border-t border-[#D6B36A]/20 pt-5">
                    <p className="text-xs font-medium text-[#D6B36A]">
                      پاسخ ویژه با محور «{CATEGORY_OPTIONS.find((c) => c.id === category)?.label}»
                    </p>
                    <p className="mt-2 text-sm leading-8 text-[#F5EFE4]/90">
                      {displayedFortune.categoryNotes[category]}
                    </p>
                  </div>

                  <div className="border border-[#D6B36A]/30 bg-[#080D1A]/85 p-5">
                    <h3 className="text-sm font-semibold text-[#F0DCA7]">نشان و پیشنهاد</h3>
                    <p className="mt-2 text-sm leading-7 text-[#9BA5B8]">{displayedFortune.guidance}</p>
                  </div>

                  {displayedFortune.glossary.length > 0 ? (
                    <div className="border-t border-[#D6B36A]/20 pt-4">
                      <button
                        type="button"
                        onClick={() => setShowGlossary((prev) => !prev)}
                        className="text-xs font-medium text-[#F0DCA7] hover:underline"
                      >
                        {showGlossary ? 'بستن واژه‌نامه ابیات' : 'مشاهده واژه‌نامه و معنی واژگان دشوار'}
                      </button>
                      {showGlossary ? (
                        <dl className="mt-4 divide-y divide-[#D6B36A]/15 border-y border-[#D6B36A]/15">
                          {displayedFortune.glossary.map((entry) => (
                            <div
                              key={entry.word}
                              className="flex flex-wrap items-baseline justify-between gap-2 py-2.5 text-sm"
                            >
                              <dt className="font-poetry font-bold text-[#F0DCA7]">{entry.word}</dt>
                              <dd className="text-xs leading-6 text-[#9BA5B8]">{entry.meaning}</dd>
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
      </div>
    </section>
  );
}
