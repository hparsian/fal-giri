import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  Bookmark,
  BookOpen,
  Check,
  Copy,
  Download,
  RefreshCw,
  Search,
  Square,
  Volume2,
} from 'lucide-react';
import type {
  IntentionCategory,
  IstikharaEntry,
  IstikharaMethod,
  TasbihResult,
} from '../types';
import { copyTextWithFallback } from '../utils/clipboard';
import { downloadShareCard, type ShareCardFormat } from '../utils/share';
import { getIstikharaRulingGroup, ISTIKHARA_ENTRIES } from '../data/istikhara';
import { playBeadClick, playPageTurn } from '../utils/sound';
import istikharaImg from '../assets/images/istikhara_quran_stand_1798288282485.jpg';

interface IstikharaViewProps {
  method: IstikharaMethod;
  intention: string;
  category: IntentionCategory;
  quranResult: IstikharaEntry | null;
  tasbihResult: TasbihResult | null;
  isTasbihAnimating: boolean;
  isSaved: boolean;
  repeatWarning: boolean;
  totalEntries: number;
  onMethodChange: (method: IstikharaMethod) => void;
  onIntentionChange: (val: string) => void;
  onCategoryChange: (category: IntentionCategory) => void;
  onDrawQuran: () => void;
  onDrawTasbih: () => void;
  onSave: () => void;
}

const ISTIKHARA_CATEGORIES: Array<{ id: IntentionCategory; label: string }> = [
  { id: 'general', label: 'کلی' },
  { id: 'trade', label: 'کار و معامله' },
  { id: 'relationship', label: 'ازدواج و پیوند' },
  { id: 'travel', label: 'سفر' },
  { id: 'work', label: 'تغییر مسیر' },
];

const RULING_STYLE: Record<'good' | 'moderate' | 'bad', string> = {
  good: 'text-[#164E3B] bg-[#164E3B]/10',
  moderate: 'text-[#8A6522] bg-[#8A6522]/12',
  bad: 'text-[#9A3412] bg-[#9A3412]/10',
};

function getAyahAudioUrl(surahNumber: number, ayahNumber: number): string {
  const s = String(surahNumber).padStart(3, '0');
  const a = String(ayahNumber).padStart(3, '0');
  return `https://everyayah.com/data/Alafasy_128kbps/${s}${a}.mp3`;
}

export function IstikharaView({
  method,
  intention,
  category,
  quranResult,
  tasbihResult,
  isTasbihAnimating,
  isSaved,
  repeatWarning,
  totalEntries,
  onMethodChange,
  onIntentionChange,
  onCategoryChange,
  onDrawQuran,
  onDrawTasbih,
  onSave,
}: IstikharaViewProps) {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');
  const [exportStatus, setExportStatus] = useState<'idle' | 'post' | 'story' | 'error'>('idle');
  const [consultedConfirmed, setConsultedConfirmed] = useState(false);

  // Quran browser mode & audio recitation state
  const [quranPanelMode, setQuranPanelMode] = useState<'draw' | 'browse'>('draw');
  const [browseQuery, setBrowseQuery] = useState('');
  const [browsedEntry, setBrowsedEntry] = useState<IstikharaEntry | null>(ISTIKHARA_ENTRIES[0]);
  const [audioState, setAudioState] = useState<'idle' | 'loading' | 'playing' | 'error'>('idle');
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Interactive tap-to-count Tasbih beads
  const [manualCount, setManualCount] = useState(0);

  const timerRef = useRef<number | null>(null);

  const displayedQuran = quranPanelMode === 'browse' ? browsedEntry : quranResult;

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    // Stop playing audio whenever displayed verse changes
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    setAudioState('idle');
  }, [displayedQuran?.id, method]);

  const filteredEntries = useMemo(() => {
    const q = browseQuery.trim().toLowerCase();
    if (!q) return ISTIKHARA_ENTRIES;
    return ISTIKHARA_ENTRIES.filter((entry) =>
      `${entry.surahName} ${entry.ayahLabel} ${entry.pageNumber} ${entry.translation} ${entry.rulingLabel}`
        .toLowerCase()
        .includes(q),
    );
  }, [browseQuery]);

  const scheduleReset = (setter: () => void) => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(setter, 2400);
  };

  const handleToggleRecitation = async (entry: IstikharaEntry) => {
    if (audioState === 'playing' || audioState === 'loading') {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      setAudioState('idle');
      return;
    }
    try {
      setAudioState('loading');
      const audio = new Audio(getAyahAudioUrl(entry.surahNumber, entry.ayahNumber));
      audioRef.current = audio;
      audio.onended = () => {
        setAudioState('idle');
        audioRef.current = null;
      };
      audio.onerror = () => {
        setAudioState('error');
        audioRef.current = null;
      };
      await audio.play();
      setAudioState('playing');
    } catch {
      setAudioState('error');
      audioRef.current = null;
    }
  };

  const handleCopy = async () => {
    let text = '';
    if (method === 'quran' && displayedQuran) {
      text = `استخاره با قرآن — سوره ${displayedQuran.surahName} (${displayedQuran.ayahLabel})، صفحه ${displayedQuran.pageNumber}\nحکم: ${displayedQuran.rulingLabel}${intention.trim() && quranPanelMode === 'draw' ? `\nنیت: ${intention.trim()}` : ''}\n\n${displayedQuran.arabicText}\n\nترجمه:\n${displayedQuran.translation}\n\nتعبیر کلی:\n${displayedQuran.generalMeaning}\n\nکار و معامله: ${displayedQuran.workMeaning}\nازدواج: ${displayedQuran.marriageMeaning}\n\nنکته: ${displayedQuran.cautionNote}`;
    } else if (method === 'tasbih' && tasbihResult) {
      text = `استخاره با تسبیح\nحکم: ${tasbihResult.rulingLabel}${intention.trim() ? `\nنیت: ${intention.trim()}` : ''}\n\n${tasbihResult.title}\n${tasbihResult.meaning}\n\nتوصیه: ${tasbihResult.guidance}`;
    }
    if (!text) return;

    const ok = await copyTextWithFallback(text);
    setCopyStatus(ok ? 'copied' : 'error');
    scheduleReset(() => setCopyStatus('idle'));
  };

  const handleDownloadCard = async (format: ShareCardFormat) => {
    if (method === 'quran' && displayedQuran) {
      const ok = await downloadShareCard({
        kindLabel: 'استخاره با قرآن',
        reference: `سوره ${displayedQuran.surahName} · ${displayedQuran.ayahLabel} · ص ${displayedQuran.pageNumber.toLocaleString('fa-IR')}`,
        title: `حکم: ${displayedQuran.rulingLabel}`,
        arabicLine: displayedQuran.arabicText,
        lines: [displayedQuran.translation],
        interpretation: displayedQuran.generalMeaning,
        theme: 'emerald',
        format,
      });
      setExportStatus(ok ? format : 'error');
      scheduleReset(() => setExportStatus('idle'));
    } else if (method === 'tasbih' && tasbihResult) {
      const ok = await downloadShareCard({
        kindLabel: 'استخاره با تسبیح',
        reference: `باقی‌مانده ${tasbihResult.remainder.toLocaleString('fa-IR')} دانه`,
        title: `حکم: ${tasbihResult.rulingLabel}`,
        lines: [tasbihResult.title],
        interpretation: tasbihResult.meaning,
        theme: 'emerald',
        format,
      });
      setExportStatus(ok ? format : 'error');
      scheduleReset(() => setExportStatus('idle'));
    }
  };

  const handleManualBeadTap = () => {
    playBeadClick();
    setManualCount((prev) => (prev >= 33 ? 1 : prev + 1));
  };

  const manualRemainder = manualCount > 0 ? (manualCount % 3 === 0 ? 3 : manualCount % 3) : 0;

  const currentRulingGroup =
    method === 'quran' && displayedQuran
      ? getIstikharaRulingGroup(displayedQuran.ruling)
      : method === 'tasbih' && tasbihResult
        ? tasbihResult.ruling
        : 'moderate';

  return (
    <section className="mx-auto max-w-[1200px] px-6 py-12 lg:py-16">
      <div className="grid items-start gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-xs font-medium text-[#164E3B]">
            طلب خیر و راهنمایی پس از اندیشه و مشورت
          </p>
          <h1
            className="mt-3 text-3xl font-bold text-[#1C1917] lg:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            استخاره با قرآن و تسبیح
          </h1>
          <p className="mt-4 max-w-prose text-[15px] leading-8 text-[#57534E]">
            استخاره به معنای طلب خیر از خداوند در کارهای مباحی است که پس از تفکر و مشورت با افراد آگاه همچنان در آن تردید باقی مانده است. این بخش مستقل از فال و سرگرمی طراحی شده است.
          </p>

          <div className="mt-6 space-y-5 border-t border-[#DDD4C6] pt-6">
            <div>
              <p className="mb-2 text-xs font-medium text-[#57534E]">روش استخاره</p>
              <div className="grid grid-cols-2 gap-1 bg-[#E7F0EA] p-1">
                <button
                  type="button"
                  onClick={() => onMethodChange('quran')}
                  className={`min-h-[42px] whitespace-nowrap px-3 text-sm font-medium transition-colors ${
                    method === 'quran'
                      ? 'bg-[#FFFFFF] text-[#164E3B]'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  استخاره با قرآن
                </button>
                <button
                  type="button"
                  onClick={() => onMethodChange('tasbih')}
                  className={`min-h-[42px] whitespace-nowrap px-3 text-sm font-medium transition-colors ${
                    method === 'tasbih'
                      ? 'bg-[#FFFFFF] text-[#164E3B]'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  استخاره با تسبیح
                </button>
              </div>
            </div>

            {method === 'quran' ? (
              <div>
                <p className="mb-2 text-xs font-medium text-[#57534E]">حالت نمایش قرآن</p>
                <div className="grid grid-cols-2 gap-1 bg-[#E7F0EA] p-1">
                  <button
                    type="button"
                    onClick={() => setQuranPanelMode('draw')}
                    className={`min-h-[38px] whitespace-nowrap px-3 text-xs font-medium transition-colors ${
                      quranPanelMode === 'draw'
                        ? 'bg-[#FFFFFF] text-[#164E3B]'
                        : 'text-[#57534E] hover:text-[#1C1917]'
                    }`}
                  >
                    گرفتن استخاره
                  </button>
                  <button
                    type="button"
                    onClick={() => setQuranPanelMode('browse')}
                    className={`inline-flex min-h-[38px] items-center justify-center gap-1.5 whitespace-nowrap px-3 text-xs font-medium transition-colors ${
                      quranPanelMode === 'browse'
                        ? 'bg-[#FFFFFF] text-[#164E3B]'
                        : 'text-[#57534E] hover:text-[#1C1917]'
                    }`}
                  >
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    مرور {totalEntries.toLocaleString('fa-IR')} آیه
                  </button>
                </div>
              </div>
            ) : null}

            {method === 'quran' && quranPanelMode === 'browse' ? (
              <div className="border border-[#DDD4C6] bg-[#FFFFFF] p-4">
                <div className="relative">
                  <Search
                    className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#164E3B]"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={browseQuery}
                    onChange={(e) => setBrowseQuery(e.target.value)}
                    placeholder="جست‌وجوی سوره، شماره صفحه یا ترجمه..."
                    className="min-h-[42px] w-full border border-[#DDD4C6] bg-[#FAF7F2] py-2 pl-3 pr-10 text-xs text-[#1C1917] focus:border-[#164E3B] focus:outline-none"
                  />
                </div>
                <div className="mt-3 max-h-[380px] divide-y divide-[#E7E0D5] overflow-y-auto">
                  {filteredEntries.map((entry) => {
                    const active = browsedEntry?.id === entry.id;
                    const group = getIstikharaRulingGroup(entry.ruling);
                    return (
                      <button
                        key={entry.id}
                        type="button"
                        onClick={() => {
                          playPageTurn();
                          setBrowsedEntry(entry);
                        }}
                        className={`block w-full px-3 py-3 text-start transition-colors ${
                          active ? 'bg-[#E7F0EA]' : 'hover:bg-[#FAF7F2]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="font-semibold text-[#1C1917]">
                            سوره {entry.surahName} · {entry.ayahLabel}
                          </span>
                          <span className={`px-2 py-0.5 text-[10px] font-medium ${RULING_STYLE[group]}`}>
                            {entry.rulingLabel}
                          </span>
                        </div>
                        <p className="mt-1 truncate text-[11px] text-[#57534E]">
                          صفحه {entry.pageNumber.toLocaleString('fa-IR')} · {entry.translation}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <>
                <figure>
                  <div className="aspect-[4/3] overflow-hidden border border-[#DDD4C6] bg-[#E7F0EA]">
                    <img
                      src={istikharaImg}
                      alt="نسخه خطی با جلد زمردی و لاجوردی روی رحل چوبی کنار تسبیح"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <figcaption className="mt-2.5 text-xs text-[#57534E]">
                    همراه با پخش صوتی ترتیل و شماره صفحه مصحف مدینه (۶۰۴ صفحه‌ای)
                  </figcaption>
                </figure>

                <div>
                  <p className="mb-2 text-xs font-medium text-[#57534E]">موضوع نیت</p>
                  <div className="flex flex-wrap gap-1.5">
                    {ISTIKHARA_CATEGORIES.map((item) => {
                      const isActive = category === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => onCategoryChange(item.id)}
                          className={`min-h-[36px] whitespace-nowrap px-3 text-xs font-medium transition-colors ${
                            isActive
                              ? 'bg-[#164E3B] text-[#FAF7F2]'
                              : 'border border-[#DDD4C6] bg-[#FFFFFF] text-[#57534E] hover:border-[#164E3B]'
                          }`}
                        >
                          {item.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="intention-istikhara"
                    className="block text-sm font-medium text-[#1C1917]"
                  >
                    شرح نیت (اختیاری)
                  </label>
                  <textarea
                    id="intention-istikhara"
                    rows={2}
                    value={intention}
                    onChange={(e) => onIntentionChange(e.target.value)}
                    placeholder="نیت مشخص و واحدی را بنویسید..."
                    className="mt-2 w-full resize-none border border-[#DDD4C6] bg-[#FFFFFF] px-4 py-3 text-sm leading-7 text-[#1C1917] placeholder:text-[#57534E]/70 focus:border-[#164E3B] focus:outline-none"
                  />
                </div>

                <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-6 text-[#57534E]">
                  <input
                    type="checkbox"
                    checked={consultedConfirmed}
                    onChange={(e) => setConsultedConfirmed(e.target.checked)}
                    className="mt-1 h-4 w-4 accent-[#164E3B]"
                  />
                  <span>
                    پیش از استخاره درباره این موضوع اندیشیده و در صورت نیاز مشورت کرده‌ام و کار روشن یا نادرستی را به استخاره نمی‌سپارم.
                  </span>
                </label>

                {repeatWarning ? (
                  <div className="flex items-start gap-2.5 border border-[#8A6522]/40 bg-[#8A6522]/8 p-3.5 text-xs leading-6 text-[#57534E]">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#8A6522]" aria-hidden="true" />
                    <span>
                      در سنت دینی، تکرار استخاره برای یک نیت واحد در یک روز پسندیده نیست. اگر تغییری در شرایط رخ نداده، به همان نتیجه نخست عمل کنید.
                    </span>
                  </div>
                ) : null}

                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => {
                      if (method === 'quran') {
                        playPageTurn();
                        onDrawQuran();
                      } else {
                        playBeadClick();
                        onDrawTasbih();
                      }
                    }}
                    disabled={isTasbihAnimating}
                    className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap bg-[#164E3B] px-6 py-2.5 text-sm font-medium text-[#FAF7F2] transition-colors hover:bg-[#0F3A2B] disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164E3B]"
                  >
                    <RefreshCw
                      className={`h-4 w-4 ${isTasbihAnimating ? 'animate-spin' : ''}`}
                      aria-hidden="true"
                    />
                    {method === 'quran'
                      ? quranResult ? 'استخاره تازه با قرآن' : 'گشودن قرآن و استخاره'
                      : isTasbihAnimating
                        ? 'در حال شمارش دانه‌ها...'
                        : tasbihResult ? 'استخاره تازه با تسبیح' : 'شمارش خودکار تسبیح'}
                  </button>
                  {method === 'quran' ? (
                    <span className="text-xs tabular-nums text-[#57534E]">
                      {totalEntries.toLocaleString('fa-IR')} آیه مستند مصحف مدینه
                    </span>
                  ) : (
                    <span className="text-xs text-[#57534E]">روش شمارش سه‌تایی</span>
                  )}
                </div>
              </>
            )}
          </div>
        </div>

        <div className="lg:col-span-7">
          {method === 'quran' ? (
            !displayedQuran ? (
              <div className="flex min-h-[500px] flex-col items-center justify-center border border-[#DDD4C6] bg-[#FFFFFF] px-8 py-14 text-center">
                <div className="mb-6 flex items-center gap-3" aria-hidden="true">
                  <span className="h-px w-12 bg-[#164E3B]/50" />
                  <span className="h-2.5 w-2.5 rotate-45 border border-[#164E3B]" />
                  <span className="h-px w-12 bg-[#164E3B]/50" />
                </div>
                <h2 className="font-poetry text-2xl font-bold text-[#1C1917] lg:text-3xl">
                  آداب پیش از استخاره
                </h2>
                <ul className="mt-6 max-w-md space-y-3 text-right text-sm leading-7 text-[#57534E]">
                  <li>۱. ابتدا با تفکر و مشورت با اهل تجربه موضوع را بررسی کنید.</li>
                  <li>۲. نیت خود را شفاف، واحد و با حضور قلب در ذهن بگذرانید.</li>
                  <li>۳. سه بار صلوات بفرستید و دعای «أستخیر الله برحمته خیرة فی عافیة» را زمزمه کنید.</li>
                  <li>۴. نتیجه را با آرامش بپذیرید و از تکرار بی‌جهت استخاره بپرهیزید.</li>
                </ul>
                <button
                  type="button"
                  onClick={() => {
                    playPageTurn();
                    onDrawQuran();
                  }}
                  className="mt-8 min-h-[44px] border border-[#164E3B] px-7 py-2.5 text-sm font-medium text-[#164E3B] transition-colors hover:bg-[#164E3B] hover:text-[#FAF7F2]"
                >
                  {consultedConfirmed ? 'گشودن قرآن' : 'آماده‌ام، استخاره بگیر'}
                </button>
              </div>
            ) : (
              <article
                key={displayedQuran.id}
                className="animate-fade-up border border-[#DDD4C6] bg-[#FFFFFF] p-7 sm:p-10 lg:p-12"
              >
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DDD4C6] pb-5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E]">
                    <span className="font-medium text-[#164E3B]">
                      سوره {displayedQuran.surahName}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{displayedQuran.ayahLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">
                      صفحه {displayedQuran.pageNumber.toLocaleString('fa-IR')}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => void handleToggleRecitation(displayedQuran)}
                      className={`inline-flex min-h-[36px] items-center gap-1.5 whitespace-nowrap border px-3 text-xs font-medium transition-colors ${
                        audioState === 'playing' || audioState === 'loading'
                          ? 'border-[#164E3B] bg-[#164E3B] text-[#FAF7F2]'
                          : 'border-[#164E3B]/40 text-[#164E3B] hover:bg-[#E7F0EA]'
                      }`}
                    >
                      {audioState === 'playing' ? (
                        <>
                          <Square className="h-3 w-3 fill-current" aria-hidden="true" />
                          توقف قرائت
                        </>
                      ) : audioState === 'loading' ? (
                        'در حال بارگذاری...'
                      ) : (
                        <>
                          <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                          پخش ترتیل
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex min-h-[36px] items-center gap-1.5 whitespace-nowrap text-xs font-medium text-[#57534E] hover:text-[#1C1917]"
                    >
                      {copyStatus === 'copied' ? (
                        <>
                          <Check className="h-4 w-4 text-[#164E3B]" aria-hidden="true" />
                          کپی شد
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          کپی
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleDownloadCard('post')}
                      className="inline-flex min-h-[36px] items-center gap-1.5 whitespace-nowrap text-xs font-medium text-[#57534E] hover:text-[#1C1917]"
                    >
                      <Download className="h-4 w-4" aria-hidden="true" />
                      {exportStatus === 'post' ? 'ذخیره شد' : 'کارت پست'}
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleDownloadCard('story')}
                      className="inline-flex min-h-[36px] items-center gap-1.5 whitespace-nowrap text-xs font-medium text-[#164E3B] hover:underline"
                    >
                      <Download className="h-4 w-4" aria-hidden="true" />
                      {exportStatus === 'story' ? 'استوری آماده شد' : 'کارت استوری'}
                    </button>
                    {quranPanelMode === 'draw' ? (
                      <button
                        type="button"
                        onClick={onSave}
                        disabled={isSaved}
                        className={`inline-flex min-h-[36px] items-center gap-1.5 whitespace-nowrap text-xs font-medium ${
                          isSaved
                            ? 'cursor-default text-[#8A6522]'
                            : 'text-[#164E3B] hover:text-[#0F3A2B]'
                        }`}
                      >
                        <Bookmark
                          className="h-4 w-4"
                          fill={isSaved ? 'currentColor' : 'none'}
                          aria-hidden="true"
                        />
                        {isSaved ? 'ذخیره شد' : 'ذخیره'}
                      </button>
                    ) : null}
                  </div>
                </div>

                {audioState === 'error' ? (
                  <p className="mt-4 border border-[#8A6522]/35 bg-[#8A6522]/8 px-4 py-2.5 text-xs text-[#57534E]">
                    پخش آنلاین صوت قرآن در این شبکه یا دستگاه در دسترس نبود. می‌توانید متن عربی و ترجمه را به‌صورت کامل مطالعه کنید.
                  </p>
                ) : null}

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs text-[#57534E]">نتیجه استخاره</p>
                    <h2 className="mt-1 font-poetry text-3xl font-bold text-[#1C1917]">
                      {displayedQuran.rulingLabel}
                    </h2>
                  </div>
                  <span
                    className={`px-3.5 py-1.5 text-xs font-semibold ${RULING_STYLE[currentRulingGroup]}`}
                  >
                    {currentRulingGroup === 'good'
                      ? 'توصیه به انجام'
                      : currentRulingGroup === 'moderate'
                        ? 'نیازمند احتیاط و مشورت'
                        : 'توصیه به ترک و درنگ'}
                  </span>
                </div>

                {intention.trim() && quranPanelMode === 'draw' ? (
                  <p className="mt-4 text-xs text-[#57534E]">
                    نیت: <span className="text-[#1C1917]">{intention.trim()}</span>
                  </p>
                ) : null}

                <div className="mt-8 border-y border-[#DDD4C6] bg-[#FAF7F2]/80 px-6 py-8 text-center">
                  <p
                    lang="ar"
                    dir="rtl"
                    className="font-quran text-2xl leading-[2.4] text-[#1C1917] sm:text-3xl"
                  >
                    {displayedQuran.arabicText}
                  </p>
                  <p className="mt-5 text-[15px] leading-8 text-[#57534E]">
                    {displayedQuran.translation}
                  </p>
                </div>

                <div className="mt-8 space-y-6">
                  <div>
                    <h3 className="text-base font-semibold text-[#1C1917]">تعبیر کلی</h3>
                    <p className="mt-2 max-w-prose text-[15px] leading-8 text-[#57534E]">
                      {displayedQuran.generalMeaning}
                    </p>
                  </div>

                  <div className="grid gap-5 border-t border-[#DDD4C6] pt-5 sm:grid-cols-2">
                    <div>
                      <h4 className="text-sm font-semibold text-[#164E3B]">کار و معامله</h4>
                      <p className="mt-1.5 text-sm leading-7 text-[#57534E]">
                        {displayedQuran.workMeaning}
                      </p>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-[#164E3B]">ازدواج و پیوند</h4>
                      <p className="mt-1.5 text-sm leading-7 text-[#57534E]">
                        {displayedQuran.marriageMeaning}
                      </p>
                    </div>
                  </div>

                  <div className="bg-[#F2ECE2]/75 p-5">
                    <h4 className="text-sm font-semibold text-[#1C1917]">توصیه پایانی</h4>
                    <p className="mt-1.5 text-sm leading-7 text-[#57534E]">
                      {displayedQuran.cautionNote}
                    </p>
                  </div>

                  <p className="text-xs leading-6 text-[#57534E]/85">
                    {displayedQuran.sourceNote} پخش صوتی با صدای استاد مشاری العفاسی (از منبع عمومی EveryAyah). یادآوری: استخاره جایگزین تفکر، بررسی مستند و مشورت با متخصصان نیست.
                  </p>
                </div>
              </article>
            )
          ) : (
            <div className="space-y-6">
              {/* Manual Interactive Tasbih Bead Counter */}
              <div className="border border-[#DDD4C6] bg-[#FFFFFF] p-7 sm:p-9">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DDD4C6] pb-4">
                  <div>
                    <h2 className="font-poetry text-2xl font-bold text-[#1C1917]">
                      شمارنده دستی تسبیح
                    </h2>
                    <p className="mt-1 text-xs text-[#57534E]">
                      هر بار ضربه برای جدا کردن یک دانه با صدای آرام تسبیح چوبی (۳۳ دانه).
                    </p>
                  </div>
                  {manualCount > 0 ? (
                    <button
                      type="button"
                      onClick={() => setManualCount(0)}
                      className="text-xs font-medium text-[#57534E] hover:text-[#164E3B]"
                    >
                      بازنشانی
                    </button>
                  ) : null}
                </div>
                <div className="mt-6 flex flex-wrap items-center justify-between gap-6">
                  <button
                    type="button"
                    onClick={handleManualBeadTap}
                    className="flex h-28 w-28 shrink-0 flex-col items-center justify-center rounded-full border-2 border-[#8A6522] bg-[#164E3B] text-[#FAF7F2] transition-transform active:scale-95"
                  >
                    <span className="text-3xl font-bold tabular-nums">
                      {manualCount.toLocaleString('fa-IR')}
                    </span>
                    <span className="text-[10px] opacity-80">شمارش دانه</span>
                  </button>
                  <div className="flex-1 text-sm leading-7 text-[#57534E]">
                    {manualCount === 0 ? (
                      <p>نیت کنید و دکمه‌ تسبیح را به اندازه دلخواه بزنید تا باقی‌مانده سه‌تایی نمایش داده شود.</p>
                    ) : (
                      <div className="space-y-1">
                        <p className="font-semibold text-[#1C1917]">
                          باقی‌مانده تقسیم بر ۳:{' '}
                          <span className="text-[#164E3B]">
                            {manualRemainder.toLocaleString('fa-IR')} دانه
                          </span>
                        </p>
                        <p>
                          {manualRemainder === 1
                            ? 'نشانه خوب (انجام کار)'
                            : manualRemainder === 2
                              ? 'نشانه ترک / درنگ'
                              : 'نشانه میانه (مشورت)'}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Automatic Tasbih Result Card */}
              <div className="border border-[#DDD4C6] bg-[#FFFFFF] p-7 sm:p-10">
                {!tasbihResult || isTasbihAnimating ? (
                  <div className="flex min-h-[340px] flex-col items-center justify-center py-6 text-center">
                    <div className="relative flex h-44 w-44 items-center justify-center">
                      <svg
                        viewBox="0 0 180 180"
                        className={`h-full w-full text-[#164E3B] ${isTasbihAnimating ? 'animate-spin' : ''}`}
                        aria-hidden="true"
                      >
                        {Array.from({ length: 18 }).map((_, idx) => {
                          const angle = (idx * 20 * Math.PI) / 180;
                          const cx = 90 + 68 * Math.cos(angle);
                          const cy = 90 + 68 * Math.sin(angle);
                          return (
                            <circle
                              key={idx}
                              cx={cx}
                              cy={cy}
                              r={idx % 6 === 0 ? 7.5 : 5.5}
                              fill={idx % 6 === 0 ? '#8A6522' : 'currentColor'}
                            />
                          );
                        })}
                      </svg>
                    </div>
                    <h2 className="mt-6 font-poetry text-2xl font-bold text-[#1C1917]">
                      {isTasbihAnimating ? 'در حال شمارش دانه‌های تسبیح...' : 'یا شمارش خودکار تسبیح'}
                    </h2>
                    <p className="mt-2.5 max-w-md text-sm leading-8 text-[#57534E]">
                      باقی‌مانده ۱ نشان خوب، ۲ نشان ترک و ۳ نشان میانه و مشورت است.
                    </p>
                    {!isTasbihAnimating ? (
                      <button
                        type="button"
                        onClick={() => {
                          playBeadClick();
                          onDrawTasbih();
                        }}
                        className="mt-6 min-h-[44px] border border-[#164E3B] px-7 py-2.5 text-sm font-medium text-[#164E3B] hover:bg-[#164E3B] hover:text-[#FAF7F2]"
                      >
                        انتخاب خودکار مشتی دانه
                      </button>
                    ) : null}
                  </div>
                ) : (
                  <article key={tasbihResult.id} className="animate-fade-up">
                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DDD4C6] pb-5">
                      <div className="flex items-center gap-2 text-xs text-[#57534E]">
                        <span className="font-medium text-[#164E3B]">استخاره با تسبیح</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">
                          {tasbihResult.countPulled.toLocaleString('fa-IR')} دانه انتخابی
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={handleCopy}
                          className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-medium text-[#57534E] hover:text-[#1C1917]"
                        >
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          {copyStatus === 'copied' ? 'کپی شد' : 'کپی'}
                        </button>
                        <button
                          type="button"
                          onClick={() => void handleDownloadCard('story')}
                          className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-medium text-[#164E3B] hover:underline"
                        >
                          <Download className="h-4 w-4" aria-hidden="true" />
                          {exportStatus === 'story' ? 'استوری آماده شد' : 'کارت استوری'}
                        </button>
                        <button
                          type="button"
                          onClick={onSave}
                          disabled={isSaved}
                          className={`inline-flex min-h-[36px] items-center gap-1.5 text-xs font-medium ${
                            isSaved ? 'text-[#8A6522]' : 'text-[#164E3B] hover:text-[#0F3A2B]'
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

                    <div className="mt-8 flex flex-col items-center text-center">
                      <div className="flex items-center gap-4">
                        {Array.from({ length: tasbihResult.remainder }).map((_, idx) => (
                          <span
                            key={idx}
                            className="h-10 w-10 rounded-full border-2 border-[#8A6522] bg-[#164E3B]"
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                      <span className={`mt-6 px-4 py-1.5 text-xs font-semibold ${RULING_STYLE[tasbihResult.ruling]}`}>
                        حکم: {tasbihResult.rulingLabel}
                      </span>
                      <h2 className="mt-4 font-poetry text-3xl font-bold text-[#1C1917]">
                        {tasbihResult.title}
                      </h2>
                      <p className="mt-4 max-w-lg text-[15px] leading-8 text-[#57534E]">
                        {tasbihResult.meaning}
                      </p>
                      <div className="mt-7 w-full max-w-lg bg-[#F2ECE2]/75 p-5 text-right">
                        <h3 className="text-sm font-semibold text-[#164E3B]">توصیه</h3>
                        <p className="mt-1.5 text-sm leading-7 text-[#1C1917]">
                          {tasbihResult.guidance}
                        </p>
                      </div>
                    </div>
                  </article>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
