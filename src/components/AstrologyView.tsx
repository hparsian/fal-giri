import { useMemo, useState } from 'react';
import { Smartphone } from 'lucide-react';
import {
  ANGEL_NUMBERS,
  BIRTHSTONES_BY_MONTH,
  calculateAbjad,
  COLOR_SYMBOLISM,
  getChineseZodiac,
  getSymbolicCompatibility,
  NUMEROLOGY_MEANINGS,
  PALMISTRY_LINES,
  SELF_QUIZZES,
  WESTERN_ZODIAC,
} from '../data/astrology';
import type { Lang } from '../types';
import { CelestialCanvas } from './CelestialCanvas';
import { PalmistryDiagram, ZodiacWheel } from './PalmistryWheel';
import { downloadShareCard } from '../utils/share';
import astrolabeImg from '../assets/images/falgir_astrolabe_wheel_1798289418224.jpg';

interface AstrologyViewProps {
  lang: Lang;
}

type ToolTab = 'zodiac' | 'compatibility' | 'numerology' | 'symbols' | 'palmistry' | 'quiz';

const ABJAD_LETTER_MAP: Record<string, number> = {
  ا: 1, آ: 1, أ: 1, إ: 1, ب: 2, پ: 2, ج: 3, چ: 3, د: 4, ه: 5, ة: 5, و: 6, ؤ: 6,
  ز: 7, ژ: 7, ح: 8, ط: 9, ی: 10, ي: 10, ئ: 10, ک: 20, ك: 20, گ: 20, ل: 30, م: 40,
  ن: 50, س: 60, ع: 70, ف: 80, ص: 90, ق: 100, ر: 200, ش: 300, ت: 400, ث: 500,
  خ: 600, ذ: 700, ض: 800, ظ: 900, غ: 1000,
};

const ELEMENTS_ABJAD = ['آتش', 'خاک', 'هوا', 'آب'];

export function AstrologyView({ lang }: AstrologyViewProps) {
  const isFa = lang === 'fa';
  const [tab, setTab] = useState<ToolTab>('zodiac');
  const [signId, setSignId] = useState(WESTERN_ZODIAC[0].id);
  const [horizon, setHorizon] = useState<'daily' | 'weekly' | 'monthly'>('daily');
  const [birthYear, setBirthYear] = useState('1995');

  const [compatA, setCompatA] = useState('aries');
  const [compatB, setCompatB] = useState('leo');
  const [compatNameA, setCompatNameA] = useState('');
  const [compatNameB, setCompatNameB] = useState('');
  const [compatExport, setCompatExport] = useState<'idle' | 'done' | 'error'>('idle');

  const [abjadInput, setAbjadInput] = useState('حافظ');
  const [birthDigits, setBirthDigits] = useState('1995-05-14');
  const [activePalmId, setActivePalmId] = useState('heart');

  const [activeQuizIdx, setActiveQuizIdx] = useState(0);
  const quiz = SELF_QUIZZES[activeQuizIdx] ?? SELF_QUIZZES[0];
  const [answers, setAnswers] = useState<Record<number, 'A' | 'B' | 'C'>>({});

  const activeSign = useMemo(
    () => WESTERN_ZODIAC.find((s) => s.id === signId) ?? WESTERN_ZODIAC[0],
    [signId],
  );

  const chineseSign = useMemo(() => {
    const parsed = Number.parseInt(birthYear, 10);
    if (!Number.isFinite(parsed) || parsed < 1900 || parsed > 2100) return '';
    return getChineseZodiac(parsed);
  }, [birthYear]);

  const compatResult = useMemo(
    () => getSymbolicCompatibility(compatA, compatB),
    [compatA, compatB],
  );

  const compatNamesAnalysis = useMemo(() => {
    const a = compatNameA.trim();
    const b = compatNameB.trim();
    if (!a || !b) return null;
    const abjadA = calculateAbjad(a);
    const abjadB = calculateAbjad(b);
    if (abjadA.kabir === 0 || abjadB.kabir === 0) return null;
    const elA = ELEMENTS_ABJAD[(abjadA.kabir - 1) % 4];
    const elB = ELEMENTS_ABJAD[(abjadB.kabir - 1) % 4];
    const combined = abjadA.kabir + abjadB.kabir;
    const mod5 = combined % 5;
    let harmonyTitle = 'پیوند معتدل و قابل رشد';
    let harmonyNote = 'گفت‌وگوی روشن و احترام به ریتم متفاوت یکدیگر این پیوند را استوار می‌کند.';
    if (elA === elB) {
      harmonyTitle = 'هم‌عنصری و درک شهودی بالا';
      harmonyNote = `هر دو نام به عنصر «${elA}» می‌رسند؛ شباهت خلق‌وخو و درک متقابل در نگاه نخست قوی است.`;
    } else if (
      (elA === 'آتش' && elB === 'هوا') ||
      (elA === 'هوا' && elB === 'آتش') ||
      (elA === 'آب' && elB === 'خاک') ||
      (elA === 'خاک' && elB === 'آب')
    ) {
      harmonyTitle = 'ترکیب مکمل و پرانرژی';
      harmonyNote = `عناصر «${elA}» و «${elB}» یکدیگر را تقویت می‌کنند؛ یکی انگیزه می‌آورد و دیگری ثبات و عمق.`;
    } else if (mod5 === 1 || mod5 === 3) {
      harmonyTitle = 'هم‌نوایی نام‌ها و پویایی خوب';
      harmonyNote = `جمع ابجد دو نام (${combined.toLocaleString('fa-IR')}) در خوانش سنتی نشانه کنجکاوی و یادگیری متقابل است.`;
    }
    return { a, b, abjadA, abjadB, elA, elB, combined, harmonyTitle, harmonyNote };
  }, [compatNameA, compatNameB]);

  const handleExportCompatibility = async () => {
    const signAObj = WESTERN_ZODIAC.find((s) => s.id === compatA);
    const signBObj = WESTERN_ZODIAC.find((s) => s.id === compatB);
    const lines = [
      `نشان‌ها: ${signAObj?.nameFa ?? ''} و ${signBObj?.nameFa ?? ''}`,
    ];
    if (compatNamesAnalysis) {
      lines.push(
        `ابجد «${compatNamesAnalysis.a}»: ${compatNamesAnalysis.abjadA.kabir.toLocaleString('fa-IR')} (${compatNamesAnalysis.elA})`,
        `ابجد «${compatNamesAnalysis.b}»: ${compatNamesAnalysis.abjadB.kabir.toLocaleString('fa-IR')} (${compatNamesAnalysis.elB})`,
        `هم‌نوایی اسمی: ${compatNamesAnalysis.harmonyTitle}`,
      );
    }
    const ok = await downloadShareCard({
      kindLabel: 'سازگاری نمادین دو نفر',
      reference: compatNamesAnalysis ? `${compatNamesAnalysis.a} × ${compatNamesAnalysis.b}` : 'عناصر فلکی',
      title: compatResult?.title ?? 'هم‌نوایی عناصر',
      lines,
      interpretation: `${compatResult?.summary ?? ''} ${compatNamesAnalysis ? compatNamesAnalysis.harmonyNote : ''}`.trim(),
      theme: 'obsidian',
      format: 'story',
    });
    setCompatExport(ok ? 'done' : 'error');
    window.setTimeout(() => setCompatExport('idle'), 2400);
  };

  const abjad = useMemo(() => calculateAbjad(abjadInput), [abjadInput]);

  const abjadBreakdown = useMemo(
    () =>
      [...abjadInput.trim()]
        .filter((ch) => ABJAD_LETTER_MAP[ch] !== undefined)
        .map((ch) => ({ ch, value: ABJAD_LETTER_MAP[ch] })),
    [abjadInput],
  );

  const abjadElement = abjad.kabir > 0 ? ELEMENTS_ABJAD[(abjad.kabir - 1) % 4] : '';

  const lifePathNumber = useMemo(() => {
    const digits = birthDigits.replace(/\D/g, '');
    if (!digits) return 0;
    let sum = [...digits].reduce((acc, d) => acc + Number(d), 0);
    while (sum > 9) {
      sum = [...String(sum)].reduce((acc, d) => acc + Number(d), 0);
    }
    return sum;
  }, [birthDigits]);

  const activePalmLine =
    PALMISTRY_LINES.find((l) => l.id === activePalmId) ?? PALMISTRY_LINES[0];

  const quizResult = useMemo(() => {
    const count = Object.keys(answers).length;
    if (count < quiz.questions.length) return null;
    const tallies: Record<'A' | 'B' | 'C', number> = { A: 0, B: 0, C: 0 };
    Object.values(answers).forEach((val) => {
      tallies[val] += 1;
    });
    const keys: Array<'A' | 'B' | 'C'> = ['A', 'B', 'C'];
    const winner = keys.sort((a, b) => tallies[b] - tallies[a])[0];
    return quiz.results[winner];
  }, [answers, quiz]);

  const tabs: Array<{ id: ToolTab; labelFa: string; labelEn: string }> = [
    { id: 'zodiac', labelFa: 'گردونه طالع و چینی', labelEn: 'Zodiac Wheel' },
    { id: 'compatibility', labelFa: 'سازگاری عناصر', labelEn: 'Compatibility' },
    { id: 'numerology', labelFa: 'ابجد و عددشناسی', labelEn: 'Abjad & Numbers' },
    { id: 'palmistry', labelFa: 'کف‌بینی تعاملی', labelEn: 'Interactive Palm' },
    { id: 'symbols', labelFa: 'رنگ‌ها و سنگ‌های ماه', labelEn: 'Colors & Stones' },
    { id: 'quiz', labelFa: 'آزمون خودشناسی', labelEn: 'Self Quiz' },
  ];

  return (
    <section className="relative min-h-[82vh] overflow-hidden bg-[#080D1A] text-[#F5EFE4]">
      <CelestialCanvas density={50} />
      <div className="relative mx-auto max-w-[1240px] px-6 py-12 lg:py-16">
        <div className="grid items-end gap-8 border-b border-[#D6B36A]/25 pb-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.18em] text-[#D6B36A]">
              {isFa ? 'اسطرلاب، ابجد، کف‌بینی و نمادشناسی' : 'ASTROLABE, ABJAD & PALMISTRY'}
            </p>
            <h1 className="mt-2.5 font-poetry text-4xl font-bold text-[#F5EFE4] lg:text-5xl">
              {isFa ? 'تالار ستارگان و عددشناسی' : 'Celestial Astrology Studio'}
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-8 text-[#9BA5B8]">
              {isFa
                ? 'روی گردونه فلکی کلیک کنید، خطوط کف دست را لمس نمایید یا تجزیه حروف به ابجد را لحظه‌ای ببینید. تمامی ابزارها فرهنگی و تأملی هستند.'
                : 'Spin through the interactive zodiac wheel, inspect palm lines, and break down Abjad letter values live.'}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {tabs.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`min-h-[40px] border px-4 py-2 text-xs font-medium transition-colors ${
                    tab === item.id
                      ? 'border-[#D6B36A] bg-[#D6B36A] text-[#080D1A]'
                      : 'border-[#D6B36A]/25 bg-[#0D1526] text-[#9BA5B8] hover:border-[#D6B36A]/60 hover:text-[#F5EFE4]'
                  }`}
                >
                  {isFa ? item.labelFa : item.labelEn}
                </button>
              ))}
            </div>
          </div>

          <figure className="overflow-hidden border border-[#D6B36A]/35 bg-[#0D1526] lg:col-span-5">
            <div className="aspect-[16/10]">
              <img
                src={astrolabeImg}
                alt={isFa ? 'اسطرلاب برنجی ایرانی روی سنگ تیره با نقشه ستارگان طلایی' : 'Antique Persian brass astrolabe over golden star map'}
                className="h-full w-full object-cover"
              />
            </div>
          </figure>
        </div>

        <div className="mt-10">
          {tab === 'zodiac' ? (
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <ZodiacWheel
                  selectedId={signId}
                  onSelect={(sign) => setSignId(sign.id)}
                  lang={lang}
                />
                <p className="mt-3 text-center text-xs text-[#9BA5B8]">
                  {isFa ? 'برای انتخاب، روی نماد هر برج در گردونه کلیک کنید.' : 'Click any zodiac wedge on the astrolabe wheel.'}
                </p>
              </div>

              <div className="space-y-6 lg:col-span-7">
                <div className="obsidian-panel p-7 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#D6B36A]/20 pb-5">
                    <div>
                      <p className="text-xs text-[#D6B36A]">
                        {activeSign.datesFa} · {activeSign.elementFa}
                      </p>
                      <h2 className="mt-1 font-poetry text-3xl font-bold text-[#F5EFE4]">
                        {activeSign.symbol} {isFa ? activeSign.nameFa : activeSign.nameEn}
                      </h2>
                      <p className="mt-1 text-xs text-[#9BA5B8]">{activeSign.traitsFa}</p>
                    </div>
                    <div className="flex gap-1 border border-[#D6B36A]/25 bg-[#080D1A] p-1 text-xs">
                      {(['daily', 'weekly', 'monthly'] as const).map((h) => (
                        <button
                          key={h}
                          type="button"
                          onClick={() => setHorizon(h)}
                          className={`px-3 py-1.5 font-medium ${
                            horizon === h ? 'bg-[#D6B36A] text-[#080D1A]' : 'text-[#9BA5B8]'
                          }`}
                        >
                          {h === 'daily'
                            ? isFa
                              ? 'امروز'
                              : 'Daily'
                            : h === 'weekly'
                              ? isFa
                                ? 'هفتگی'
                                : 'Weekly'
                              : isFa
                                ? 'ماهانه'
                                : 'Monthly'}
                        </button>
                      ))}
                    </div>
                  </div>
                  <p className="mt-5 text-[15px] leading-8 text-[#F5EFE4]/90">
                    {horizon === 'daily'
                      ? activeSign.dailyFocusFa
                      : horizon === 'weekly'
                        ? activeSign.weeklyFocusFa
                        : activeSign.monthlyFocusFa}
                  </p>
                  <div className="mt-6 grid grid-cols-2 gap-4 bg-[#080D1A]/80 p-4 text-xs">
                    <div>
                      <span className="text-[#9BA5B8]">{isFa ? 'رنگ نمادین:' : 'Symbolic Color:'}</span>
                      <p className="mt-1 font-semibold text-[#F0DCA7]">{activeSign.luckyColorFa}</p>
                    </div>
                    <div>
                      <span className="text-[#9BA5B8]">{isFa ? 'سنگ ماه تولد:' : 'Birthstone:'}</span>
                      <p className="mt-1 font-semibold text-[#F0DCA7]">{activeSign.birthstoneFa}</p>
                    </div>
                  </div>
                </div>

                <div className="obsidian-panel flex flex-wrap items-center justify-between gap-4 p-6">
                  <div>
                    <h3 className="text-sm font-bold text-[#F0DCA7]">
                      {isFa ? 'محاسبه‌گر طالع سال چینی' : 'Chinese Zodiac Year'}
                    </h3>
                    <p className="mt-1 text-xs text-[#9BA5B8]">
                      {isFa ? 'سال تولد میلادی (مثلاً 1995):' : 'Gregorian birth year:'}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <input
                      type="number"
                      min={1900}
                      max={2100}
                      value={birthYear}
                      onChange={(e) => setBirthYear(e.target.value)}
                      className="min-h-[42px] w-28 border border-[#D6B36A]/45 bg-[#080D1A] px-3 text-center text-sm text-[#F5EFE4]"
                    />
                    {chineseSign ? (
                      <span className="font-poetry text-xl font-bold text-[#F0DCA7]">
                        {chineseSign}
                      </span>
                    ) : null}
                  </div>
                </div>
              </div>
            </div>
          ) : null}

          {tab === 'compatibility' ? (
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <ZodiacWheel
                  selectedId={compatA}
                  secondaryId={compatB}
                  onSelect={(s) => setCompatA(s.id)}
                  lang={lang}
                />
              </div>
              <div className="obsidian-panel p-7 sm:p-9 lg:col-span-7">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h2 className="font-poetry text-3xl font-bold text-[#F5EFE4]">
                      {isFa ? 'سازگاری نمادین دو نفر (برج + نام)' : 'Two-Person Symbolic Harmony'}
                    </h2>
                    <p className="mt-1.5 text-xs leading-6 text-[#9BA5B8]">
                      {isFa
                        ? 'ترکیب نمادین دو ماه تولد همراه با محاسبه ابجد کبیر و عنصر دو نام (فرهنگی و تأملی).'
                        : 'Combine two zodiac signs with optional Abjad name element pairing.'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => void handleExportCompatibility()}
                    className="inline-flex min-h-[38px] items-center gap-1.5 border border-[#D6B36A]/55 bg-[#080D1A] px-3.5 text-xs font-medium text-[#F0DCA7] hover:bg-[#D6B36A]/15"
                  >
                    <Smartphone className="h-3.5 w-3.5" />
                    {compatExport === 'done'
                      ? isFa
                        ? 'استوری ذخیره شد'
                        : 'Story saved'
                      : isFa
                        ? 'دانلود کارت استوری'
                        : 'Story Card'}
                  </button>
                </div>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <label className="block text-xs text-[#D6B36A]">
                    {isFa ? 'نام نفر اول (اختیاری)' : 'First Name (optional)'}
                    <input
                      type="text"
                      value={compatNameA}
                      onChange={(e) => setCompatNameA(e.target.value)}
                      placeholder={isFa ? 'مثلاً سارا' : 'e.g. Sara'}
                      className="mt-2 min-h-[44px] w-full border border-[#D6B36A]/35 bg-[#080D1A] px-3.5 text-sm text-[#F5EFE4] placeholder:text-[#9BA5B8]/60 focus:border-[#F0DCA7] focus:outline-none"
                    />
                  </label>
                  <label className="block text-xs text-[#D6B36A]">
                    {isFa ? 'نام نفر دوم (اختیاری)' : 'Second Name (optional)'}
                    <input
                      type="text"
                      value={compatNameB}
                      onChange={(e) => setCompatNameB(e.target.value)}
                      placeholder={isFa ? 'مثلاً علی' : 'e.g. Ali'}
                      className="mt-2 min-h-[44px] w-full border border-[#D6B36A]/35 bg-[#080D1A] px-3.5 text-sm text-[#F5EFE4] placeholder:text-[#9BA5B8]/60 focus:border-[#F0DCA7] focus:outline-none"
                    />
                  </label>
                  <label className="block text-xs text-[#D6B36A]">
                    {isFa ? 'ماه تولد اول' : 'First Sign'}
                    <select
                      value={compatA}
                      onChange={(e) => setCompatA(e.target.value)}
                      className="mt-2 min-h-[46px] w-full border border-[#D6B36A]/35 bg-[#080D1A] px-3 text-sm text-[#F5EFE4]"
                    >
                      {WESTERN_ZODIAC.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.symbol} {isFa ? s.nameFa : s.nameEn}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="block text-xs text-[#D6B36A]">
                    {isFa ? 'ماه تولد دوم' : 'Second Sign'}
                    <select
                      value={compatB}
                      onChange={(e) => setCompatB(e.target.value)}
                      className="mt-2 min-h-[46px] w-full border border-[#D6B36A]/35 bg-[#080D1A] px-3 text-sm text-[#F5EFE4]"
                    >
                      {WESTERN_ZODIAC.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.symbol} {isFa ? s.nameFa : s.nameEn}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                {compatResult ? (
                  <div className="mt-7 border border-[#D6B36A]/35 bg-[#080D1A]/85 p-6">
                    <p className="text-[11px] font-medium text-[#D6B36A]">
                      {isFa ? 'هم‌نوایی عناصر ماه تولد' : 'Zodiac Element Pairing'}
                    </p>
                    <h3 className="mt-1 font-poetry text-2xl font-bold text-[#F0DCA7]">
                      {compatResult.title}
                    </h3>
                    <p className="mt-3 text-sm leading-8 text-[#F5EFE4]/90">
                      {compatResult.summary}
                    </p>
                    <p className="mt-3 text-xs text-[#D6B36A]">{compatResult.tip}</p>
                  </div>
                ) : null}

                {compatNamesAnalysis ? (
                  <div className="mt-4 border border-[#D6B36A]/45 bg-[#121D36]/80 p-6">
                    <div className="grid grid-cols-3 gap-3 border-b border-[#D6B36A]/20 pb-4 text-center">
                      <div>
                        <p className="text-[11px] text-[#9BA5B8]">{compatNamesAnalysis.a}</p>
                        <p className="mt-1 font-poetry text-xl font-bold text-[#F0DCA7]">
                          {compatNamesAnalysis.abjadA.kabir.toLocaleString('fa-IR')}
                        </p>
                        <p className="text-[11px] text-[#D6B36A]">{compatNamesAnalysis.elA}</p>
                      </div>
                      <div className="flex flex-col items-center justify-center border-x border-[#D6B36A]/15">
                        <p className="text-[10px] text-[#9BA5B8]">{isFa ? 'جمع ابجد' : 'Combined'}</p>
                        <p className="mt-0.5 text-lg font-bold text-[#F5EFE4]">
                          {compatNamesAnalysis.combined.toLocaleString('fa-IR')}
                        </p>
                      </div>
                      <div>
                        <p className="text-[11px] text-[#9BA5B8]">{compatNamesAnalysis.b}</p>
                        <p className="mt-1 font-poetry text-xl font-bold text-[#F0DCA7]">
                          {compatNamesAnalysis.abjadB.kabir.toLocaleString('fa-IR')}
                        </p>
                        <p className="text-[11px] text-[#D6B36A]">{compatNamesAnalysis.elB}</p>
                      </div>
                    </div>
                    <h4 className="mt-4 font-poetry text-xl font-bold text-[#F5EFE4]">
                      {compatNamesAnalysis.harmonyTitle}
                    </h4>
                    <p className="mt-2 text-sm leading-7 text-[#F5EFE4]/85">
                      {compatNamesAnalysis.harmonyNote}
                    </p>
                    <p className="mt-3 text-[11px] text-[#9BA5B8]">
                      {isFa
                        ? 'توضیح: هم‌نوایی ابجدی تنها برگرفته از سنت‌های ادبی و فرهنگی است و جایگزین شناخت واقعی، گفت‌وگو و تفاهم انسانی نیست.'
                        : 'Note: Abjad name pairing is a cultural tradition for reflection and entertainment, not a factual prediction.'}
                    </p>
                  </div>
                ) : null}
              </div>
            </div>
          ) : null}

          {tab === 'numerology' ? (
            <div className="grid gap-8 lg:grid-cols-2">
              <div className="obsidian-panel p-7">
                <h2 className="font-poetry text-2xl font-bold text-[#F5EFE4]">
                  {isFa ? 'ابجد کبیر و تجزیه حروف' : 'Abjad Letter Breakdown'}
                </h2>
                <input
                  type="text"
                  value={abjadInput}
                  onChange={(e) => setAbjadInput(e.target.value)}
                  placeholder={isFa ? 'مثلاً حافظ یا مریم' : 'Enter Persian/Arabic name...'}
                  className="mt-4 min-h-[46px] w-full border border-[#D6B36A]/35 bg-[#080D1A] px-4 text-sm text-[#F5EFE4] focus:border-[#F0DCA7] focus:outline-none"
                />

                {abjadBreakdown.length > 0 ? (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {abjadBreakdown.map((item, idx) => (
                      <div
                        key={`${item.ch}-${idx}`}
                        className="flex min-w-[44px] flex-col items-center border border-[#D6B36A]/30 bg-[#080D1A] px-2.5 py-2"
                      >
                        <span className="font-poetry text-lg text-[#F0DCA7]">{item.ch}</span>
                        <span className="text-[11px] text-[#9BA5B8]">
                          {item.value.toLocaleString(isFa ? 'fa-IR' : 'en-US')}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : null}

                <div className="mt-5 grid grid-cols-4 gap-2.5 text-center">
                  <div className="border border-[#D6B36A]/45 bg-[#D6B36A]/15 p-3">
                    <span className="text-[10px] text-[#F0DCA7]">{isFa ? 'کبیر' : 'Kabir'}</span>
                    <p className="mt-1 text-xl font-bold text-[#F5EFE4]">
                      {abjad.kabir.toLocaleString(isFa ? 'fa-IR' : 'en-US')}
                    </p>
                  </div>
                  <div className="border border-[#D6B36A]/20 bg-[#080D1A] p-3">
                    <span className="text-[10px] text-[#9BA5B8]">{isFa ? 'صغیر' : 'Saghir'}</span>
                    <p className="mt-1 text-xl font-bold text-[#F5EFE4]">
                      {abjad.saghir.toLocaleString(isFa ? 'fa-IR' : 'en-US')}
                    </p>
                  </div>
                  <div className="border border-[#D6B36A]/20 bg-[#080D1A] p-3">
                    <span className="text-[10px] text-[#9BA5B8]">{isFa ? 'تک‌رقمی' : 'Root'}</span>
                    <p className="mt-1 text-xl font-bold text-[#D6B36A]">
                      {abjad.reduced.toLocaleString(isFa ? 'fa-IR' : 'en-US')}
                    </p>
                  </div>
                  <div className="border border-[#D6B36A]/20 bg-[#080D1A] p-3">
                    <span className="text-[10px] text-[#9BA5B8]">{isFa ? 'عنصر' : 'Element'}</span>
                    <p className="mt-1 text-sm font-bold text-[#F0DCA7]">{abjadElement || '—'}</p>
                  </div>
                </div>
                {abjad.reduced > 0 ? (
                  <p className="mt-4 text-xs leading-7 text-[#F5EFE4]/85">
                    {NUMEROLOGY_MEANINGS[abjad.reduced]}
                  </p>
                ) : null}
              </div>

              <div className="space-y-6">
                <div className="obsidian-panel p-7">
                  <h2 className="font-poetry text-2xl font-bold text-[#F5EFE4]">
                    {isFa ? 'عدد مسیر زندگی' : 'Life Path Number'}
                  </h2>
                  <input
                    type="date"
                    value={birthDigits}
                    onChange={(e) => setBirthDigits(e.target.value)}
                    className="mt-4 min-h-[46px] w-full border border-[#D6B36A]/35 bg-[#080D1A] px-4 text-sm text-[#F5EFE4]"
                  />
                  {lifePathNumber > 0 ? (
                    <div className="mt-5 flex items-center gap-4 border border-[#D6B36A]/25 bg-[#080D1A] p-4">
                      <span className="flex h-14 w-14 shrink-0 items-center justify-center bg-[#D6B36A] text-2xl font-bold text-[#080D1A]">
                        {lifePathNumber.toLocaleString(isFa ? 'fa-IR' : 'en-US')}
                      </span>
                      <p className="text-sm leading-7 text-[#F5EFE4]/90">
                        {NUMEROLOGY_MEANINGS[lifePathNumber]}
                      </p>
                    </div>
                  ) : null}
                </div>

                <div className="obsidian-panel p-6">
                  <h3 className="text-sm font-bold text-[#F0DCA7]">
                    {isFa ? 'اعداد تکراری و نمادهای عددی' : 'Angel / Repeating Numbers'}
                  </h3>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {ANGEL_NUMBERS.map((num) => (
                      <div key={num.code} className="border border-[#D6B36A]/20 bg-[#080D1A] p-3.5">
                        <p className="font-poetry text-xl font-bold text-[#F0DCA7]">{num.code}</p>
                        <p className="mt-1 text-xs leading-6 text-[#9BA5B8]">{num.meaning}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : null}

          {tab === 'palmistry' ? (
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="obsidian-panel p-6 lg:col-span-5">
                <PalmistryDiagram activeLineId={activePalmId} onSelectLine={setActivePalmId} />
                <p className="mt-2 text-center text-xs text-[#9BA5B8]">
                  {isFa ? 'روی هر خط روشن طلایی در نقشه دست کلیک کنید.' : 'Tap any illuminated golden palm line.'}
                </p>
              </div>
              <div className="space-y-4 lg:col-span-7">
                <div className="flex flex-wrap gap-2">
                  {PALMISTRY_LINES.map((line) => (
                    <button
                      key={line.id}
                      type="button"
                      onClick={() => setActivePalmId(line.id)}
                      className={`min-h-[40px] border px-4 text-xs font-medium transition-colors ${
                        activePalmId === line.id
                          ? 'border-[#D6B36A] bg-[#D6B36A] text-[#080D1A]'
                          : 'border-[#D6B36A]/25 bg-[#0D1526] text-[#9BA5B8]'
                      }`}
                    >
                      {line.nameFa}
                    </button>
                  ))}
                </div>
                <div className="obsidian-panel p-8">
                  <p className="text-xs text-[#D6B36A]">
                    {isFa ? 'خوانش فرهنگی خطوط کف دست' : 'Traditional Palm Reading'}
                  </p>
                  <h2 className="mt-2 font-poetry text-3xl font-bold text-[#F5EFE4]">
                    {activePalmLine.nameFa}
                  </h2>
                  <p className="mt-4 text-[15px] leading-8 text-[#F5EFE4]/90">
                    {activePalmLine.traditionFa}
                  </p>
                </div>
              </div>
            </div>
          ) : null}

          {tab === 'symbols' ? (
            <div className="space-y-12">
              <div>
                <h2 className="font-poetry text-3xl font-bold text-[#F5EFE4]">
                  {isFa ? 'نمادشناسی ۱۲ رنگ کلاسیک' : '12 Symbolic Colors'}
                </h2>
                <p className="mt-2 text-sm text-[#9BA5B8]">
                  {isFa
                    ? 'خوانش فرهنگی و زیبایی‌شناسی دوازده رنگ پرکاربرد در هنر، معماری و پوشاک.'
                    : 'Cultural and aesthetic meanings behind twelve classic hues.'}
                </p>
                <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {COLOR_SYMBOLISM.map((color) => (
                    <div key={color.hex} className="obsidian-panel p-6">
                      <div className="flex items-center gap-4">
                        <span
                          className="h-12 w-12 shrink-0 border border-[#D6B36A]/45"
                          style={{ backgroundColor: color.hex }}
                        />
                        <div>
                          <h3 className="font-poetry text-xl font-bold text-[#F5EFE4]">{color.nameFa}</h3>
                          <p className="text-[11px] text-[#9BA5B8]">{color.hex}</p>
                        </div>
                      </div>
                      <p className="mt-4 text-sm leading-7 text-[#F5EFE4]/85">{color.meaningFa}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-[#D6B36A]/20 pt-10">
                <h2 className="font-poetry text-3xl font-bold text-[#F5EFE4]">
                  {isFa ? 'سنگ‌های ماه تولد (۱۲ ماه سال)' : '12 Birthstones by Month'}
                </h2>
                <p className="mt-2 text-sm text-[#9BA5B8]">
                  {isFa
                    ? 'آشنایی تاریخی و فرهنگی با سنگ‌های نمادین هر ماه؛ جنبه هنری و یادگاری دارند و خاصیت درمانی ادعا نمی‌شود.'
                    : 'Traditional gemstone folklore for all twelve months.'}
                </p>
                <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {BIRTHSTONES_BY_MONTH.map((item) => (
                    <div key={item.monthFa} className="obsidian-panel p-6">
                      <div className="flex items-center gap-4">
                        <span
                          className="h-11 w-11 shrink-0 rounded-full border border-[#D6B36A]/55"
                          style={{ backgroundColor: item.hex }}
                        />
                        <div>
                          <p className="text-[11px] text-[#D6B36A]">
                            {isFa ? item.monthFa : item.monthEn}
                          </p>
                          <h3 className="font-poetry text-xl font-bold text-[#F5EFE4]">
                            {isFa ? item.stoneFa : item.stoneEn}
                          </h3>
                        </div>
                      </div>
                      <p className="mt-3.5 text-xs leading-7 text-[#9BA5B8]">{item.meaningFa}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : null}

          {tab === 'quiz' ? (
            <div className="obsidian-panel mx-auto max-w-2xl p-7 sm:p-9">
              <div className="mb-5 flex flex-wrap gap-2">
                {SELF_QUIZZES.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveQuizIdx(idx);
                      setAnswers({});
                    }}
                    className={`border px-3.5 py-2 text-xs font-medium ${
                      activeQuizIdx === idx
                        ? 'border-[#D6B36A] bg-[#D6B36A] text-[#080D1A]'
                        : 'border-[#D6B36A]/25 bg-[#080D1A] text-[#9BA5B8]'
                    }`}
                  >
                    {item.titleFa}
                  </button>
                ))}
              </div>
              <h2 className="font-poetry text-3xl font-bold text-[#F5EFE4]">{quiz.titleFa}</h2>
              <p className="mt-2 text-sm text-[#9BA5B8]">{quiz.descriptionFa}</p>
              <div className="mt-6 space-y-6">
                {quiz.questions.map((question, qIdx) => (
                  <div key={question.q} className="border-t border-[#D6B36A]/20 pt-5">
                    <p className="text-sm font-semibold text-[#F0DCA7]">
                      {(qIdx + 1).toLocaleString('fa-IR')}. {question.q}
                    </p>
                    <div className="mt-3 space-y-2">
                      {question.options.map((opt) => {
                        const active = answers[qIdx] === opt.score;
                        return (
                          <button
                            key={opt.label}
                            type="button"
                            onClick={() => setAnswers((prev) => ({ ...prev, [qIdx]: opt.score }))}
                            className={`block w-full border px-4 py-3 text-start text-sm transition-colors ${
                              active
                                ? 'border-[#D6B36A] bg-[#D6B36A] font-semibold text-[#080D1A]'
                                : 'border-[#D6B36A]/20 bg-[#080D1A] text-[#F5EFE4]/90 hover:border-[#D6B36A]/60'
                            }`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
              {quizResult ? (
                <div className="mt-7 border border-[#D6B36A]/55 bg-[#080D1A] p-6">
                  <p className="text-xs text-[#D6B36A]">{isFa ? 'نتیجه آزمون' : 'Result'}</p>
                  <h3 className="mt-1 font-poetry text-2xl font-bold text-[#F0DCA7]">
                    {quizResult.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-8 text-[#F5EFE4]/90">{quizResult.summary}</p>
                </div>
              ) : null}
              <p className="mt-5 text-xs text-[#9BA5B8]">{quiz.disclaimerFa}</p>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
