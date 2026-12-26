import { useMemo, useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Coffee,
  Compass,
  Globe,
  Moon,
  Search,
  Sparkles,
} from 'lucide-react';
import type { AppView, Lang, SavedReading } from '../types';
import { TAROT_CARDS } from '../data/tarot';
import { HAFEZ_FORTUNES } from '../data/hafez';
import { WORLD_COUNTRIES } from '../data/countries';
import { ENCYCLOPEDIA_ARTICLES } from '../data/encyclopedia';
import {
  getDailySeedIndex,
  getGregorianDateLabel,
  getMoonPhase,
  getPersianDateLabel,
} from '../utils/almanac';
import { CelestialCanvas } from './CelestialCanvas';
import { TarotCardBack, TarotCardFace } from './TarotCardArt';
import heroMysticImg from '../assets/images/falgir_hero_mystic_1798288818919.jpg';
import astrolabeImg from '../assets/images/falgir_astrolabe_wheel_1798289418224.jpg';
import coffeeVelvetImg from '../assets/images/falgir_coffee_velvet_1798289423697.jpg';
import dreamsImg from '../assets/images/falgir_dreams_moon_1798288819480.jpg';
import symbolsImg from '../assets/images/falgir_encyclopedia_symbols_1798288819369.jpg';

interface HomeViewProps {
  lang: Lang;
  recentReadings: SavedReading[];
  onNavigate: (view: AppView) => void;
  onOpenSearch: () => void;
}

export function HomeView({ lang, recentReadings, onNavigate, onOpenSearch }: HomeViewProps) {
  const isFa = lang === 'fa';
  const Arrow = isFa ? ArrowLeft : ArrowRight;
  const [quickQuery, setQuickQuery] = useState('');
  const [dailyFlipped, setDailyFlipped] = useState(false);

  const moon = useMemo(() => getMoonPhase(), []);
  const dateLabel = useMemo(
    () => (isFa ? getPersianDateLabel() : getGregorianDateLabel()),
    [isFa],
  );
  const dailyCard = useMemo(
    () => TAROT_CARDS[getDailySeedIndex(TAROT_CARDS.length, 3)],
    [],
  );
  const dailyHafez = useMemo(
    () => HAFEZ_FORTUNES[getDailySeedIndex(HAFEZ_FORTUNES.length, 11)],
    [],
  );

  const handleQuickSubmit = (e: FormEvent) => {
    e.preventDefault();
    const q = quickQuery.trim().toLowerCase();
    if (!q) {
      onOpenSearch();
      return;
    }
    if (/خواب|dream|مار|دندان|پرواز/.test(q)) return onNavigate('dreams');
    if (/تاروت|tarot|کارت/.test(q)) return onNavigate('tarot');
    if (/قهوه|coffee|فنجان/.test(q)) return onNavigate('coffee');
    if (/حافظ|hafez|غزل/.test(q)) return onNavigate('hafez');
    if (/مولانا|rumi|شمس/.test(q)) return onNavigate('rumi');
    if (/استخاره|istikhara|قرآن|تسبیح/.test(q)) return onNavigate('istikhara');
    if (/طالع|ابجد|عدد|ماه|کف|zodiac|abjad|palm/.test(q)) return onNavigate('astrology');
    if (/چشم|طلسم|آینه|گربه|خرافات|evil eye|luck/.test(q)) return onNavigate('encyclopedia');
    if (/ترکیه|ژاپن|یونان|مصر|هند|کشور|japan|turkey|greece/.test(q)) return onNavigate('countries');
    onNavigate('ai');
  };

  const quickChips: Array<{ labelFa: string; labelEn: string; view: AppView }> = [
    { labelFa: 'تاروت سه‌کارتی', labelEn: '3-Card Tarot', view: 'tarot' },
    { labelFa: 'فال حافظ', labelEn: 'Hafez', view: 'hafez' },
    { labelFa: 'تعبیر خواب', labelEn: 'Dreams', view: 'dreams' },
    { labelFa: 'گردونه طالع', labelEn: 'Zodiac Wheel', view: 'astrology' },
    { labelFa: 'چشم‌زخم در جهان', labelEn: 'Evil Eye', view: 'encyclopedia' },
    { labelFa: 'باورهای ۲۰ کشور', labelEn: '20 Countries', view: 'countries' },
  ];

  return (
    <div className="bg-[#080D1A] text-[#F5EFE4]">
      {/* CINEMATIC CELESTIAL HERO */}
      <section className="relative overflow-hidden border-b border-[#D6B36A]/20">
        <img
          src={heroMysticImg}
          alt={isFa ? 'اسطرلاب برنجی، کارت‌های طلایی و نور شمع روی مخمل سرمه‌ای' : 'Brass astrolabe, gilded cards, and candlelight over midnight velvet'}
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <CelestialCanvas density={80} />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_35%,rgba(214,179,106,0.16),transparent_55%),linear-gradient(180deg,rgba(8,13,26,0.68)_0%,rgba(8,13,26,0.88)_68%,#080D1A_100%)]"
        />

        <div className="relative mx-auto grid max-w-[1260px] items-center gap-12 px-6 py-20 lg:grid-cols-12 lg:py-24">
          {/* Hero Copy + Command Prompt */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-3 text-xs font-medium tracking-[0.2em] text-[#F0DCA7]">
              <span className="h-[1px] w-8 bg-[#D6B36A]" />
              <span>{dateLabel}</span>
            </div>

            <h1 className="mt-5 font-poetry text-5xl font-bold leading-[1.2] text-[#F5EFE4] sm:text-6xl lg:text-7xl">
              {isFa ? (
                <>
                  تالار رازها، <span className="text-[#F0DCA7]">نمادها</span> و سرنوشت
                </>
              ) : (
                <>
                  Sanctuary of <span className="text-[#F0DCA7]">Symbols</span> &amp; Folklore
                </>
              )}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-8 text-[#9BA5B8]">
              {isFa
                ? 'تاروت کامل ۷۸ کارتی با ۶ چیدمان، گردونه فلکی اسطرلاب و سازگاری دو نفر، کف‌بینی ۷‌خط تعاملی، فال قهوه با کارت استوری، ۶۴ نماد تعبیر خواب، ۳۶ غزل حافظ، دانشنامه ۲۴ مقاله‌ای، ۲۰ کشور جهان و ۳۱ آیه استخاره با تلاوت صوتی.'
                : 'Complete 78-card tarot with 6 spreads, astrolabe & two-person compatibility, 7-line palmistry, coffee readings with Story export, 64 dream symbols, 36 Hafez ghazals, 24 folklore articles, 20 countries, and 31 Istikhara verses with audio.'}
            </p>

            {/* Quick Prompt Bar */}
            <form onSubmit={handleQuickSubmit} className="mt-8">
              <div className="flex flex-col gap-2.5 sm:flex-row">
                <div className="relative flex-1">
                  <Search
                    className={`pointer-events-none absolute top-1/2 h-4 w-4 -translate-y-1/2 text-[#F0DCA7] ${
                      isFa ? 'right-4' : 'left-4'
                    }`}
                  />
                  <input
                    type="text"
                    value={quickQuery}
                    onChange={(e) => setQuickQuery(e.target.value)}
                    placeholder={
                      isFa
                        ? 'امروز دنبال چه رازی هستی؟ (خواب، تاروت، ابجد، ترکیه...)'
                        : 'What mystery draws you today? (dreams, tarot, Abjad...)'
                    }
                    className={`min-h-[54px] w-full border border-[#D6B36A]/45 bg-[#0D1526]/90 py-3 text-sm text-[#F5EFE4] placeholder:text-[#9BA5B8]/75 focus:border-[#F0DCA7] focus:outline-none ${
                      isFa ? 'pl-4 pr-11' : 'pl-11 pr-4'
                    }`}
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex min-h-[54px] shrink-0 items-center justify-center gap-2 bg-gradient-to-l from-[#D6B36A] to-[#F0DCA7] px-8 text-sm font-bold text-[#080D1A] transition-opacity hover:opacity-95"
                >
                  <span>{isFa ? 'کشف کن' : 'Explore'}</span>
                  <Arrow className="h-4 w-4" />
                </button>
              </div>
            </form>

            <div className="mt-5 flex flex-wrap gap-2">
              {quickChips.map((chip) => (
                <button
                  key={chip.view + chip.labelEn}
                  type="button"
                  onClick={() => onNavigate(chip.view)}
                  className="border border-[#D6B36A]/25 bg-[#0D1526]/70 px-3.5 py-1.5 text-xs text-[#F5EFE4]/85 transition-colors hover:border-[#D6B36A] hover:text-[#F0DCA7]"
                >
                  {isFa ? chip.labelFa : chip.labelEn}
                </button>
              ))}
            </div>
          </div>

          {/* LIVE INTERACTIVE DAILY RITUAL CARD */}
          <div className="lg:col-span-5">
            <div className="obsidian-panel relative overflow-hidden p-7">
              <div className="flex items-center justify-between border-b border-[#D6B36A]/20 pb-4">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.18em] text-[#D6B36A]">
                    {isFa ? 'آسمان و نماد امروز' : "TODAY'S CELESTIAL ALMANAC"}
                  </p>
                  <h2 className="mt-1 font-poetry text-2xl font-bold text-[#F5EFE4]">
                    {moon.emojiSymbol} {isFa ? moon.nameFa : moon.nameEn}
                  </h2>
                </div>
                <div className="text-end">
                  <p className="text-2xl font-bold text-[#F0DCA7]">
                    {moon.illumination.toLocaleString(isFa ? 'fa-IR' : 'en-US')}٪
                  </p>
                  <p className="text-[10px] text-[#9BA5B8]">
                    {isFa ? 'روشنایی قرص ماه' : 'Illumination'}
                  </p>
                </div>
              </div>

              <div className="mt-6 grid items-center gap-6 sm:grid-cols-12">
                {/* Interactive Flippable Card of the Day */}
                <div className="flex justify-center sm:col-span-6">
                  <button
                    type="button"
                    onClick={() => setDailyFlipped((prev) => !prev)}
                    className="perspective-1200 group aspect-[2/3] w-40 focus:outline-none"
                  >
                    <div
                      className={`preserve-3d relative h-full w-full transition-transform duration-700 ${
                        dailyFlipped ? 'rotate-y-180' : 'group-hover:-translate-y-1'
                      }`}
                    >
                      <div className="backface-hidden absolute inset-0">
                        <TarotCardBack label={isFa ? 'کارت امروز را بگشایید' : 'Reveal daily card'} />
                      </div>
                      <div className="backface-hidden rotate-y-180 absolute inset-0">
                        <TarotCardFace card={dailyCard} lang={lang} compact />
                      </div>
                    </div>
                  </button>
                </div>

                <div className="space-y-4 sm:col-span-6">
                  <div>
                    <p className="text-[11px] font-medium text-[#D6B36A]">
                      {isFa ? 'پیام فاز ماه امشب' : 'Lunar Phase Cue'}
                    </p>
                    <p className="mt-1 text-xs leading-7 text-[#F5EFE4]/90">
                      {isFa ? moon.guidanceFa : moon.guidanceEn}
                    </p>
                  </div>
                  <div className="border-t border-[#D6B36A]/20 pt-3">
                    <p className="text-[11px] font-medium text-[#D6B36A]">
                      {dailyFlipped
                        ? isFa
                          ? `کارت روز: ${dailyCard.nameFa}`
                          : dailyCard.nameEn
                        : isFa
                          ? 'بیت امروز حافظ'
                          : 'Verse of the Day'}
                    </p>
                    <p className="mt-1 font-poetry text-sm leading-7 text-[#F0DCA7]">
                      {dailyFlipped ? dailyCard.keywordsFa : dailyHafez.couplets[0].first}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setDailyFlipped((prev) => !prev)}
                    className="w-full border border-[#D6B36A]/45 py-2 text-xs font-medium text-[#F0DCA7] transition-colors hover:bg-[#D6B36A]/15"
                  >
                    {dailyFlipped
                      ? isFa
                        ? 'برگرداندن کارت'
                        : 'Hide card'
                      : isFa
                        ? 'مشاهده کارت امروز'
                        : 'Flip today’s card'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VISUAL SHOWCASE GALLERY — 4 Signature Experiences */}
      <section className="mx-auto max-w-[1260px] px-6 py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] text-[#D6B36A]">
              {isFa ? 'تجربه‌های شاخص تعاملی' : 'SIGNATURE EXPERIENCES'}
            </p>
            <h2 className="mt-2 font-poetry text-4xl font-bold text-[#F5EFE4]">
              {isFa ? 'وارد کدام تالار می‌شوید؟' : 'Choose Your Sanctuary'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex items-center gap-2 border border-[#D6B36A]/35 px-4 py-2 text-xs text-[#F0DCA7] hover:bg-[#152038]"
          >
            <Search className="h-3.5 w-3.5" />
            {isFa ? 'جست‌وجو در همه ابزارها (⌘K)' : 'Search Everything (⌘K)'}
          </button>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {/* Astrology & Palmistry */}
          <button
            type="button"
            onClick={() => onNavigate('astrology')}
            className="group relative aspect-[16/10] overflow-hidden border border-[#D6B36A]/30 bg-[#0D1526] text-start"
          >
            <img
              src={astrolabeImg}
              alt={isFa ? 'اسطرلاب برنجی ایرانی' : 'Astrolabe wheel'}
              className="h-full w-full object-cover opacity-55 transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#080D1A] via-[#080D1A]/45 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-7">
              <div className="flex items-center gap-2 text-xs text-[#F0DCA7]">
                <Compass className="h-4 w-4" />
                <span>{isFa ? 'گردونه فلکی · ابجد · سازگاری دو نفر · کف‌بینی' : 'Wheel · Abjad · Compatibility · Palmistry'}</span>
              </div>
              <h3 className="mt-2 font-poetry text-3xl font-bold text-[#F5EFE4]">
                {isFa ? 'تالار ستارگان و عددشناسی' : 'Astrology & Numerology'}
              </h3>
            </div>
          </button>

          {/* Moody Coffee Cup Reading */}
          <button
            type="button"
            onClick={() => onNavigate('coffee')}
            className="group relative aspect-[16/10] overflow-hidden border border-[#D6B36A]/30 bg-[#0D1526] text-start"
          >
            <img
              src={coffeeVelvetImg}
              alt={isFa ? 'فنجان قهوه لاجوردی و طلایی روی مخمل سرمه‌ای' : 'Gilded coffee cup on midnight velvet'}
              className="h-full w-full object-cover opacity-60 transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#080D1A] via-[#080D1A]/45 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-7">
              <div className="flex items-center gap-2 text-xs text-[#F0DCA7]">
                <Coffee className="h-4 w-4" />
                <span>{isFa ? '۲۰ نماد سنتی + تحلیل آزمایشی عکس فنجان' : '20 Symbols + Experimental AI Scan'}</span>
              </div>
              <h3 className="mt-2 font-poetry text-3xl font-bold text-[#F5EFE4]">
                {isFa ? 'فال قهوه و خوانش نشانه‌ها' : 'Coffee Cup Reading'}
              </h3>
            </div>
          </button>

          {/* Dream Dictionary */}
          <button
            type="button"
            onClick={() => onNavigate('dreams')}
            className="group relative aspect-[16/10] overflow-hidden border border-[#D6B36A]/30 bg-[#0D1526] text-start"
          >
            <img
              src={dreamsImg}
              alt={isFa ? 'هلال ماه بر فراز دریای شب' : 'Moonlit sea through Persian arch'}
              className="h-full w-full object-cover opacity-55 transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#080D1A] via-[#080D1A]/45 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-7">
              <div className="flex items-center gap-2 text-xs text-[#F0DCA7]">
                <Moon className="h-4 w-4" />
                <span>{isFa ? '۶۴ نماد سه‌زاویه + دفترچه خواب' : '64 Symbols + Mood Journal'}</span>
              </div>
              <h3 className="mt-2 font-poetry text-3xl font-bold text-[#F5EFE4]">
                {isFa ? 'فرهنگ جامع تعبیر خواب' : 'Dream Dictionary'}
              </h3>
            </div>
          </button>

          {/* Encyclopedia of Folklore */}
          <button
            type="button"
            onClick={() => onNavigate('encyclopedia')}
            className="group relative aspect-[16/10] overflow-hidden border border-[#D6B36A]/30 bg-[#0D1526] text-start"
          >
            <img
              src={symbolsImg}
              alt={isFa ? 'مهره چشم‌آبی و نمادهای محافظتی' : 'Protective folklore symbols'}
              className="h-full w-full object-cover opacity-55 transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#080D1A] via-[#080D1A]/45 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-7">
              <div className="flex items-center gap-2 text-xs text-[#F0DCA7]">
                <BookOpen className="h-4 w-4" />
                <span>{isFa ? '۲۴ مقاله پژوهشی · چشم‌زخم، شانس و افسانه‌ها' : '24 Articles · Evil Eye & Legends'}</span>
              </div>
              <h3 className="mt-2 font-poetry text-3xl font-bold text-[#F5EFE4]">
                {isFa ? 'دانشنامه خرافات و باورهای عامیانه' : 'Folklore Encyclopedia'}
              </h3>
            </div>
          </button>
        </div>

        {/* Classic Persian Literature Trio + Tarot Strip */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              id: 'tarot' as AppView,
              titleFa: 'تالار تاروت ۷۸ کارتی',
              titleEn: '78-Card Tarot Hall',
              subFa: '۲۲ کبیر + ۵۶ صغیر · ۶ چیدمان و کارت استوری',
              icon: Sparkles,
            },
            {
              id: 'hafez' as AppView,
              titleFa: 'فال حافظ شیرازی',
              titleEn: 'Hafez Divination',
              subFa: '۳۶ غزل منتخب + خوانش صوتی و کارت استوری',
              icon: BookOpen,
            },
            {
              id: 'rumi' as AppView,
              titleFa: 'فال مولانا و شمس',
              titleEn: 'Rumi Selections',
              subFa: '۱۸ گزیده از مثنوی و دیوان شمس',
              icon: BookOpen,
            },
            {
              id: 'countries' as AppView,
              titleFa: 'اطلس ۲۰ کشور جهان',
              titleEn: '20 World Cultures',
              subFa: 'مقایسه باورهای ایران، ژاپن، اسپانیا، کره و...',
              icon: Globe,
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className="obsidian-panel group p-6 text-start transition-colors hover:border-[#D6B36A]"
              >
                <Icon className="h-5 w-5 text-[#F0DCA7]" />
                <h3 className="mt-4 font-poetry text-2xl font-bold text-[#F5EFE4]">
                  {isFa ? item.titleFa : item.titleEn}
                </h3>
                <p className="mt-1.5 text-xs text-[#9BA5B8]">{item.subFa}</p>
              </button>
            );
          })}
        </div>
      </section>

      <div className="gold-hairline mx-auto h-[1px] max-w-[1100px]" />

      {/* SEPARATE SACRED ISTIKHARA SECTION */}
      <section className="mx-auto max-w-[1260px] px-6 py-16">
        <div className="flex flex-wrap items-center justify-between gap-6 border border-[#6EE7B7]/30 bg-gradient-to-l from-[#0E2A20] to-[#081712] p-8 sm:p-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#6EE7B7]">
              {isFa ? 'بخش مستقل مذهبی · جدا از فال و سرگرمی' : 'INDEPENDENT RELIGIOUS SECTION'}
            </p>
            <h2 className="mt-2 font-poetry text-3xl font-bold text-[#F5EFE4]">
              {isFa ? 'استخاره با قرآن کریم و تسبیح' : 'Istikhara (Quran & Tasbih)'}
            </h2>
            <p className="mt-2.5 text-sm leading-8 text-[#D7E8E0]/85">
              {isFa
                ? 'با احترام کامل از ابزارهای سرگرمی و خرافات تفکیک شده است. شامل ۳۱ آیه مستند مصحف با تلاوت صوتی، مرور آیات، تسبیح دستی و کارت استوری.'
                : 'Kept respectfully distinct from entertainment and folklore tools, featuring 31 verified Quranic verses with audio recitation, mushaf browser, and manual Tasbih.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('istikhara')}
            className="inline-flex min-h-[48px] shrink-0 items-center gap-2 border border-[#6EE7B7]/60 bg-[#164E3B] px-7 text-sm font-medium text-[#F5EFE4] transition-colors hover:bg-[#1E654D]"
          >
            <span>{isFa ? 'ورود به بخش استخاره' : 'Open Istikhara'}</span>
            <Arrow className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* Encyclopedia & World Atlas Preview */}
      <section className="mx-auto max-w-[1260px] px-6 pb-16">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="flex items-end justify-between border-b border-[#D6B36A]/25 pb-4">
              <h2 className="font-poetry text-3xl font-bold text-[#F5EFE4]">
                {isFa ? 'تازه‌های دانشنامه فرهنگی' : 'Encyclopedia Highlights'}
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('encyclopedia')}
                className="text-xs font-semibold text-[#F0DCA7] hover:underline"
              >
                {isFa ? 'همه مقالات' : 'View all'}
              </button>
            </div>
            <div className="mt-4 divide-y divide-[#D6B36A]/15 border border-[#D6B36A]/20 bg-[#0D1526]/80">
              {ENCYCLOPEDIA_ARTICLES.slice(0, 4).map((art) => (
                <button
                  key={art.slug}
                  type="button"
                  onClick={() => onNavigate('encyclopedia')}
                  className="block w-full p-5 text-start transition-colors hover:bg-[#152038]"
                >
                  <h3 className="font-poetry text-xl font-bold text-[#F5EFE4]">
                    {isFa ? art.titleFa : art.titleEn}
                  </h3>
                  <p className="mt-1.5 text-xs leading-6 text-[#9BA5B8]">
                    {isFa ? art.summaryFa : art.summaryEn}
                  </p>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="obsidian-panel p-6">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#F0DCA7]">
                  {isFa ? 'اطلس ۲۰ کشور جهان' : '20 World Cultures'}
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('countries')}
                  className="text-xs text-[#9BA5B8] hover:text-[#F0DCA7]"
                >
                  {isFa ? 'مشاهده همه' : 'All'}
                </button>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {WORLD_COUNTRIES.map((c) => (
                  <button
                    key={c.slug}
                    type="button"
                    onClick={() => onNavigate('countries')}
                    className="border border-[#D6B36A]/20 bg-[#080D1A] px-3 py-1.5 text-xs text-[#F5EFE4]/85 hover:border-[#D6B36A] hover:text-[#F0DCA7]"
                  >
                    {isFa ? c.nameFa : c.nameEn}
                  </button>
                ))}
              </div>
            </div>

            <div className="obsidian-panel p-6">
              <p className="text-xs font-semibold text-[#F0DCA7]">FALGIR AI</p>
              <h3 className="mt-2 font-poetry text-2xl font-bold text-[#F5EFE4]">
                {isFa ? 'گفت‌وگو با راهنمای هوشمند' : 'Ask the Folklore Guide'}
              </h3>
              <p className="mt-2 text-xs leading-7 text-[#9BA5B8]">
                {isFa
                  ? 'پرسش‌های خود درباره تعبیر خواب، نمادهای تاروت و تاریخچه باورهای ملل را مستقیماً بپرسید.'
                  : 'Ask about dreams, Major Arcana, and global beliefs directly via our server-side AI route.'}
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('ai')}
                  className="inline-flex min-h-[40px] items-center gap-2 bg-[#D6B36A] px-5 text-xs font-bold text-[#080D1A] hover:bg-[#F0DCA7]"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  {isFa ? 'شروع گفت‌وگو' : 'Start Chat'}
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('plans')}
                  className="min-h-[40px] border border-[#D6B36A]/40 px-4 text-xs text-[#F0DCA7] hover:bg-[#152038]"
                >
                  {isFa ? 'پلن‌ها (شفاف)' : 'Plans'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {recentReadings.length > 0 ? (
        <section className="mx-auto max-w-[1260px] px-6 pb-20">
          <div className="flex items-end justify-between border-b border-[#D6B36A]/20 pb-4">
            <h2 className="font-poetry text-2xl font-bold text-[#F5EFE4]">
              {isFa ? 'آخرین یادگارهای ذخیره‌شده شما' : 'Your Recent Saved Readings'}
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('history')}
              className="text-xs font-medium text-[#F0DCA7] hover:underline"
            >
              {isFa ? 'آرشیو کامل' : 'Full Archive'}
            </button>
          </div>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {recentReadings.slice(0, 3).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate('history')}
                className="obsidian-panel p-5 text-start hover:border-[#D6B36A]"
              >
                <p className="text-[11px] text-[#D6B36A]">{item.reference}</p>
                <h3 className="mt-1.5 font-poetry text-xl font-bold text-[#F5EFE4]">
                  {item.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-xs leading-6 text-[#9BA5B8]">
                  {item.excerpt}
                </p>
              </button>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
