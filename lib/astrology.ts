import { ELEMENTS, zodiacSigns, type ZodiacSign } from "@/lib/data/astrology";
import { hashString, mulberry32, toFa } from "@/lib/utils";

export type FortuneAspect = { label: string; score: number; text: string };

export type FortuneReading = {
  sign: ZodiacSign;
  period: "daily" | "weekly" | "monthly";
  label: string;
  dateLabel: string;
  headline: string;
  overall: number;
  aspects: FortuneAspect[];
  luckyNumber: number;
  luckyColor: string;
  advice: string;
  isEntertainment: true;
};

const DAILY_POOLS: Record<string, string[]> = {
  love: [
    "گفت‌وگویی صمیمانه می‌تواند فاصله‌ها را کم کند؛ به جای حدس زدن، بپرس.",
    "یک پیام کوتاه یا تماس ساده امروز حال دل را بهتر می‌کند.",
    "به نیازهای عاطفی خودت هم به اندازه‌ی دیگران توجه کن.",
    "صبر و شنیدن فعال، امروز بیشتر از هر حرف قشنگی اثر دارد.",
    "اگر دلخوری کهنه‌ای هست، زمان مناسبی برای آرام‌کردن آن است.",
    "لحظه‌های ساده در کنار آدم‌های محبوب را از دست نده.",
  ],
  career: [
    "کارهای مهم را اول صبح انجام بده؛ تمرکزت در نیمه‌ی اول بهتر است.",
    "یادداشت کردن ایده‌ها امروز به تو کمک می‌کند چیزی را از دست ندهی.",
    "یک قدم کوچک در پروژه‌ای که عقب افتاده، حس پیشرفت می‌سازد.",
    "از پرسیدن سؤال روشن‌ساز در جلسه‌ها نترس.",
    "کمی نظم در میز کار، ذهن را هم مرتب می‌کند.",
    "همکاری با کسی که با تو مکمل است، کار را سریع‌تر پیش می‌برد.",
  ],
  money: [
    "خرج‌های کوچک امروز را مرور کن؛ همین مرور به بودجه کمک می‌کند.",
    "برای خرید بزرگ کمی صبر کن؛ فردا دید روشن‌تری خواهی داشت.",
    "یک پس‌انداز کوچک اما پیوسته، بهتر از تصمیم‌های ناگهانی است.",
    "قرارداد یا توافق مالی را با دقت و بدون عجله بخوان.",
    "به جای مقایسه، به منابع و نیازهای واقعی خودت نگاه کن.",
    "کمک گرفتن از یک فرد باتجربه در تصمیم مالی عاقلانه است.",
  ],
  mood: [
    "چند دقیقه پیاده‌روی در هوای آزاد می‌تواند انرژی‌ات را تازه کند.",
    "امروز آب بیشتری بنوش و به خواب کافی اهمیت بده.",
    "نفس عمیق و چند دقیقه سکوت، ذهن را آرام می‌کند.",
    "از قضاوت عجولانه درباره‌ی خودت دست بردار؛ تو در حال تلاشی.",
    "یک کار کوچک را که مدت‌ها عقب انداخته‌ای امروز انجام بده.",
    "با کسی که حالت را خوب می‌کند یک تماس کوتاه بگیر.",
  ],
};

const HEADLINES = [
  "امروز روز برداشتن قدم‌های کوچک اما استوار است.",
  "نور تازه‌ای در گوشه‌ای از روزت پیدا می‌شود.",
  "صبوری امروز، فردا نتیجه‌ی شیرینی می‌دهد.",
  "به حس درونی‌ات گوش بده، اما تصمیم را با فکر بگیر.",
  "روزی مناسب برای مرتب کردن اولویت‌ها و رها کردن شتاب.",
  "گفت‌وگویی که امروز شروع کنی، مسیر تازه‌ای باز می‌کند.",
  "به آنچه داری نگاه کن؛ قدردانی، انرژی تازه می‌آورد.",
  "لبخند و مهربانی امروز، پلی به سوی روزهای بهتر است.",
];

const ADVICE = [
  "امروز را با یک نیت روشن شروع کن و برای خودت یک قدم کوچک مشخص کن.",
  "به جای نگرانی درباره‌ی آینده، روی کار امروز تمرکز کن.",
  "به احساس دیگران گوش بده و به احساس خودت هم احترام بگذار.",
  "کمی آهسته‌تر و با دقت بیشتر تصمیم بگیر؛ عجله لازم نیست.",
  "انرژی‌ات را میان کارها تقسیم نکن؛ یکی را کامل کن.",
  "از مقایسه‌ی خودت با دیگران دست بردار و مسیر خودت را ببین.",
];

function periodSeed(sign: ZodiacSign, period: string, dateKey: string): number {
  return hashString(`${sign.slug}|${period}|${dateKey}`);
}

function scoreFor(rng: () => number): number {
  return 2 + Math.floor(rng() * 4); // 2..5
}

function stars(score: number): string {
  return "★".repeat(score) + "☆".repeat(5 - score);
}

export function buildFortune(
  sign: ZodiacSign,
  period: "daily" | "weekly" | "monthly",
  dateKey: string,
  dateLabel: string
): FortuneReading {
  const seed = periodSeed(sign, period, period === "daily" ? dateKey : dateKey.slice(0, 7));
  const rng = mulberry32(seed);

  const pick = (pool: string[]) => pool[Math.floor(rng() * pool.length)];
  const scores = {
    "روابط عاطفی": scoreFor(rng),
    "کار و تلاش": scoreFor(rng),
    "مال و امور مالی": scoreFor(rng),
    "انرژی و حال درونی": scoreFor(rng),
  };
  const overall = Math.round(
    (scores["روابط عاطفی"] + scores["کار و تلاش"] + scores["مال و امور مالی"] + scores["انرژی و حال درونی"]) / 4
  );

  const aspects: FortuneAspect[] = [
    { label: "روابط عاطفی", score: scores["روابط عاطفی"], text: pick(DAILY_POOLS.love) },
    { label: "کار و تلاش", score: scores["کار و تلاش"], text: pick(DAILY_POOLS.career) },
    { label: "مال و امور مالی", score: scores["مال و امور مالی"], text: pick(DAILY_POOLS.money) },
    { label: "انرژی و حال درونی", score: scores["انرژی و حال درونی"], text: pick(DAILY_POOLS.mood) },
  ];

  const headline =
    period === "daily"
      ? `${sign.name}؛ ${pick(HEADLINES)}`
      : period === "weekly"
        ? `هفته‌ی ${sign.name}؛ ${pick(HEADLINES)}`
        : `ماه ${sign.name}؛ ${pick(HEADLINES)}`;

  const luckyNumber = 1 + Math.floor(rng() * 49);
  const colors = ["فیروزه‌ای", "طلایی", "سبز", "آبی", "بنفش", "نارنجی", "صورتی", "سفید", "قرمز", "نقره‌ای"];
  const luckyColor = colors[Math.floor(rng() * colors.length)];

  return {
    sign,
    period,
    label: period === "daily" ? "طالع روزانه" : period === "weekly" ? "طالع هفتگی" : "طالع ماهانه",
    dateLabel,
    headline,
    overall,
    aspects,
    luckyNumber,
    luckyColor,
    advice: pick(ADVICE),
    isEntertainment: true,
  };
}

export function elementRelation(a: ZodiacSign, b: ZodiacSign): { score: number; label: string; text: string } {
  const same = a.element === b.element;
  const pair = ELEMENTS[a.element]?.pair === b.element;
  const base = same ? 82 : pair ? 88 : 60;
  const seed = hashString([a.slug, b.slug].sort().join("|"));
  const rng = mulberry32(seed);
  const score = Math.min(96, Math.max(45, base + Math.floor(rng() * 13) - 6));
  const label = same ? "هم‌عنصر" : pair ? "مکمل" : "متفاوت";
  const text = same
    ? `هر دو در عنصر «${a.element}» هستید و زبان مشترکی در نگاه به زندگی دارید. شباهت‌ها به شما کمک می‌کند سریع همدیگر را بفهمید؛ فقط مراقب باشید نقاط ضعف مشترک را تقویت نکنید.`
    : pair
      ? `عنصر «${a.element}» و «${b.element}» مکمل یکدیگرند؛ یکدیگر را کامل می‌کنید. تفاوت‌ها اینجا به جای اصطکاک، می‌تواند به رشد مشترک تبدیل شود.`
      : `عنصر «${a.element}» و «${b.element}» زبان متفاوتی دارند، اما تفاوت‌ها می‌تواند دید شما را وسیع‌تر کند. صبوری، گفت‌وگوی روشن و احترام به تفاوت‌ها کلید رابطه است.`;
  return { score, label, text };
}

export function allSigns() {
  return zodiacSigns;
}

export function formatStars(n: number) {
  return toFa(stars(n));
}
