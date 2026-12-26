import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Bookmark,
  BookOpen,
  Check,
  Copy,
  Download,
  RotateCcw,
  Search,
  Sparkles,
} from 'lucide-react';
import {
  ALL_TAROT_CARDS,
  drawTarotSpread,
  TAROT_CARDS,
  TAROT_SPREADS,
  type TarotCard,
  type TarotDeckMode,
  type TarotSpreadId,
  type TarotSuit,
} from '../data/tarot';
import type { Lang, SavedReading } from '../types';
import { copyTextWithFallback } from '../utils/clipboard';
import { downloadShareCard, type ShareCardFormat } from '../utils/share';
import { playCardFlip, playCardShuffle } from '../utils/sound';
import { CelestialCanvas } from './CelestialCanvas';
import { TarotCardBack, TarotCardFace } from './TarotCardArt';

interface TarotViewProps {
  lang: Lang;
  savedContentKeys: Set<string>;
  onSaveReading: (reading: SavedReading) => void;
}

interface DrawnSlot {
  positionKey: string;
  labelFa: string;
  labelEn: string;
  card: TarotCard;
  reversed: boolean;
}

interface ActiveTarotResult {
  id: string;
  spreadId: TarotSpreadId;
  deckMode: TarotDeckMode;
  spreadNameFa: string;
  spreadNameEn: string;
  drawn: DrawnSlot[];
  synthesisFa: string;
  synthesisEn: string;
}

const SUIT_FILTERS: Array<{ id: 'all' | TarotSuit; labelFa: string; labelEn: string }> = [
  { id: 'all', labelFa: 'همه (۷۸)', labelEn: 'All (78)' },
  { id: 'major', labelFa: 'آرکانای کبیر (۲۲)', labelEn: 'Major (22)' },
  { id: 'wands', labelFa: 'چوبدستی (۱۴)', labelEn: 'Wands (14)' },
  { id: 'cups', labelFa: 'جام (۱۴)', labelEn: 'Cups (14)' },
  { id: 'swords', labelFa: 'شمشیر (۱۴)', labelEn: 'Swords (14)' },
  { id: 'pentacles', labelFa: 'سکه (۱۴)', labelEn: 'Pentacles (14)' },
];

function buildEnSynthesis(spreadId: TarotSpreadId, drawn: DrawnSlot[]): string {
  const first = drawn[0];
  const last = drawn[drawn.length - 1];
  if (drawn.length === 1) {
    return `Focus on ${first.card.nameEn} (${first.reversed ? 'Reversed' : 'Upright'}). Use its archetype as a calm reflection cue today.`;
  }
  const label =
    spreadId === 'love'
      ? 'For your connection'
      : spreadId === 'career'
        ? 'Along your career path'
        : spreadId === 'finance'
          ? 'In financial choices'
          : spreadId === 'crossroads'
            ? 'At this crossroads'
            : 'Across this timeline';
  return `${label}, the spread arcs from ${first.card.nameEn} toward ${last.card.nameEn}. Treat these archetypes as reflective mirrors rather than fixed outcomes.`;
}

export function TarotView({ lang, savedContentKeys, onSaveReading }: TarotViewProps) {
  const isFa = lang === 'fa';
  const [mode, setMode] = useState<'reading' | 'deck'>('reading');
  const [deckMode, setDeckMode] = useState<TarotDeckMode>('full');
  const [spreadId, setSpreadId] = useState<TarotSpreadId>('three');
  const [intention, setIntention] = useState('');
  const [result, setResult] = useState<ActiveTarotResult | null>(null);
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [activeSlotKey, setActiveSlotKey] = useState<string | null>(null);
  const [isShuffling, setIsShuffling] = useState(false);
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');
  const [exportStatus, setExportStatus] = useState<'idle' | 'post' | 'story' | 'error'>('idle');
  const [suitFilter, setSuitFilter] = useState<'all' | TarotSuit>('all');
  const [deckQuery, setDeckQuery] = useState('');
  const [selectedArcana, setSelectedArcana] = useState<TarotCard>(
    ALL_TAROT_CARDS.find((c) => c.id === 'star') ?? TAROT_CARDS[17],
  );
  const timerRef = useRef<number | null>(null);
  const shuffleTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      if (shuffleTimerRef.current !== null) window.clearTimeout(shuffleTimerRef.current);
    };
  }, []);

  const currentSpread = useMemo(
    () => TAROT_SPREADS.find((s) => s.id === spreadId) ?? TAROT_SPREADS[0],
    [spreadId],
  );

  const filteredDeck = useMemo(() => {
    const q = deckQuery.trim().toLowerCase();
    return ALL_TAROT_CARDS.filter((card) => {
      if (suitFilter !== 'all' && (card.suit ?? 'major') !== suitFilter) return false;
      if (!q) return true;
      return `${card.nameFa} ${card.nameEn} ${card.keywordsFa}`.toLowerCase().includes(q);
    });
  }, [suitFilter, deckQuery]);

  const handleDraw = () => {
    if (isShuffling) return;
    playCardShuffle();
    setIsShuffling(true);
    setRevealed({});
    setActiveSlotKey(null);
    if (shuffleTimerRef.current !== null) window.clearTimeout(shuffleTimerRef.current);
    shuffleTimerRef.current = window.setTimeout(() => {
      const raw = drawTarotSpread(spreadId, deckMode);
      const drawn: DrawnSlot[] = raw.items.map((item) => ({
        positionKey: item.pos.key,
        labelFa: item.pos.labelFa,
        labelEn: item.pos.labelEn,
        card: item.card,
        reversed: item.reversed,
      }));
      const id = `tarot-${spreadId}-${Date.now()}`;
      setResult({
        id,
        spreadId,
        deckMode,
        spreadNameFa: raw.spread.nameFa,
        spreadNameEn: raw.spread.nameEn,
        drawn,
        synthesisFa: raw.synthesis,
        synthesisEn: buildEnSynthesis(spreadId, drawn),
      });
      if (drawn.length === 1) {
        setRevealed({ [drawn[0].positionKey]: true });
        setActiveSlotKey(drawn[0].positionKey);
        playCardFlip();
      } else {
        setActiveSlotKey(null);
      }
      setIsShuffling(false);
    }, 520);
  };

  const revealAll = () => {
    if (!result) return;
    playCardFlip();
    const all: Record<string, boolean> = {};
    result.drawn.forEach((s) => {
      all[s.positionKey] = true;
    });
    setRevealed(all);
    setActiveSlotKey(result.drawn[0]?.positionKey ?? null);
  };

  const toggleCardReveal = (key: string) => {
    if (!revealed[key]) playCardFlip();
    setRevealed((prev) => ({ ...prev, [key]: true }));
    setActiveSlotKey(key);
  };

  const getContextNote = (slot: DrawnSlot) => {
    if (result?.spreadId === 'love') return slot.card.loveFa;
    if (result?.spreadId === 'career') return slot.card.careerFa;
    if (result?.spreadId === 'finance') return slot.card.financeFa;
    return slot.reversed ? slot.card.reversedFa : slot.card.uprightFa;
  };

  const contentKey = result ? `tarot:${result.id}` : '';
  const isSaved = contentKey ? savedContentKeys.has(contentKey) : false;
  const activeSynthesis = result ? (isFa ? result.synthesisFa : result.synthesisEn) : '';

  const handleSave = () => {
    if (!result || isSaved) return;
    onSaveReading({
      id: result.id,
      contentKey: `tarot:${result.id}`,
      type: 'tarot',
      title: isFa
        ? `${result.spreadNameFa}: ${result.drawn.map((d) => d.card.nameFa).join(' · ')}`
        : `${result.spreadNameEn}: ${result.drawn.map((d) => d.card.nameEn).join(' · ')}`,
      excerpt: activeSynthesis,
      interpretation: result.drawn
        .map(
          (d) =>
            `${isFa ? d.labelFa : d.labelEn} — ${isFa ? d.card.nameFa : d.card.nameEn} (${d.reversed ? (isFa ? 'وارونه' : 'Reversed') : isFa ? 'راست' : 'Upright'}): ${getContextNote(d)}`,
        )
        .join('\n'),
      guidance: activeSynthesis,
      intention: intention.trim(),
      omen: isFa ? 'نمادین و تأملی' : 'Reflective',
      reference:
        result.deckMode === 'major'
          ? isFa ? '۲۲ آرکانای کبیر' : '22 Major Arcana'
          : isFa ? 'دسته کامل ۷۸ کارتی' : 'Full 78-Card Deck',
      createdAt: new Date().toISOString(),
      favorite: false,
      payload: {
        spreadId: result.spreadId,
        deckMode: result.deckMode,
        cards: result.drawn.map((d) => ({
          position: d.positionKey,
          cardId: d.card.id,
          reversed: d.reversed,
        })),
      },
    });
  };

  const handleCopy = async () => {
    if (!result) return;
    const lines = result.drawn
      .map(
        (d) =>
          `${isFa ? d.labelFa : d.labelEn}: ${isFa ? d.card.nameFa : d.card.nameEn} (${d.reversed ? (isFa ? 'وارونه' : 'Reversed') : isFa ? 'راست' : 'Upright'})\n${getContextNote(d)}`,
      )
      .join('\n\n');
    const text = `${isFa ? 'فال تاروت FALGIR' : 'FALGIR Tarot'} — ${isFa ? result.spreadNameFa : result.spreadNameEn}\n\n${lines}\n\n${activeSynthesis}`;
    const ok = await copyTextWithFallback(text);
    setCopyStatus(ok ? 'copied' : 'error');
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopyStatus('idle'), 2400);
  };

  const handleDownload = async (format: ShareCardFormat) => {
    if (!result) return;
    const ok = await downloadShareCard({
      kindLabel: isFa ? 'تاروت فالگیر' : 'FALGIR Tarot',
      reference: isFa ? result.spreadNameFa : result.spreadNameEn,
      title: result.drawn.slice(0, 3).map((d) => (isFa ? d.card.nameFa : d.card.nameEn)).join(' · '),
      lines: result.drawn.map(
        (d) =>
          `${isFa ? d.labelFa : d.labelEn}: ${isFa ? d.card.nameFa : d.card.nameEn} (${d.reversed ? (isFa ? 'وارونه' : 'Reversed') : isFa ? 'راست' : 'Upright'})`,
      ),
      interpretation: activeSynthesis,
      theme: 'obsidian',
      format,
    });
    setExportStatus(ok ? format : 'error');
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setExportStatus('idle'), 2400);
  };

  const activeSlot = result?.drawn.find((d) => d.positionKey === activeSlotKey) ?? null;
  const allRevealed = result ? result.drawn.every((d) => revealed[d.positionKey]) : false;

  return (
    <section className="relative min-h-[82vh] overflow-hidden bg-[#080D1A] text-[#F5EFE4]">
      <CelestialCanvas density={55} />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_at_top,rgba(214,179,106,0.14),transparent_70%)]"
      />

      <div className="relative mx-auto max-w-[1240px] px-6 py-12 lg:py-16">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#D6B36A]/25 pb-7">
          <div>
            <p className="text-xs font-medium text-[#D6B36A]">
              {isFa
                ? 'دسته کامل ۷۸ کارتی · ۲۲ آرکانای کبیر و ۵۶ آرکانای صغیر'
                : 'Complete 78-Card Deck · Major & Minor Arcana'}
            </p>
            <h1 className="mt-2 font-poetry text-4xl font-bold text-[#F5EFE4] lg:text-5xl">
              {isFa ? 'تالار تاروت فالگیر' : 'FALGIR Tarot Sanctuary'}
            </h1>
          </div>

          <div className="flex gap-1.5 border border-[#D6B36A]/30 bg-[#0D1526] p-1">
            <button
              type="button"
              onClick={() => setMode('reading')}
              className={`inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap px-4 text-xs font-medium transition-colors ${
                mode === 'reading'
                  ? 'bg-[#D6B36A] text-[#080D1A]'
                  : 'text-[#9BA5B8] hover:text-[#F5EFE4]'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {isFa ? 'میز چیدمان' : 'Reading Table'}
            </button>
            <button
              type="button"
              onClick={() => setMode('deck')}
              className={`inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap px-4 text-xs font-medium transition-colors ${
                mode === 'deck'
                  ? 'bg-[#D6B36A] text-[#080D1A]'
                  : 'text-[#9BA5B8] hover:text-[#F5EFE4]'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              {isFa ? 'دانشنامه ۷۸ کارت' : 'All 78 Cards'}
            </button>
          </div>
        </div>

        {mode === 'deck' ? (
          <div className="mt-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-1.5">
                {SUIT_FILTERS.map((sf) => (
                  <button
                    key={sf.id}
                    type="button"
                    onClick={() => setSuitFilter(sf.id)}
                    className={`min-h-[38px] whitespace-nowrap border px-3.5 text-xs font-medium transition-colors ${
                      suitFilter === sf.id
                        ? 'border-[#D6B36A] bg-[#D6B36A] text-[#080D1A]'
                        : 'border-[#D6B36A]/20 bg-[#0D1526] text-[#9BA5B8] hover:text-[#F5EFE4]'
                    }`}
                  >
                    {isFa ? sf.labelFa : sf.labelEn}
                  </button>
                ))}
              </div>
              <div className="relative w-full max-w-xs">
                <Search
                  className={`pointer-events-none absolute top-1/2 h-4 w-4 -translate-y-1/2 text-[#D6B36A] ${
                    isFa ? 'right-3' : 'left-3'
                  }`}
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={deckQuery}
                  onChange={(e) => setDeckQuery(e.target.value)}
                  placeholder={isFa ? 'جست‌وجوی کارت...' : 'Filter cards...'}
                  className={`min-h-[40px] w-full border border-[#D6B36A]/30 bg-[#0D1526] py-1.5 text-xs text-[#F5EFE4] placeholder:text-[#9BA5B8]/65 focus:border-[#F0DCA7] focus:outline-none ${
                    isFa ? 'pl-3 pr-9' : 'pl-9 pr-3'
                  }`}
                />
              </div>
            </div>

            <div className="grid items-start gap-8 lg:grid-cols-12">
              <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 lg:col-span-8">
                {filteredDeck.map((card) => {
                  const active = selectedArcana.id === card.id;
                  return (
                    <button
                      key={card.id}
                      type="button"
                      onClick={() => {
                        setSelectedArcana(card);
                        playCardFlip();
                      }}
                      className={`aspect-[2/3] transition-transform duration-200 ${
                        active
                          ? '-translate-y-1.5 ring-2 ring-[#F0DCA7]'
                          : 'opacity-85 hover:-translate-y-1 hover:opacity-100'
                      }`}
                    >
                      <TarotCardFace card={card} lang={lang} compact />
                    </button>
                  );
                })}
              </div>

              <div className="obsidian-panel sticky top-24 p-6 lg:col-span-4">
                <div className="mx-auto aspect-[2/3] max-w-[215px]">
                  <TarotCardFace card={selectedArcana} lang={lang} />
                </div>
                <div className="mt-6 space-y-3 text-xs leading-7">
                  <p className="font-semibold text-[#F0DCA7]">{selectedArcana.keywordsFa}</p>
                  <div>
                    <span className="text-[#D6B36A]">{isFa ? 'راست: ' : 'Upright: '}</span>
                    <span className="text-[#F5EFE4]/90">{selectedArcana.uprightFa}</span>
                  </div>
                  <div>
                    <span className="text-[#D6B36A]">{isFa ? 'وارونه: ' : 'Reversed: '}</span>
                    <span className="text-[#9BA5B8]">{selectedArcana.reversedFa}</span>
                  </div>
                  <div className="border-t border-[#D6B36A]/20 pt-3">
                    <p>
                      <span className="text-[#F0DCA7]">{isFa ? 'عشق: ' : 'Love: '}</span>
                      {selectedArcana.loveFa}
                    </p>
                    <p className="mt-1.5">
                      <span className="text-[#F0DCA7]">{isFa ? 'کار: ' : 'Career: '}</span>
                      {selectedArcana.careerFa}
                    </p>
                    <p className="mt-1.5">
                      <span className="text-[#F0DCA7]">{isFa ? 'مالی: ' : 'Finance: '}</span>
                      {selectedArcana.financeFa}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-10 grid items-start gap-8 lg:grid-cols-12">
            {/* Control Sidebar */}
            <div className="obsidian-panel p-6 lg:col-span-4">
              <div className="mb-5">
                <p className="mb-2 text-xs font-medium text-[#D6B36A]">
                  {isFa ? 'نوع دسته کارت' : 'Deck Selection'}
                </p>
                <div className="grid grid-cols-2 gap-1.5 bg-[#080D1A] p-1">
                  <button
                    type="button"
                    onClick={() => setDeckMode('full')}
                    className={`min-h-[38px] whitespace-nowrap px-2 text-xs font-medium transition-colors ${
                      deckMode === 'full'
                        ? 'bg-[#D6B36A] text-[#080D1A]'
                        : 'text-[#9BA5B8] hover:text-[#F5EFE4]'
                    }`}
                  >
                    {isFa ? 'کامل ۷۸ کارتی' : 'Full 78 Deck'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeckMode('major')}
                    className={`min-h-[38px] whitespace-nowrap px-2 text-xs font-medium transition-colors ${
                      deckMode === 'major'
                        ? 'bg-[#D6B36A] text-[#080D1A]'
                        : 'text-[#9BA5B8] hover:text-[#F5EFE4]'
                    }`}
                  >
                    {isFa ? 'کبیر ۲۲ کارتی' : 'Major 22'}
                  </button>
                </div>
              </div>

              <label className="block text-xs font-semibold text-[#D6B36A]">
                {isFa ? 'انتخاب چیدمان' : 'Select Spread'}
              </label>
              <div className="mt-3 space-y-2">
                {TAROT_SPREADS.map((spread) => {
                  const active = spread.id === spreadId;
                  return (
                    <button
                      key={spread.id}
                      type="button"
                      onClick={() => setSpreadId(spread.id)}
                      className={`w-full border px-4 py-3 text-start transition-colors ${
                        active
                          ? 'border-[#D6B36A] bg-[#D6B36A]/15 text-[#F5EFE4]'
                          : 'border-[#D6B36A]/15 bg-[#080D1A]/60 text-[#9BA5B8] hover:border-[#D6B36A]/45 hover:text-[#F5EFE4]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold">
                          {isFa ? spread.nameFa : spread.nameEn}
                        </span>
                        <span className="text-[11px] tabular-nums text-[#F0DCA7]">
                          {spread.positions.length.toLocaleString(isFa ? 'fa-IR' : 'en-US')}{' '}
                          {isFa ? 'کارت' : 'card'}
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] leading-6 text-[#9BA5B8]">
                        {spread.descriptionFa}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 border-t border-[#D6B36A]/20 pt-5">
                <label htmlFor="tarot-intention" className="block text-xs font-medium text-[#F0DCA7]">
                  {isFa ? 'نیت یا پرسش شما (اختیاری)' : 'Your question (optional)'}
                </label>
                <textarea
                  id="tarot-intention"
                  rows={2}
                  value={intention}
                  onChange={(e) => setIntention(e.target.value)}
                  placeholder={isFa ? 'با تمرکز، نیت خود را بنویسید...' : 'Write your reflection theme...'}
                  className="mt-2 w-full resize-none border border-[#D6B36A]/25 bg-[#080D1A] px-3.5 py-2.5 text-sm text-[#F5EFE4] placeholder:text-[#9BA5B8]/60 focus:border-[#D6B36A] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleDraw}
                  disabled={isShuffling}
                  className="mt-4 inline-flex min-h-[48px] w-full items-center justify-center gap-2 bg-gradient-to-l from-[#D6B36A] to-[#F0DCA7] px-6 text-sm font-bold text-[#080D1A] transition-opacity hover:opacity-95 disabled:opacity-60"
                >
                  <Sparkles className={`h-4 w-4 ${isShuffling ? 'animate-spin' : ''}`} aria-hidden="true" />
                  {isShuffling
                    ? isFa ? 'در حال بر زدن...' : 'Shuffling...'
                    : result
                      ? isFa ? 'بر زدن و چیدمان تازه' : 'Shuffle Again'
                      : isFa ? 'بر زدن و کشیدن کارت' : 'Draw Cards'}
                </button>
              </div>
            </div>

            {/* Interactive 3D Velvet Table */}
            <div className="obsidian-panel min-h-[540px] p-6 sm:p-9 lg:col-span-8">
              {!result || isShuffling ? (
                <div className="flex min-h-[460px] flex-col items-center justify-center py-8 text-center">
                  <div className="flex flex-wrap items-center justify-center">
                    {currentSpread.positions.map((pos, idx) => {
                      const spreadOffset = idx - (currentSpread.positions.length - 1) / 2;
                      return (
                        <div
                          key={pos.key}
                          className={`aspect-[2/3] w-24 transition-transform duration-500 sm:w-32 ${
                            idx > 0 ? '-ms-5 sm:-ms-4' : ''
                          } ${isShuffling ? 'animate-pulse scale-95' : ''}`}
                          style={{
                            transform: `rotate(${spreadOffset * 4.5}deg) translateY(${Math.abs(spreadOffset) * 7}px)`,
                          }}
                        >
                          <TarotCardBack label={isFa ? pos.labelFa : pos.labelEn} />
                        </div>
                      );
                    })}
                  </div>
                  <h2 className="mt-10 font-poetry text-3xl font-bold text-[#F5EFE4]">
                    {isShuffling
                      ? isFa ? 'کارت‌ها در حال بر خوردن هستند...' : 'Shuffling the deck...'
                      : isFa ? 'میز چیدمان آماده است' : 'The table is ready'}
                  </h2>
                  <p className="mt-3 max-w-md text-xs leading-7 text-[#9BA5B8]">
                    {isFa
                      ? `از ${deckMode === 'full' ? '۷۸ کارت کامل' : '۲۲ آرکانای کبیر'} بکشید و سپس هر کارت را با یک کلیک به‌صورت سه‌بعدی برگردانید.`
                      : `Draw from the ${deckMode === 'full' ? 'full 78-card' : '22 Major Arcana'} deck, then tap each card to flip it.`}
                  </p>
                </div>
              ) : (
                <div key={result.id} className="animate-fade-up">
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D6B36A]/20 pb-4">
                    <div>
                      <p className="text-xs font-semibold text-[#F0DCA7]">
                        {isFa ? result.spreadNameFa : result.spreadNameEn}
                        <span className="mx-2 text-[#9BA5B8]">·</span>
                        <span className="font-normal text-[#9BA5B8]">
                          {result.deckMode === 'full'
                            ? isFa ? 'دسته ۷۸ کارتی' : '78-card deck'
                            : isFa ? '۲۲ کبیر' : 'Major Arcana'}
                        </span>
                      </p>
                      {intention.trim() ? (
                        <p className="mt-1 text-xs text-[#9BA5B8]">{intention.trim()}</p>
                      ) : null}
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                      {!allRevealed ? (
                        <button
                          type="button"
                          onClick={revealAll}
                          className="border border-[#D6B36A]/60 bg-[#D6B36A]/15 px-3.5 py-1.5 text-xs font-medium text-[#F0DCA7] hover:bg-[#D6B36A]/25"
                        >
                          {isFa ? 'برگرداندن همه' : 'Flip All'}
                        </button>
                      ) : null}
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex items-center gap-1.5 text-xs text-[#9BA5B8] hover:text-[#F0DCA7]"
                      >
                        {copyStatus === 'copied' ? (
                          <Check className="h-4 w-4 text-[#6EE7B7]" aria-hidden="true" />
                        ) : (
                          <Copy className="h-4 w-4" aria-hidden="true" />
                        )}
                        {copyStatus === 'copied' ? (isFa ? 'کپی شد' : 'Copied') : isFa ? 'کپی' : 'Copy'}
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleDownload('post')}
                        className="inline-flex items-center gap-1.5 text-xs text-[#9BA5B8] hover:text-[#F0DCA7]"
                      >
                        <Download className="h-4 w-4" aria-hidden="true" />
                        {exportStatus === 'post' ? (isFa ? 'ذخیره شد' : 'Saved') : isFa ? 'کارت پست' : 'Post Card'}
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleDownload('story')}
                        className="inline-flex items-center gap-1.5 text-xs text-[#F0DCA7] hover:underline"
                      >
                        <Download className="h-4 w-4" aria-hidden="true" />
                        {exportStatus === 'story' ? (isFa ? 'استوری آماده شد' : 'Saved') : isFa ? 'کارت استوری' : 'Story Card'}
                      </button>
                      <button
                        type="button"
                        onClick={handleSave}
                        disabled={isSaved}
                        className={`inline-flex items-center gap-1.5 text-xs font-medium ${
                          isSaved ? 'text-[#6EE7B7]' : 'text-[#F0DCA7] hover:underline'
                        }`}
                      >
                        <Bookmark
                          className="h-4 w-4"
                          fill={isSaved ? 'currentColor' : 'none'}
                          aria-hidden="true"
                        />
                        {isSaved ? (isFa ? 'ذخیره شد' : 'Saved') : isFa ? 'ذخیره' : 'Save'}
                      </button>
                    </div>
                  </div>

                  {/* 3D Flipping Cards Grid */}
                  <div
                    className={`mt-8 grid gap-6 ${
                      result.drawn.length === 1
                        ? 'mx-auto max-w-[260px] grid-cols-1'
                        : result.drawn.length === 5
                          ? 'grid-cols-2 sm:grid-cols-3'
                          : 'grid-cols-1 sm:grid-cols-3'
                    }`}
                  >
                    {result.drawn.map((slot) => {
                      const isOpen = Boolean(revealed[slot.positionKey]);
                      const isFocused = activeSlotKey === slot.positionKey;
                      return (
                        <div key={slot.positionKey} className="flex flex-col items-center">
                          <p className="mb-2.5 text-xs font-medium text-[#D6B36A]">
                            {isFa ? slot.labelFa : slot.labelEn}
                          </p>
                          <button
                            type="button"
                            onClick={() => toggleCardReveal(slot.positionKey)}
                            className={`perspective-1200 group aspect-[2/3] w-full max-w-[205px] focus:outline-none ${
                              isFocused ? 'ring-2 ring-[#F0DCA7] ring-offset-2 ring-offset-[#0D1526]' : ''
                            }`}
                          >
                            <div
                              className={`preserve-3d relative h-full w-full transition-transform duration-700 ${
                                isOpen ? 'rotate-y-180' : 'group-hover:-translate-y-1'
                              }`}
                            >
                              <div className="backface-hidden absolute inset-0">
                                <TarotCardBack label={isFa ? 'لمس برای دیدن' : 'Tap to flip'} />
                              </div>
                              <div className="backface-hidden rotate-y-180 absolute inset-0">
                                <TarotCardFace card={slot.card} reversed={slot.reversed} lang={lang} />
                              </div>
                            </div>
                          </button>
                        </div>
                      );
                    })}
                  </div>

                  {activeSlot && revealed[activeSlot.positionKey] ? (
                    <div className="animate-fade-up mt-8 border border-[#D6B36A]/30 bg-[#080D1A]/80 p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-poetry text-2xl font-bold text-[#F0DCA7]">
                          {isFa ? activeSlot.labelFa : activeSlot.labelEn} —{' '}
                          {isFa ? activeSlot.card.nameFa : activeSlot.card.nameEn}
                        </h3>
                        <span className="text-xs text-[#D6B36A]">
                          {activeSlot.reversed
                            ? isFa ? 'حالت وارونه' : 'Reversed'
                            : isFa ? 'حالت راست' : 'Upright'}
                        </span>
                      </div>
                      <p className="mt-2 text-xs font-medium text-[#9BA5B8]">
                        {activeSlot.card.keywordsFa}
                      </p>
                      <p className="mt-3 text-sm leading-8 text-[#F5EFE4]/90">
                        {getContextNote(activeSlot)}
                      </p>
                    </div>
                  ) : null}

                  {allRevealed ? (
                    <div className="mt-6 border border-[#D6B36A]/45 bg-gradient-to-l from-[#1B2942] to-[#0D1526] p-6">
                      <div className="flex items-center justify-between gap-4">
                        <h2 className="text-sm font-semibold text-[#F0DCA7]">
                          {isFa ? 'پیوند و جمع‌بندی چیدمان' : 'Spread Synthesis'}
                        </h2>
                        <button
                          type="button"
                          onClick={handleDraw}
                          className="inline-flex items-center gap-1.5 text-xs text-[#F0DCA7] hover:underline"
                        >
                          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                          {isFa ? 'چیدمان تازه' : 'New Draw'}
                        </button>
                      </div>
                      <p className="mt-2.5 text-sm leading-8 text-[#F5EFE4]/90">
                        {activeSynthesis}
                      </p>
                    </div>
                  ) : null}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
