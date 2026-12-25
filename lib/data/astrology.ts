export type ZodiacSign = {
  slug: string;
  name: string;
  nameEn: string;
  glyph: string;
  symbol: string;
  element: "آتش" | "خاک" | "باد" | "آب";
  quality: "کاردینال" | "ثابت" | "تغییرپذیر";
  planet: string;
  dates: string;
  start: [number, number];
  end: [number, number];
  traits: string[];
  description: string;
  strengths: string[];
  challenge: string;
  luckyNumber: number;
  luckyDay: string;
  luckyColor: string;
  compatible: string[];
};

export const zodiacSigns: ZodiacSign[] = [
  {
    slug: "aries",
    name: "حمل",
    nameEn: "Aries",
    glyph: "♈",
    symbol: "🔥",
    element: "آتش",
    quality: "کاردینال",
    planet: "مریخ",
    dates: "۲۱ مارس تا ۱۹ آوریل",
    start: [3, 21],
    end: [4, 19],
    traits: ["پرانرژی", "پیشگام", "راست‌گو", "شجاع"],
    description:
      "حمل نخستین برج دایره‌ی زودیاک و نماد آغاز و حرکت است. افراد این برج معمولاً سریع تصمیم می‌گیرند، از چالش لذت می‌برند و دوست دارند کارها را خودشان شروع کنند.",
    strengths: ["شجاعت", "انگیزه‌ی بالا", "صراحت"],
    challenge: "شکیبایی بیشتر و توجه به احساس دیگران",
    luckyNumber: 9,
    luckyDay: "سه‌شنبه",
    luckyColor: "قرمز",
    compatible: ["leo", "sagittarius", "gemini"],
  },
  {
    slug: "taurus",
    name: "ثور",
    nameEn: "Taurus",
    glyph: "♉",
    symbol: "🌿",
    element: "خاک",
    quality: "ثابت",
    planet: "زهره",
    dates: "۲۰ آوریل تا ۲۰ مه",
    start: [4, 20],
    end: [5, 20],
    traits: ["صبور", "وفادار", "حسی", "پایدار"],
    description:
      "ثور نماد ثبات، طبیعت و لذت‌های ساده است. افراد این برج به آرامش، امنیت و زیبایی اهمیت می‌دهند و در کارها بردبار و پیوسته‌اند.",
    strengths: ["پایداری", "حس زیبایی", "اعتماد"],
    challenge: "انعطاف در برابر تغییر و رها کردن لجبازی",
    luckyNumber: 6,
    luckyDay: "جمعه",
    luckyColor: "سبز",
    compatible: ["virgo", "capricorn", "cancer"],
  },
  {
    slug: "gemini",
    name: "جوزا",
    nameEn: "Gemini",
    glyph: "♊",
    symbol: "🌬️",
    element: "باد",
    quality: "تغییرپذیر",
    planet: "عطارد",
    dates: "۲۱ مه تا ۲۰ ژوئن",
    start: [5, 21],
    end: [6, 20],
    traits: ["کنجکاو", "خوش‌بیان", "سریع", "اجتماعی"],
    description:
      "جوزا نماد دوگانگی و کنجکاوی است. افراد این برج از یادگیری، گفت‌وگو و تنوع لذت می‌برند و به‌سرعت با موقعیت‌های تازه سازگار می‌شوند.",
    strengths: ["ارتباط مؤثر", "انطباق‌پذیری", "ذهن فعال"],
    challenge: "تمرکز و به پایان رساندن کارها",
    luckyNumber: 5,
    luckyDay: "چهارشنبه",
    luckyColor: "زرد",
    compatible: ["libra", "aquarius", "aries"],
  },
  {
    slug: "cancer",
    name: "سرطان",
    nameEn: "Cancer",
    glyph: "♋",
    symbol: "🌊",
    element: "آب",
    quality: "کاردینال",
    planet: "ماه",
    dates: "۲۱ ژوئن تا ۲۲ ژوئیه",
    start: [6, 21],
    end: [7, 22],
    traits: ["مهربان", "حساس", "خانواده‌دوست", "شهودی"],
    description:
      "سرطان نماد خانه، خانواده و احساسات عمیق است. افراد این برج به آدم‌های نزدیک خود وابستگی عاطفی زیادی دارند و در حمایت از دیگران توانمندند.",
    strengths: ["همدلی", "حافظه‌ی قوی", "مراقبت"],
    challenge: "مدیریت دلخوری‌ها و گفت‌وگوی مستقیم",
    luckyNumber: 2,
    luckyDay: "دوشنبه",
    luckyColor: "نقره‌ای",
    compatible: ["scorpio", "pisces", "taurus"],
  },
  {
    slug: "leo",
    name: "اسد",
    nameEn: "Leo",
    glyph: "♌",
    symbol: "☀️",
    element: "آتش",
    quality: "ثابت",
    planet: "خورشید",
    dates: "۲۳ ژوئیه تا ۲۲ اوت",
    start: [7, 23],
    end: [8, 22],
    traits: ["بخشنده", "بااعتماد", "خلاق", "گرم"],
    description:
      "اسد نماد خورشید و شکوه است. افراد این برج دوست دارند دیده شوند، از دیگران حمایت می‌کنند و در جمع‌ها پرانرژی و گرم‌اند.",
    strengths: ["رهبری", "سخاوت", "جذابیت"],
    challenge: "شنیدن نظر مخالف و پرهیز از خودمحوری",
    luckyNumber: 1,
    luckyDay: "یکشنبه",
    luckyColor: "طلایی",
    compatible: ["aries", "sagittarius", "libra"],
  },
  {
    slug: "virgo",
    name: "سنبله",
    nameEn: "Virgo",
    glyph: "♍",
    symbol: "🌾",
    element: "خاک",
    quality: "تغییرپذیر",
    planet: "عطارد",
    dates: "۲۳ اوت تا ۲۲ سپتامبر",
    start: [8, 23],
    end: [9, 22],
    traits: ["دقیق", "منظم", "یاری‌رسان", "واقع‌بین"],
    description:
      "سنبله نماد دقت، نظم و خدمت است. افراد این برج جزئیات را می‌بینند، برای بهبود کارها تلاش می‌کنند و در عمل به دیگران کمک می‌کنند.",
    strengths: ["تحلیل", "مسئولیت‌پذیری", "نظم"],
    challenge: "کاستن از کمال‌گرایی و مهربانی با خود",
    luckyNumber: 4,
    luckyDay: "چهارشنبه",
    luckyColor: "سبز تیره",
    compatible: ["taurus", "capricorn", "cancer"],
  },
  {
    slug: "libra",
    name: "میزان",
    nameEn: "Libra",
    glyph: "♎",
    symbol: "⚖️",
    element: "باد",
    quality: "کاردینال",
    planet: "زهره",
    dates: "۲۳ سپتامبر تا ۲۲ اکتبر",
    start: [9, 23],
    end: [10, 22],
    traits: ["متعادل", "دیپلمات", "زیباپسند", "عدالت‌خواه"],
    description:
      "میزان نماد ترازو و تعادل است. افراد این برج به صلح، زیبایی و عدالت اهمیت می‌دهند و در ایجاد هماهنگی میان آدم‌ها مهارت دارند.",
    strengths: ["مذاکره", "انصاف", "حس زیبایی"],
    challenge: "تصمیم‌گیری سریع‌تر و پرهیز از تعارف بیش از حد",
    luckyNumber: 7,
    luckyDay: "جمعه",
    luckyColor: "صورتی",
    compatible: ["gemini", "aquarius", "leo"],
  },
  {
    slug: "scorpio",
    name: "عقرب",
    nameEn: "Scorpio",
    glyph: "♏",
    symbol: "🦂",
    element: "آب",
    quality: "ثابت",
    planet: "پلوتو و مریخ",
    dates: "۲۳ اکتبر تا ۲۱ نوامبر",
    start: [10, 23],
    end: [11, 21],
    traits: ["ژرف", "پرشور", "وفادار", "رازدار"],
    description:
      "عقرب نماد عمق، تحول و اراده‌ی پنهان است. افراد این برج احساسات شدیدی دارند، به‌سختی اعتماد می‌کنند اما وفاداری‌شان عمیق است.",
    strengths: ["تمرکز", "شهود", "پشتکار"],
    challenge: "رها کردن کینه و اعتماد تدریجی به دیگران",
    luckyNumber: 8,
    luckyDay: "سه‌شنبه",
    luckyColor: "قرمز تیره",
    compatible: ["cancer", "pisces", "virgo"],
  },
  {
    slug: "sagittarius",
    name: "قوس",
    nameEn: "Sagittarius",
    glyph: "♐",
    symbol: "🏹",
    element: "آتش",
    quality: "تغییرپذیر",
    planet: "مشتری",
    dates: "۲۲ نوامبر تا ۲۱ دسامبر",
    start: [11, 22],
    end: [12, 21],
    traits: ["خوش‌بین", "ماجراجو", "آزادی‌خواه", "فیلسوف‌مشرب"],
    description:
      "قوس نماد کمان و سفر به سوی افق‌های دور است. افراد این برج به سفر، فلسفه و معنا علاقه دارند و صراحت و خوش‌بینی‌شان الهام‌بخش است.",
    strengths: ["دید وسیع", "شور و امید", "صداقت"],
    challenge: "تعهد به جزئیات و به پایان رساندن مسیر",
    luckyNumber: 3,
    luckyDay: "پنجشنبه",
    luckyColor: "بنفش",
    compatible: ["aries", "leo", "libra"],
  },
  {
    slug: "capricorn",
    name: "جدی",
    nameEn: "Capricorn",
    glyph: "♑",
    symbol: "🏔️",
    element: "خاک",
    quality: "کاردینال",
    planet: "زحل",
    dates: "۲۲ دسامبر تا ۱۹ ژانویه",
    start: [12, 22],
    end: [1, 19],
    traits: ["هدفمند", "مسئول", "بردبار", "واقع‌بین"],
    description:
      "جدی نماد کوه و صعود تدریجی است. افراد این برج بلندپرواز و باانضباط‌اند، دیر اعتماد می‌کنند و برای رسیدن به هدف‌های بلندمدت صبر دارند.",
    strengths: ["مدیریت", "پشتکار", "مسئولیت‌پذیری"],
    challenge: "جدی نگرفتن بیش از حد خود و لذت بردن از لحظه",
    luckyNumber: 10,
    luckyDay: "شنبه",
    luckyColor: "قهوه‌ای",
    compatible: ["taurus", "virgo", "pisces"],
  },
  {
    slug: "aquarius",
    name: "دلو",
    nameEn: "Aquarius",
    glyph: "♒",
    symbol: "💧",
    element: "باد",
    quality: "ثابت",
    planet: "اورانوس و زحل",
    dates: "۲۰ ژانویه تا ۱۸ فوریه",
    start: [1, 20],
    end: [2, 18],
    traits: ["مستقل", "نوآور", "انسان‌دوست", "منطقی"],
    description:
      "دلو نماد آب‌ریز و اندیشه‌های تازه است. افراد این برج استقلال فکری بالایی دارند، از قالب‌های سنتی بیرون می‌زنند و به آینده و جمع اهمیت می‌دهند.",
    strengths: ["خلاقیت", "تفکر مستقل", "دوست‌داری"],
    challenge: "نزدیک شدن عاطفی و توجه به احساسات در لحظه",
    luckyNumber: 11,
    luckyDay: "شنبه",
    luckyColor: "آبی",
    compatible: ["gemini", "libra", "aries"],
  },
  {
    slug: "pisces",
    name: "حوت",
    nameEn: "Pisces",
    glyph: "♓",
    symbol: "🐟",
    element: "آب",
    quality: "تغییرپذیر",
    planet: "نپتون و مشتری",
    dates: "۱۹ فوریه تا ۲۰ مارس",
    start: [2, 19],
    end: [3, 20],
    traits: ["خیال‌انگیز", "مهربان", "هنرمند", "شهودی"],
    description:
      "حوت نماد دو ماهی و اقیانوس احساسات است. افراد این برج تخیل قوی، همدلی عمیق و پیوندی طبیعی با هنر و معنویت دارند.",
    strengths: ["تخیل", "همدلی", "انعطاف"],
    challenge: "مرزهای شخصی و پرهیز از فرار از واقعیت",
    luckyNumber: 12,
    luckyDay: "پنجشنبه",
    luckyColor: "فیروزه‌ای",
    compatible: ["cancer", "scorpio", "taurus"],
  },
];

export function getZodiac(slug: string): ZodiacSign | undefined {
  return zodiacSigns.find((s) => s.slug === slug);
}

export function zodiacForDate(date: Date): ZodiacSign {
  const m = date.getUTCMonth() + 1;
  const d = date.getUTCDate();
  const md = m * 100 + d;
  const cuts: { slug: string; from: number }[] = [
    { slug: "capricorn", from: 1222 },
    { slug: "aquarius", from: 120 },
    { slug: "pisces", from: 219 },
    { slug: "aries", from: 321 },
    { slug: "taurus", from: 420 },
    { slug: "gemini", from: 521 },
    { slug: "cancer", from: 621 },
    { slug: "leo", from: 723 },
    { slug: "virgo", from: 823 },
    { slug: "libra", from: 923 },
    { slug: "scorpio", from: 1023 },
    { slug: "sagittarius", from: 1122 },
  ];
  if (md >= 1222 || md < 120) return zodiacSigns.find((s) => s.slug === "capricorn")!;
  let slug = "capricorn";
  for (const c of cuts) {
    if (md >= c.from) slug = c.slug;
  }
  return zodiacSigns.find((s) => s.slug === slug)!;
}

export const chineseZodiac = [
  { name: "موش", nameEn: "Rat", years: "۱۹۲۴، ۱۹۳۶، ۱۹۴۸، ۱۹۶۰، ۱۹۷۲، ۱۹۸۴، ۱۹۹۶، ۲۰۰۸، ۲۰۲۰", traits: ["زیرک", "چابک", "اقتصاددان"], text: "موش نماد فرصت‌شناسی و ذکاوت است. در طالع‌بینی چینی، افراد این سال سازگار، پرانرژی و اهل جمع‌آوری دانش و منابع دانسته می‌شوند." },
  { name: "گاو", nameEn: "Ox", years: "۱۹۲۵، ۱۹۳۷، ۱۹۴۹، ۱۹۶۱، ۱۹۷۳، ۱۹۸۵، ۱۹۹۷، ۲۰۰۹، ۲۰۲۱", traits: ["سخت‌کوش", "استوار", "قابل اعتماد"], text: "گاو نماد کار، استقامت و وفاداری است. افراد این سال آرام و پیگیرند و به وعده‌هایشان عمل می‌کنند." },
  { name: "ببر", nameEn: "Tiger", years: "۱۹۲۶، ۱۹۳۸، ۱۹۵۰، ۱۹۶۲، ۱۹۷۴، ۱۹۸۶، ۱۹۹۸، ۲۰۱۰، ۲۰۲۲", traits: ["شجاع", "پرجرأت", "بخشنده"], text: "ببر نماد شجاعت و قدرت است. افراد این سال جسور، مستقل و مخالف بی‌عدالتی‌اند." },
  { name: "خرگوش", nameEn: "Rabbit", years: "۱۹۲۷، ۱۹۳۹، ۱۹۵۱، ۱۹۶۳، ۱۹۷۵، ۱۹۸۷، ۱۹۹۹، ۲۰۱۱، ۲۰۲۳", traits: ["ملایم", "هنرمند", "احتیاط‌کن"], text: "خرگوش نماد آرامش، ادب و ظرافت است. افراد این سال اهل مدارا، مهمان‌نواز و دوست‌دار هنر و زیبایی‌اند." },
  { name: "اژدها", nameEn: "Dragon", years: "۱۹۲۸، ۱۹۴۰، ۱۹۵۲، ۱۹۶۴، ۱۹۷۶، ۱۹۸۸، ۲۰۰۰، ۲۰۱۲، ۲۰۲۴", traits: ["پرانرژی", "جذاب", "جاه‌طلب"], text: "اژدها در فرهنگ چین نماد برکت، قدرت و شانس است. افراد این سال کاریزماتیک، بلندپرواز و پرانرژی‌اند." },
  { name: "مار", nameEn: "Snake", years: "۱۹۲۹، ۱۹۴۱، ۱۹۵۳، ۱۹۶۵، ۱۹۷۷، ۱۹۸۹، ۲۰۰۱، ۲۰۱۳، ۲۰۲۵", traits: ["خردمند", "مرموز", "تحلیل‌گر"], text: "مار نماد خرد، عمق و شهود است. افراد این سال آرام، دقیق و درونی‌اند و در تصمیم‌ها سنجیده عمل می‌کنند." },
  { name: "اسب", nameEn: "Horse", years: "۱۹۳۰، ۱۹۴۲، ۱۹۵۴، ۱۹۶۶، ۱۹۷۸، ۱۹۹۰، ۲۰۰۲، ۲۰۱۴، ۲۰۲۶", traits: ["پرانرژی", "آزادی‌خواه", "خوش‌سخن"], text: "اسب نماد حرکت، شور و آزادی است. افراد این سال فعال، اجتماعی و اهل سفر و ماجراجویی‌اند." },
  { name: "بز", nameEn: "Goat", years: "۱۹۳۱، ۱۹۴۳، ۱۹۵۵، ۱۹۶۷، ۱۹۷۹، ۱۹۹۱، ۲۰۰۳، ۲۰۱۵", traits: ["هنرمند", "مهربان", "صلح‌جو"], text: "بز نماد لطافت، خلاقیت و صلح است. افراد این سال حساس، هنردوست و اهل همدلی‌اند." },
  { name: "میمون", nameEn: "Monkey", years: "۱۹۳۲، ۱۹۴۴، ۱۹۵۶، ۱۹۶۸، ۱۹۸۰، ۱۹۹۲، ۲۰۰۴، ۲۰۱۶", traits: ["باهوش", "شوخ", "چاره‌جو"], text: "میمون نماد هوش، بازیگوشی و حل مسئله است. افراد این سال تیزهوش، خوش‌ذوق و اهل نوآوری‌اند." },
  { name: "خروس", nameEn: "Rooster", years: "۱۹۳۳، ۱۹۴۵، ۱۹۵۷، ۱۹۶۹، ۱۹۸۱، ۱۹۹۳، ۲۰۰۵، ۲۰۱۷", traits: ["منظم", "صادق", "جسور"], text: "خروس نماد نظم، صداقت و بیداری است. افراد این سال سخت‌کوش، دقیق و راست‌گو هستند." },
  { name: "سگ", nameEn: "Dog", years: "۱۹۳۴، ۱۹۴۶، ۱۹۵۸، ۱۹۷۰، ۱۹۸۲، ۱۹۹۴، ۲۰۰۶، ۲۰۱۸", traits: ["وفادار", "مهربان", "مسئول"], text: "سگ نماد وفاداری، عدالت و مراقبت است. افراد این سال قابل اعتماد، مهربان و اهل کمک به دیگران‌اند." },
  { name: "خوک", nameEn: "Pig", years: "۱۹۳۵، ۱۹۴۷، ۱۹۵۹، ۱۹۷۱، ۱۹۸۳، ۱۹۹۵، ۲۰۰۷، ۲۰۱۹", traits: ["بخشنده", "خوش‌بین", "آرامش‌جو"], text: "خوک نماد سخاوت، شادی و آرامش است. افراد این سال مهربان، صبور و اهل لذت‌های ساده‌ی زندگی‌اند." },
];

export const ELEMENTS: Record<string, { color: string; pair: string }> = {
  "آتش": { color: "#C0392B", pair: "باد" },
  "خاک": { color: "#7A6A4F", pair: "آب" },
  "باد": { color: "#3B7FB5", pair: "آتش" },
  "آب": { color: "#2B6CB0", pair: "خاک" },
};
