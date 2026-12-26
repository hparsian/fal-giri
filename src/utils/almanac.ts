export interface MoonPhaseInfo {
  phaseIndex: number; // 0..7
  nameFa: string;
  nameEn: string;
  illumination: number; // 0..100
  ageDays: number;
  emojiSymbol: string;
  guidanceFa: string;
  guidanceEn: string;
}

const SYNODIC_MONTH = 29.53058867;
// Known New Moon reference: 2000-01-06 18:14 UTC
const KNOWN_NEW_MOON_MS = Date.UTC(2000, 0, 6, 18, 14, 0);

const PHASES = [
  {
    nameFa: 'ماه نو (محاق)',
    nameEn: 'New Moon',
    emojiSymbol: '🌑',
    guidanceFa: 'زمان آغاز آگاهانه، نیت تازه و کاشتن نخستین ایده.',
    guidanceEn: 'A quiet threshold for fresh intentions and small beginnings.',
  },
  {
    nameFa: 'هلال افزاینده',
    nameEn: 'Waxing Crescent',
    emojiSymbol: '🌒',
    guidanceFa: 'انرژی برای گام‌های اولیه و یادگیری مهارت تازه مناسب است.',
    guidanceEn: 'Favorable for initial momentum and curious exploration.',
  },
  {
    nameFa: 'تربیع اول',
    nameEn: 'First Quarter',
    emojiSymbol: '🌓',
    guidanceFa: 'وقت تصمیم‌گیری عملی و عبور آرام از تردیدهای اولیه.',
    guidanceEn: 'Time for practical choices and steady follow-through.',
  },
  {
    nameFa: 'کوژماه افزاینده',
    nameEn: 'Waxing Gibbous',
    emojiSymbol: '🌔',
    guidanceFa: 'برنامه‌ها را صیقل دهید و جزئیات مهم را بازبینی کنید.',
    guidanceEn: 'Refine your work and polish the finer details.',
  },
  {
    nameFa: 'ماه کامل (بدر)',
    nameEn: 'Full Moon',
    emojiSymbol: '🌕',
    guidanceFa: 'اوج روشنی و جمع‌بندی؛ احساسات و دستاوردها واضح‌تر دیده می‌شوند.',
    guidanceEn: 'Peak clarity for celebrating progress and noticing feelings.',
  },
  {
    nameFa: 'کوژماه کاهنده',
    nameEn: 'Waning Gibbous',
    emojiSymbol: '🌖',
    guidanceFa: 'قدردانی، به اشتراک گذاشتن تجربه و سبک کردن ذهن.',
    guidanceEn: 'Share insights, show gratitude, and lighten mental load.',
  },
  {
    nameFa: 'تربیع دوم',
    nameEn: 'Last Quarter',
    emojiSymbol: '🌗',
    guidanceFa: 'بستن پرونده‌های ناتمام و رها کردن عادت‌های فرساینده.',
    guidanceEn: 'Release outdated habits and wrap up loose ends.',
  },
  {
    nameFa: 'هلال کاهنده',
    nameEn: 'Waning Crescent',
    emojiSymbol: '🌘',
    guidanceFa: 'استراحت، سکوت کوتاه و آماده‌شدن برای فصل تازه‌ای از کار.',
    guidanceEn: 'Rest, reflect calmly, and prepare for a new cycle.',
  },
];

export function getMoonPhase(date: Date = new Date()): MoonPhaseInfo {
  const daysSinceRef = (date.getTime() - KNOWN_NEW_MOON_MS) / 86_400_000;
  const ageDays = ((daysSinceRef % SYNODIC_MONTH) + SYNODIC_MONTH) % SYNODIC_MONTH;
  const cycleFraction = ageDays / SYNODIC_MONTH;
  const illumination = Math.round(((1 - Math.cos(cycleFraction * 2 * Math.PI)) / 2) * 100);
  const phaseIndex = Math.floor((cycleFraction * 8 + 0.5) % 8);
  const info = PHASES[phaseIndex];

  return {
    phaseIndex,
    nameFa: info.nameFa,
    nameEn: info.nameEn,
    illumination,
    ageDays: Math.round(ageDays * 10) / 10,
    emojiSymbol: info.emojiSymbol,
    guidanceFa: info.guidanceFa,
    guidanceEn: info.guidanceEn,
  };
}

export function getDailySeedIndex(length: number, offset = 0): number {
  if (length <= 0) return 0;
  const now = new Date();
  const key = now.getFullYear() * 10000 + (now.getMonth() + 1) * 100 + now.getDate() + offset;
  // Deterministic simple hash for today's card/verse
  const hash = Math.abs(Math.sin(key * 12.9898) * 43758.5453);
  return Math.floor(hash) % length;
}

export function getPersianDateLabel(date: Date = new Date()): string {
  try {
    return new Intl.DateTimeFormat('fa-IR-u-ca-persian', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(date);
  } catch {
    return new Intl.DateTimeFormat('fa-IR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(date);
  }
}

export function getGregorianDateLabel(date: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}
