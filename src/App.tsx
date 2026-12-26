import { useEffect, useMemo, useRef, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { TarotView } from './components/TarotView';
import { PoemView } from './components/PoemView';
import { CoffeeView } from './components/CoffeeView';
import { DreamView } from './components/DreamView';
import { AstrologyView } from './components/AstrologyView';
import { EncyclopediaView } from './components/EncyclopediaView';
import { CountriesView } from './components/CountriesView';
import { IstikharaView } from './components/IstikharaView';
import { AiAssistantView } from './components/AiAssistantView';
import { HistoryView } from './components/HistoryView';
import { PlansView } from './components/PlansView';
import { AdminView } from './components/AdminView';
import { CommandSearchModal } from './components/CommandSearchModal';
import { HAFEZ_FORTUNES } from './data/hafez';
import { RUMI_FORTUNES } from './data/rumi';
import { generateCoffeeReading } from './data/coffee';
import {
  getIstikharaRulingGroup,
  ISTIKHARA_ENTRIES,
  performTasbihIstikhara,
} from './data/istikhara';
import { pickWithoutRecentRepeat } from './utils/random';
import { auth, authFetch, logOut, signInWithGoogle } from './lib/firebase';
import type {
  AppView,
  CoffeeReading,
  IntentionCategory,
  IstikharaEntry,
  IstikharaMethod,
  Lang,
  PoemFortune,
  SavedReading,
  TasbihResult,
} from './types';
import hafezGardensImg from './assets/images/hafez_gardens_shiraz_1798275039047.jpg';
import rumiLanternImg from './assets/images/rumi_lantern_courtyard_1798275039796.jpg';

const STORAGE_KEY = 'fal_giri_history_v1';
const ISTIKHARA_LOG_KEY = 'fal_giri_istikhara_log_v1';
const LANG_STORAGE_KEY = 'falgir_lang_v1';

const VALID_VIEWS: AppView[] = [
  'home',
  'tarot',
  'hafez',
  'rumi',
  'coffee',
  'dreams',
  'astrology',
  'encyclopedia',
  'countries',
  'istikhara',
  'ai',
  'history',
  'plans',
  'admin',
];

const VIEW_META: Record<AppView, { titleFa: string; titleEn: string; descFa: string; descEn: string }> = {
  home: {
    titleFa: 'FALGIR | فالگیر — دنیای رازها، نمادها و سرنوشت',
    titleEn: 'FALGIR — Sanctuary of Symbols, Folklore & Divination',
    descFa: 'پلتفرم جامع فالگیر: تاروت کامل ۷۸ کارتی، فال قهوه، ۳۶ غزل حافظ، مولانا، ۶۴ نماد تعبیر خواب، سازگاری دو نفر، دانشنامه ۲۴ مقاله‌ای، ۲۰ کشور جهان و ۳۱ آیه استخاره با صوت.',
    descEn: 'Explore the 78-card tarot deck, coffee readings, 36 Hafez ghazals, 64 dream symbols, two-person compatibility, 24 folklore articles, 20 cultures, and Quranic Istikhara with audio.',
  },
  tarot: {
    titleFa: 'تالار تاروت کامل ۷۸ کارتی | فالگیر',
    titleEn: 'Full 78-Card Tarot Hall | FALGIR',
    descFa: 'تاروت کبیر و صغیر کامل با ۷۸ کارت مصور، ۶ چیدمان شامل چهارراه تصمیم، افکت صوتی و کارت استوری.',
    descEn: 'Interactive 78-card Major & Minor Arcana tarot with 6 spreads, sound cues, and Story PNG export.',
  },
  hafez: {
    titleFa: 'فال حافظ شیرازی — ۳۶ غزل با تفسیر و خوانش | فالگیر',
    titleEn: 'Hafez Divination — 36 Selected Ghazals | FALGIR',
    descFa: 'گرفتن فال حافظ با ۳۶ غزل منتخب، واژه‌نامه ابیات، تفسیر موضوعی و دانلود کارت استوری و پست.',
    descEn: 'Draw reflective readings from 36 curated Hafez ghazals with glossary and shareable Story cards.',
  },
  rumi: {
    titleFa: 'فال مولانا و دیوان شمس | فالگیر',
    titleEn: 'Rumi Divination & Selections | FALGIR',
    descFa: 'گزیده ۱۸ شعر الهام‌بخش از دیوان شمس و مثنوی معنوی همراه با تعبیر و کارت اشتراک.',
    descEn: 'Curated Rumi selections from Divan-e Shams and Masnavi with commentary and share cards.',
  },
  coffee: {
    titleFa: 'فال قهوه و فرهنگ ۲۰ نماد | فالگیر',
    titleEn: 'Coffee Cup Reading & 20 Symbols | FALGIR',
    descFa: 'خوانش سه جایگاه فنجان قهوه با افکت صوتی، فرهنگ ۲۰ نماد سنتی و کارت استوری اینستاگرام.',
    descEn: 'Three-zone coffee cup reading with 20 traditional symbols and Story PNG export.',
  },
  dreams: {
    titleFa: 'تعبیر خواب جامع — ۶۴ نماد سه‌زاویه | فالگیر',
    titleEn: 'Dream Dictionary — 64 Cultural Symbols | FALGIR',
    descFa: 'جست‌وجوی آنی در ۶۴ نماد پرتکرار تعبیر خواب از سه زاویه سنتی، روان‌شناختی و مقایسه‌ای جهان.',
    descEn: 'Search 64 dream symbols across traditional, psychological, and cross-cultural folklore perspectives.',
  },
  astrology: {
    titleFa: 'طالع‌بینی، ابجد، سازگاری دو نفر و کف‌بینی | فالگیر',
    titleEn: 'Astrology, Abjad, Compatibility & Palmistry | FALGIR',
    descFa: 'گردونه فلکی، محاسبه‌گر ابجد کبیر، سازگاری نمادین دو نفر (نام + ماه تولد) و کف‌بینی ۷‌خط تعاملی.',
    descEn: 'Interactive zodiac wheel, Abjad calculator, two-person compatibility with Story cards, and palmistry.',
  },
  encyclopedia: {
    titleFa: 'دانشنامه خرافات و باورهای عامیانه — ۲۴ مقاله | فالگیر',
    titleEn: 'Folklore & Superstitions Encyclopedia | FALGIR',
    descFa: '۲۴ مقاله پژوهشی درباره چشم‌زخم، خوش‌شانسی و بدشانسی، نمادهای محافظتی و افسانه‌های تاریخی.',
    descEn: '24 researched cultural articles on the evil eye, luck superstitions, talismans, and legends.',
  },
  countries: {
    titleFa: 'اطلس باورهای ۲۰ کشور جهان | فالگیر',
    titleEn: 'World Folklore Atlas — 20 Countries | FALGIR',
    descFa: 'مقایسه باورها، نمادهای خوش‌یمن و آیین‌های سنتی در ۲۰ کشور از ایران و ژاپن تا یونان و مصر.',
    descEn: 'Compare folk beliefs, lucky charms, and traditions across 20 countries worldwide.',
  },
  istikhara: {
    titleFa: 'استخاره با قرآن کریم و تسبیح (۳۱ آیه + صوت) | فالگیر',
    titleEn: 'Quranic Istikhara & Tasbih | FALGIR',
    descFa: 'بخش مستقل و آرام استخاره شامل ۳۱ آیه مستند مصحف با تلاوت صوتی، مرور آیات، تسبیح دستی و کارت استوری.',
    descEn: 'Independent serene Istikhara section with 31 Quranic passages, recitation audio, mushaf browser, and manual Tasbih.',
  },
  ai: {
    titleFa: 'راهنمای هوشمند فالگیر (FALGIR AI)',
    titleEn: 'FALGIR AI Cultural Guide',
    descFa: 'پرسش‌وپاسخ هوشمند درباره نمادها، خواب‌ها و تاریخچه باورهای عامیانه.',
    descEn: 'Conversational cultural guide for symbols, dreams, and world folklore.',
  },
  history: {
    titleFa: 'آرشیو و تاریخچه شخصی | فالگیر',
    titleEn: 'Saved Readings Archive | FALGIR',
    descFa: 'مدیریت فال‌ها، یادداشت‌های شخصی و خواب‌های ذخیره‌شده.',
    descEn: 'Manage saved readings, favorites, and personal notes.',
  },
  plans: {
    titleFa: 'پلن‌ها و امکانات ویژه | فالگیر',
    titleEn: 'Plans & Transparent Roadmap | FALGIR',
    descFa: 'معرفی شفاف امکانات رایگان و پلن‌های آتی فالگیر بدون پرداخت ساختگی.',
    descEn: 'Transparent overview of free access and planned future tiers.',
  },
  admin: {
    titleFa: 'پنل مدیریت | فالگیر',
    titleEn: 'Admin Console | FALGIR',
    descFa: 'مدیریت محتوا و تنظیمات پلتفرم فالگیر.',
    descEn: 'Manage content and catalog records for FALGIR.',
  },
};

function parseRouteView(): AppView {
  const pathSegment = window.location.pathname.replace(/^\/+|\/+$/g, '').split('/')[0] as AppView;
  if (pathSegment && VALID_VIEWS.includes(pathSegment)) return pathSegment;
  const hash = window.location.hash.replace(/^#\/?/, '').split('/')[0].trim() as AppView;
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

function loadLang(): Lang {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    return saved === 'en' ? 'en' : 'fa';
  } catch {
    return 'fa';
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
  const [currentView, setCurrentView] = useState<AppView>(() => parseRouteView());
  const [lang, setLang] = useState<Lang>(() => loadLang());
  const [user, setUser] = useState<User | null>(null);
  const [authNotice, setAuthNotice] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);

  const [intentions, setIntentions] = useState<Record<'hafez' | 'rumi' | 'coffee' | 'istikhara', string>>({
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
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // ignore
    }
  }, [lang]);

  useEffect(() => {
    const meta = VIEW_META[currentView] ?? VIEW_META.home;
    document.title = lang === 'fa' ? meta.titleFa : meta.titleEn;
    const descContent = lang === 'fa' ? meta.descFa : meta.descEn;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) descTag.setAttribute('content', descContent);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', document.title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', descContent);
  }, [currentView, lang]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      if (!nextUser) return;
      try {
        // Ensure user record exists in PostgreSQL and pull synced readings
        await authFetch('/api/auth/me');
        const res = await authFetch('/api/readings');
        if (!res.ok) return;
        const data = (await res.json()) as {
          readings?: Array<{
            id: number;
            contentKey: string;
            type: SavedReading['type'];
            title: string;
            excerpt: string;
            interpretation: string;
            guidance: string;
            intention: string;
            omen: string;
            reference: string;
            favorite: boolean;
            note: string;
            createdAt: string;
            payload?: Record<string, unknown>;
          }>;
        };
        if (Array.isArray(data.readings) && data.readings.length > 0) {
          const remote: SavedReading[] = data.readings.map((r) => ({
            id: String(r.id),
            contentKey: r.contentKey,
            type: r.type,
            title: r.title,
            excerpt: r.excerpt,
            interpretation: r.interpretation,
            guidance: r.guidance,
            intention: r.intention,
            omen: r.omen,
            reference: r.reference,
            favorite: r.favorite,
            note: r.note || undefined,
            createdAt: r.createdAt,
            payload: r.payload,
          }));
          setHistory((prev) => {
            const seen = new Set(remote.map((x) => x.contentKey));
            const localOnly = prev.filter((item) => !seen.has(item.contentKey));
            return [...remote, ...localOnly];
          });
        }
      } catch {
        // Keep local experience resilient if DB sync fails transiently
      }
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const onRouteChange = () => setCurrentView(parseRouteView());
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('popstate', onRouteChange);
    window.addEventListener('hashchange', onRouteChange);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('popstate', onRouteChange);
      window.removeEventListener('hashchange', onRouteChange);
      window.removeEventListener('keydown', onKeyDown);
    };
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
      // Ignore
    }
  }, [istikharaLog]);

  const savedContentKeys = useMemo(
    () => new Set(history.map((item) => item.contentKey)),
    [history],
  );

  const navigate = (view: AppView) => {
    setCurrentView(view);
    const nextPath = view === 'home' ? '/' : `/${view}`;
    if (window.location.pathname !== nextPath || window.location.hash) {
      window.history.pushState({ view }, '', nextPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSignIn = async () => {
    setAuthNotice(null);
    try {
      await signInWithGoogle();
    } catch {
      setAuthNotice(
        lang === 'fa'
          ? 'ورود با Google تکمیل نشد. لطفاً دوباره امتحان کنید یا پنجره ورود را مجاز نمایید.'
          : 'Google sign-in did not complete. Please allow the popup and try again.',
      );
      window.setTimeout(() => setAuthNotice(null), 5000);
    }
  };

  const handleSignOut = async () => {
    try {
      await logOut();
    } catch {
      // ignore
    }
  };

  const persistReading = (entry: SavedReading) => {
    if (savedContentKeys.has(entry.contentKey)) return;
    setHistory((prev) => [entry, ...prev]);

    if (user) {
      void authFetch('/api/readings', {
        method: 'POST',
        body: JSON.stringify({
          contentKey: entry.contentKey,
          type: entry.type,
          title: entry.title,
          excerpt: entry.excerpt,
          interpretation: entry.interpretation,
          guidance: entry.guidance,
          intention: entry.intention,
          omen: entry.omen,
          reference: entry.reference,
          payload: entry.payload ?? {},
        }),
      }).catch(() => {
        // Local copy already saved
      });
    }
  };

  const updateIntention = (type: 'hafez' | 'rumi' | 'coffee' | 'istikhara', value: string) => {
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
    const entry: SavedReading = {
      id: `${fortune.poet}-${Date.now()}`,
      contentKey: `${fortune.poet}:${fortune.id}`,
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
    persistReading(entry);
  };

  const handleSaveCoffee = () => {
    if (!coffeeReading) return;
    const entry: SavedReading = {
      id: coffeeReading.id,
      contentKey: `coffee:${coffeeReading.id}`,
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
    persistReading(entry);
  };

  const handleSaveIstikhara = () => {
    if (istikharaMethod === 'quran' && quranResult) {
      persistReading({
        id: `ist-q-${Date.now()}`,
        contentKey: `istikhara:quran:${quranResult.id}:${intentions.istikhara.trim()}`,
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
      });
      return;
    }

    if (istikharaMethod === 'tasbih' && tasbihResult) {
      persistReading({
        id: tasbihResult.id,
        contentKey: `istikhara:tasbih:${tasbihResult.id}`,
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
      });
    }
  };

  const handleToggleFavorite = (id: string) => {
    const target = history.find((i) => i.id === id);
    const nextFav = target ? !target.favorite : false;
    setHistory((prev) =>
      prev.map((item) => (item.id === id ? { ...item, favorite: nextFav } : item)),
    );
    if (user && /^\d+$/.test(id)) {
      void authFetch(`/api/readings/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ favorite: nextFav }),
      }).catch(() => {});
    }
  };

  const handleUpdateNote = (id: string, note: string) => {
    setHistory((prev) =>
      prev.map((item) => (item.id === id ? { ...item, note } : item)),
    );
    if (user && /^\d+$/.test(id)) {
      void authFetch(`/api/readings/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ note }),
      }).catch(() => {});
    }
  };

  const handleDeleteReading = (id: string) => {
    setHistory((prev) => prev.filter((item) => item.id !== id));
    if (user && /^\d+$/.test(id)) {
      void authFetch(`/api/readings/${id}`, { method: 'DELETE' }).catch(() => {});
    }
  };

  const handleClearHistory = () => {
    const numericIds = history.map((i) => i.id).filter((id) => /^\d+$/.test(id));
    setHistory([]);
    if (user) {
      numericIds.forEach((id) => {
        void authFetch(`/api/readings/${id}`, { method: 'DELETE' }).catch(() => {});
      });
    }
  };

  const isIstikharaSaved =
    istikharaMethod === 'quran' && quranResult
      ? savedContentKeys.has(`istikhara:quran:${quranResult.id}:${intentions.istikhara.trim()}`)
      : istikharaMethod === 'tasbih' && tasbihResult
        ? savedContentKeys.has(`istikhara:tasbih:${tasbihResult.id}`)
        : false;

  const isFa = lang === 'fa';

  return (
    <div className="flex min-h-screen flex-col bg-[#080D1A] text-[#F5EFE4]">
      <Header
        currentView={currentView}
        lang={lang}
        historyCount={history.length}
        user={user}
        onNavigate={navigate}
        onOpenSearch={() => setSearchOpen(true)}
        onToggleLang={() => setLang((prev) => (prev === 'fa' ? 'en' : 'fa'))}
        onSignIn={() => void handleSignIn()}
        onSignOut={() => void handleSignOut()}
      />

      <CommandSearchModal
        open={searchOpen}
        lang={lang}
        onClose={() => setSearchOpen(false)}
        onNavigate={navigate}
      />

      {authNotice ? (
        <div className="border-b border-[#B45309]/30 bg-[#FEF3C7] px-6 py-2.5 text-center text-xs text-[#78350F]">
          {authNotice}
        </div>
      ) : null}

      <main className="flex-1">
        {currentView === 'home' ? (
          <HomeView
            lang={lang}
            recentReadings={history}
            onNavigate={navigate}
            onOpenSearch={() => setSearchOpen(true)}
          />
        ) : null}

        {currentView === 'tarot' ? (
          <TarotView
            lang={lang}
            savedContentKeys={savedContentKeys}
            onSaveReading={persistReading}
          />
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

        {currentView === 'dreams' ? (
          <DreamView
            lang={lang}
            savedContentKeys={savedContentKeys}
            onSaveReading={persistReading}
          />
        ) : null}

        {currentView === 'astrology' ? <AstrologyView lang={lang} /> : null}

        {currentView === 'encyclopedia' ? <EncyclopediaView lang={lang} /> : null}

        {currentView === 'countries' ? <CountriesView lang={lang} /> : null}

        {currentView === 'istikhara' ? (
          <div className="bg-[#F2F7F4] text-[#20283A]">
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
          </div>
        ) : null}

        {currentView === 'ai' ? <AiAssistantView lang={lang} /> : null}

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

        {currentView === 'plans' ? <PlansView lang={lang} /> : null}

        {currentView === 'admin' ? (
          <AdminView lang={lang} user={user} onSignIn={() => void handleSignIn()} />
        ) : null}
      </main>

      <footer className="border-t border-[#D6B36A]/25 bg-[#10182B] text-[#F6F3ED]/80">
        <div className="mx-auto grid max-w-[1200px] gap-8 px-6 py-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-poetry text-2xl font-bold text-[#F0DCA7]">
              {isFa ? 'فالگیر | FALGIR' : 'FALGIR | فالگیر'}
            </p>
            <p className="mt-3 max-w-md text-xs leading-7 text-[#F6F3ED]/70">
              {isFa
                ? 'تمامی بخش‌های فال، تعبیر خواب، طالع‌بینی و دانشنامه خرافات جنبه فرهنگی، تاریخی و سرگرمی دارند و ادعای پیش‌بینی قطعی یا توصیه پزشکی ندارند. بخش استخاره با نگاهی مستقل و محترمانه جدا شده است.'
                : 'Fortunes, dream entries, astrology, and folklore articles are cultural and reflective, never fixed predictions or medical advice. Istikhara is kept strictly separate.'}
            </p>
          </div>
          <div className="flex flex-wrap gap-x-8 gap-y-3 text-xs md:col-span-7 md:justify-end">
            <button type="button" onClick={() => navigate('tarot')} className="hover:text-[#F0DCA7]">
              {isFa ? 'تاروت' : 'Tarot'}
            </button>
            <button type="button" onClick={() => navigate('coffee')} className="hover:text-[#F0DCA7]">
              {isFa ? 'فال قهوه' : 'Coffee'}
            </button>
            <button type="button" onClick={() => navigate('dreams')} className="hover:text-[#F0DCA7]">
              {isFa ? 'تعبیر خواب' : 'Dreams'}
            </button>
            <button type="button" onClick={() => navigate('encyclopedia')} className="hover:text-[#F0DCA7]">
              {isFa ? 'دانشنامه' : 'Encyclopedia'}
            </button>
            <button type="button" onClick={() => navigate('countries')} className="hover:text-[#F0DCA7]">
              {isFa ? '۲۰ کشور جهان' : 'World Folklore'}
            </button>
            <button type="button" onClick={() => navigate('istikhara')} className="hover:text-[#6EE7B7]">
              {isFa ? 'استخاره' : 'Istikhara'}
            </button>
            <button type="button" onClick={() => navigate('plans')} className="hover:text-[#F0DCA7]">
              {isFa ? 'پلن‌ها' : 'Plans'}
            </button>
            <button type="button" onClick={() => navigate('history')} className="hover:text-[#F0DCA7]">
              {isFa ? 'تاریخچه' : 'History'}
            </button>
            <button type="button" onClick={() => navigate('admin')} className="hover:text-[#F0DCA7]">
              {isFa ? 'پنل مدیریت' : 'Admin'}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
