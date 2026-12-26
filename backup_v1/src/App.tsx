import { useEffect, useMemo, useRef, useState } from 'react';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { PoemView } from './components/PoemView';
import { CoffeeView } from './components/CoffeeView';
import { IstikharaView } from './components/IstikharaView';
import { HistoryView } from './components/HistoryView';
import { HAFEZ_FORTUNES } from './data/hafez';
import { RUMI_FORTUNES } from './data/rumi';
import { generateCoffeeReading } from './data/coffee';
import {
  getIstikharaRulingGroup,
  ISTIKHARA_ENTRIES,
  performTasbihIstikhara,
} from './data/istikhara';
import { pickWithoutRecentRepeat } from './utils/random';
import type {
  AppView,
  CoffeeReading,
  FortuneType,
  IntentionCategory,
  IstikharaEntry,
  IstikharaMethod,
  PoemFortune,
  SavedReading,
  TasbihResult,
} from './types';
import hafezGardensImg from './assets/images/hafez_gardens_shiraz_1798275039047.jpg';
import rumiLanternImg from './assets/images/rumi_lantern_courtyard_1798275039796.jpg';

const STORAGE_KEY = 'fal_giri_history_v1';
const ISTIKHARA_LOG_KEY = 'fal_giri_istikhara_log_v1';

const VALID_VIEWS: AppView[] = ['home', 'hafez', 'rumi', 'coffee', 'istikhara', 'history'];

function parseHashView(): AppView {
  const hash = window.location.hash.replace(/^#\/?/, '').trim() as AppView;
  return VALID_VIEWS.includes(hash) ? hash : 'home';
}

function loadSavedReadings(): SavedReading[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.map((entry: SavedReading) => ({
      ...entry,
      contentKey: entry.contentKey ?? `${entry.type}:${entry.id}`,
    }));
  } catch {
    return [];
  }
}

interface IstikharaDailyLog {
  date: string;
  intentions: string[];
}

function todayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

function loadIstikharaLog(): IstikharaDailyLog {
  try {
    const raw = window.localStorage.getItem(ISTIKHARA_LOG_KEY);
    if (!raw) return { date: todayKey(), intentions: [] };
    const parsed = JSON.parse(raw) as IstikharaDailyLog;
    if (parsed.date !== todayKey() || !Array.isArray(parsed.intentions)) {
      return { date: todayKey(), intentions: [] };
    }
    return parsed;
  } catch {
    return { date: todayKey(), intentions: [] };
  }
}

export function App() {
  const [currentView, setCurrentView] = useState<AppView>(() => parseHashView());
  const [intentions, setIntentions] = useState<Record<FortuneType, string>>({
    hafez: '',
    rumi: '',
    coffee: '',
    istikhara: '',
  });

  const [hafezFortune, setHafezFortune] = useState<PoemFortune | null>(null);
  const [rumiFortune, setRumiFortune] = useState<PoemFortune | null>(null);
  const [recentHafezIds, setRecentHafezIds] = useState<string[]>([]);
  const [recentRumiIds, setRecentRumiIds] = useState<string[]>([]);
  const [recentIstikharaIds, setRecentIstikharaIds] = useState<string[]>([]);

  const [coffeeReading, setCoffeeReading] = useState<CoffeeReading | null>(null);
  const [isCoffeeTurning, setIsCoffeeTurning] = useState(false);

  const [istikharaMethod, setIstikharaMethod] = useState<IstikharaMethod>('quran');
  const [istikharaCategory, setIstikharaCategory] = useState<IntentionCategory>('general');
  const [quranResult, setQuranResult] = useState<IstikharaEntry | null>(null);
  const [tasbihResult, setTasbihResult] = useState<TasbihResult | null>(null);
  const [isTasbihAnimating, setIsTasbihAnimating] = useState(false);
  const [istikharaLog, setIstikharaLog] = useState<IstikharaDailyLog>(() => loadIstikharaLog());
  const [repeatWarning, setRepeatWarning] = useState(false);

  const [history, setHistory] = useState<SavedReading[]>(() => loadSavedReadings());

  const coffeeTimerRef = useRef<number | null>(null);
  const tasbihTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const onHashChange = () => {
      setCurrentView(parseHashView());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    return () => {
      if (coffeeTimerRef.current !== null) window.clearTimeout(coffeeTimerRef.current);
      if (tasbihTimerRef.current !== null) window.clearTimeout(tasbihTimerRef.current);
    };
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [history]);

  useEffect(() => {
    try {
      window.localStorage.setItem(ISTIKHARA_LOG_KEY, JSON.stringify(istikharaLog));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [istikharaLog]);

  const savedContentKeys = useMemo(
    () => new Set(history.map((item) => item.contentKey)),
    [history],
  );

  const navigate = (view: AppView) => {
    setCurrentView(view);
    const nextHash = view === 'home' ? '#/' : `#/${view}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const updateIntention = (type: FortuneType, value: string) => {
    setIntentions((prev) => ({ ...prev, [type]: value }));
  };

  const handleDrawHafez = () => {
    const next = pickWithoutRecentRepeat(HAFEZ_FORTUNES, recentHafezIds);
    setHafezFortune(next);
    setRecentHafezIds((prev) => [next.id, ...prev.filter((id) => id !== next.id)].slice(0, 8));
  };

  const handleDrawRumi = () => {
    const next = pickWithoutRecentRepeat(RUMI_FORTUNES, recentRumiIds);
    setRumiFortune(next);
    setRecentRumiIds((prev) => [next.id, ...prev.filter((id) => id !== next.id)].slice(0, 6));
  };

  const handleDrawCoffee = () => {
    if (isCoffeeTurning) return;
    setIsCoffeeTurning(true);
    if (coffeeTimerRef.current !== null) window.clearTimeout(coffeeTimerRef.current);
    coffeeTimerRef.current = window.setTimeout(() => {
      setCoffeeReading(generateCoffeeReading());
      setIsCoffeeTurning(false);
    }, 900);
  };

  const recordIstikharaIntention = () => {
    const normalized = intentions.istikhara.trim() || `cat:${istikharaCategory}`;
    const alreadyDoneToday =
      istikharaLog.date === todayKey() && istikharaLog.intentions.includes(normalized);
    setRepeatWarning(alreadyDoneToday);

    setIstikharaLog((prev) => {
      const base = prev.date === todayKey() ? prev.intentions : [];
      if (base.includes(normalized)) return { date: todayKey(), intentions: base };
      return { date: todayKey(), intentions: [...base, normalized] };
    });
  };

  const handleDrawQuranIstikhara = () => {
    recordIstikharaIntention();
    const next = pickWithoutRecentRepeat(ISTIKHARA_ENTRIES, recentIstikharaIds);
    setQuranResult(next);
    setRecentIstikharaIds((prev) => [next.id, ...prev.filter((id) => id !== next.id)].slice(0, 8));
  };

  const handleDrawTasbihIstikhara = () => {
    if (isTasbihAnimating) return;
    recordIstikharaIntention();
    setIsTasbihAnimating(true);
    if (tasbihTimerRef.current !== null) window.clearTimeout(tasbihTimerRef.current);
    tasbihTimerRef.current = window.setTimeout(() => {
      setTasbihResult(performTasbihIstikhara());
      setIsTasbihAnimating(false);
    }, 750);
  };

  const handleSavePoem = (fortune: PoemFortune) => {
    const contentKey = `${fortune.poet}:${fortune.id}`;
    if (savedContentKeys.has(contentKey)) return;

    const entry: SavedReading = {
      id: `${fortune.poet}-${Date.now()}`,
      contentKey,
      type: fortune.poet,
      title: fortune.matla,
      excerpt: `${fortune.couplets[0].first} / ${fortune.couplets[0].second}`,
      interpretation: fortune.interpretation,
      guidance: fortune.guidance,
      intention: intentions[fortune.poet].trim(),
      omen: fortune.omen,
      reference: fortune.reference,
      createdAt: new Date().toISOString(),
      favorite: false,
      couplets: fortune.couplets,
    };

    setHistory((prev) => [entry, ...prev]);
  };

  const handleSaveCoffee = () => {
    if (!coffeeReading) return;
    const contentKey = `coffee:${coffeeReading.id}`;
    if (savedContentKeys.has(contentKey)) return;

    const entry: SavedReading = {
      id: coffeeReading.id,
      contentKey,
      type: 'coffee',
      title: coffeeReading.slots.map((s) => s.symbol.name).join(' · '),
      excerpt: coffeeReading.summary,
      interpretation: coffeeReading.summary,
      guidance: coffeeReading.slots[0].symbol.guidance,
      intention: intentions.coffee.trim(),
      omen: coffeeReading.omen,
      reference: 'سه نشان فنجان',
      createdAt: new Date().toISOString(),
      favorite: false,
      coffeeSymbols: coffeeReading.slots.map((s) => ({
        id: s.symbol.id,
        name: s.symbol.name,
        position: s.label,
        meaning: s.symbol.meaning,
      })),
      pairInsight: coffeeReading.pairInsight,
    };

    setHistory((prev) => [entry, ...prev]);
  };

  const handleSaveIstikhara = () => {
    if (istikharaMethod === 'quran' && quranResult) {
      const contentKey = `istikhara:quran:${quranResult.id}:${intentions.istikhara.trim()}`;
      if (savedContentKeys.has(contentKey)) return;

      const entry: SavedReading = {
        id: `ist-q-${Date.now()}`,
        contentKey,
        type: 'istikhara',
        title: `سوره ${quranResult.surahName} — ${quranResult.rulingLabel}`,
        excerpt: quranResult.translation,
        interpretation: quranResult.generalMeaning,
        guidance: quranResult.cautionNote,
        intention: intentions.istikhara.trim(),
        category: istikharaCategory,
        omen: quranResult.rulingLabel,
        rulingGroup: getIstikharaRulingGroup(quranResult.ruling),
        reference: `${quranResult.ayahLabel} · ص ${quranResult.pageNumber.toLocaleString('fa-IR')}`,
        createdAt: new Date().toISOString(),
        favorite: false,
        istikharaMethod: 'quran',
        arabicText: quranResult.arabicText,
        translation: quranResult.translation,
      };
      setHistory((prev) => [entry, ...prev]);
      return;
    }

    if (istikharaMethod === 'tasbih' && tasbihResult) {
      const contentKey = `istikhara:tasbih:${tasbihResult.id}`;
      if (savedContentKeys.has(contentKey)) return;

      const entry: SavedReading = {
        id: tasbihResult.id,
        contentKey,
        type: 'istikhara',
        title: `تسبیح — ${tasbihResult.rulingLabel}`,
        excerpt: tasbihResult.title,
        interpretation: tasbihResult.meaning,
        guidance: tasbihResult.guidance,
        intention: intentions.istikhara.trim(),
        category: istikharaCategory,
        omen: tasbihResult.rulingLabel,
        rulingGroup: tasbihResult.ruling,
        reference: `باقی‌مانده ${tasbihResult.remainder.toLocaleString('fa-IR')} دانه`,
        createdAt: new Date().toISOString(),
        favorite: false,
        istikharaMethod: 'tasbih',
      };
      setHistory((prev) => [entry, ...prev]);
    }
  };

  const handleNewIntention = () => {
    if (currentView === 'hafez') {
      updateIntention('hafez', '');
      setHafezFortune(null);
      return;
    }
    if (currentView === 'rumi') {
      updateIntention('rumi', '');
      setRumiFortune(null);
      return;
    }
    if (currentView === 'coffee') {
      updateIntention('coffee', '');
      setCoffeeReading(null);
      return;
    }
    if (currentView === 'istikhara') {
      updateIntention('istikhara', '');
      setQuranResult(null);
      setTasbihResult(null);
      setRepeatWarning(false);
      return;
    }
    updateIntention('hafez', '');
    setHafezFortune(null);
    navigate('hafez');
  };

  const handleToggleFavorite = (id: string) => {
    setHistory((prev) =>
      prev.map((item) => (item.id === id ? { ...item, favorite: !item.favorite } : item)),
    );
  };

  const handleUpdateNote = (id: string, note: string) => {
    setHistory((prev) =>
      prev.map((item) => (item.id === id ? { ...item, note } : item)),
    );
  };

  const handleDeleteReading = (id: string) => {
    setHistory((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearHistory = () => {
    setHistory([]);
  };

  const isIstikharaSaved =
    istikharaMethod === 'quran' && quranResult
      ? savedContentKeys.has(`istikhara:quran:${quranResult.id}:${intentions.istikhara.trim()}`)
      : istikharaMethod === 'tasbih' && tasbihResult
        ? savedContentKeys.has(`istikhara:tasbih:${tasbihResult.id}`)
        : false;

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF7F2] text-[#1C1917]">
      <Header
        currentView={currentView}
        historyCount={history.length}
        onNavigate={navigate}
        onNewIntention={handleNewIntention}
      />

      <main className="flex-1">
        {currentView === 'home' ? (
          <HomeView recentReadings={history} onNavigate={navigate} />
        ) : null}

        {currentView === 'hafez' ? (
          <PoemView
            poet="hafez"
            title="فال حافظ"
            subtitle="خواجه شمس‌الدین محمد حافظ شیرازی را با دلی آرام بخوانید. نیت خود را مرور کنید و دیوان را بگشایید تا غزل، واژه‌نامه و تعبیر آن نمایان شود."
            imagePath={hafezGardensImg}
            imageAlt="حیاط و حوض لاجوردی معماری سنتی شیراز در نور طلایی عصر"
            imageCaption="الهام‌گرفته از فضای باغ‌ها و ایوان‌های شیراز"
            ritualNote="ای حافظ شیرازی، تو محرم هر رازی"
            fortunes={HAFEZ_FORTUNES}
            activeFortune={hafezFortune}
            intention={intentions.hafez}
            isSaved={hafezFortune ? savedContentKeys.has(`hafez:${hafezFortune.id}`) : false}
            onIntentionChange={(val) => updateIntention('hafez', val)}
            onDraw={handleDrawHafez}
            onSave={() => hafezFortune && handleSavePoem(hafezFortune)}
          />
        ) : null}

        {currentView === 'rumi' ? (
          <PoemView
            poet="rumi"
            title="فال مولانا"
            subtitle="از دیوان شمس و مثنوی معنوی، ابیاتی الهام‌بخش همراه با واژه‌نامه و تعبیر کاربردی برای تأمل در مسیر زندگی."
            imagePath={rumiLanternImg}
            imageAlt="فانوس برنجی سنتی روشن در طاق‌نمای سنگی رو به آسمان گرگ‌ومیش"
            imageCaption="نور فانوس بر دیواره خشتی؛ خلوت تفکر و شعر"
            ritualNote="هرچه در خاطر تو می‌گذرد، در کلام شمس بازتاب می‌یابد"
            fortunes={RUMI_FORTUNES}
            activeFortune={rumiFortune}
            intention={intentions.rumi}
            isSaved={rumiFortune ? savedContentKeys.has(`rumi:${rumiFortune.id}`) : false}
            onIntentionChange={(val) => updateIntention('rumi', val)}
            onDraw={handleDrawRumi}
            onSave={() => rumiFortune && handleSavePoem(rumiFortune)}
          />
        ) : null}

        {currentView === 'coffee' ? (
          <CoffeeView
            reading={coffeeReading}
            intention={intentions.coffee}
            isSaved={coffeeReading ? savedContentKeys.has(`coffee:${coffeeReading.id}`) : false}
            isTurning={isCoffeeTurning}
            onIntentionChange={(val) => updateIntention('coffee', val)}
            onDraw={handleDrawCoffee}
            onSave={handleSaveCoffee}
          />
        ) : null}

        {currentView === 'istikhara' ? (
          <IstikharaView
            method={istikharaMethod}
            intention={intentions.istikhara}
            category={istikharaCategory}
            quranResult={quranResult}
            tasbihResult={tasbihResult}
            isTasbihAnimating={isTasbihAnimating}
            isSaved={isIstikharaSaved}
            repeatWarning={repeatWarning}
            totalEntries={ISTIKHARA_ENTRIES.length}
            onMethodChange={setIstikharaMethod}
            onIntentionChange={(val) => updateIntention('istikhara', val)}
            onCategoryChange={setIstikharaCategory}
            onDrawQuran={handleDrawQuranIstikhara}
            onDrawTasbih={handleDrawTasbihIstikhara}
            onSave={handleSaveIstikhara}
          />
        ) : null}

        {currentView === 'history' ? (
          <HistoryView
            readings={history}
            onToggleFavorite={handleToggleFavorite}
            onUpdateNote={handleUpdateNote}
            onDelete={handleDeleteReading}
            onClearAll={handleClearHistory}
            onNavigate={navigate}
          />
        ) : null}
      </main>

      <footer className="border-t border-[#DDD4C6] bg-[#FAF7F2]">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-6 py-8 text-xs text-[#57534E]">
          <p className="font-poetry text-base font-bold text-[#1C1917]">فالگیری</p>
          <p className="max-w-xl leading-6">
            بخش‌های حافظ، مولانا و قهوه جنبه ادبی و فرهنگی دارند؛ بخش استخاره با نگاهی مستقل و محترمانه طراحی شده و جایگزین عقل و مشورت نیست.
          </p>
          <button
            type="button"
            onClick={() => navigate('history')}
            className="text-[#1B3B6F] hover:text-[#12294D]"
          >
            تاریخچه و یادداشت‌ها
          </button>
        </div>
      </footer>
    </div>
  );
}

export default App;
