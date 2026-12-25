export type ToolMeta = {
  href: string;
  title: string;
  short: string;
  description: string;
  icon: string;
  group: "فال" | "طالع‌بینی" | "خودشناسی" | "دانشنامه";
  popular?: boolean;
  accent?: string;
};

export const tools: ToolMeta[] = [
  {
    href: "/fortune/tarot",
    title: "فال تاروت آنلاین",
    short: "تاروت",
    description: "کارت بکش و پیام کارت‌ها را در چیدمان تک‌کارتی، سه‌کارتی، عشق، شغل یا مال بخوان.",
    icon: "tarot",
    group: "فال",
    popular: true,
    accent: "#6B4A9C",
  },
  {
    href: "/fortune/coffee",
    title: "فال قهوه",
    short: "قهوه",
    description: "نمادهایی که در فنجان می‌بینی انتخاب کن و تفسیر سنتی ترکیب آن‌ها را ببین.",
    icon: "coffee",
    group: "فال",
    popular: true,
    accent: "#8A5A2B",
  },
  {
    href: "/fortune/hafez",
    title: "فال حافظ",
    short: "حافظ",
    description: "نیت کن و غزل بگیر؛ متن غزل، معنی ساده، شرح ادبی و تفسیر فال را بخوان.",
    icon: "book",
    group: "فال",
    popular: true,
    accent: "#2E7D5B",
  },
  {
    href: "/dream-meaning",
    title: "تعبیر خواب",
    short: "تعبیر خواب",
    description: "خوابت را بنویس یا نماد را جست‌وجو کن؛ تعبیرهای سنتی و نگاه فرهنگ‌های مختلف را ببین.",
    icon: "moon",
    group: "دانشنامه",
    popular: true,
    accent: "#24489A",
  },
  {
    href: "/fortune/love",
    title: "فال عشق",
    short: "فال عشق",
    description: "سازگاری نمادین دو نام را ببین؛ یک بازی سرگرم‌کننده برای گفت‌وگو درباره‌ی رابطه.",
    icon: "heart",
    group: "فال",
    popular: true,
    accent: "#C0392B",
  },
  {
    href: "/fortune/daily",
    title: "فال روزانه",
    short: "فال روزانه",
    description: "پیام امروزت را با یک کلیک بگیر؛ انرژی، تمرکز و یک پیشنهاد کوچک برای امروز.",
    icon: "sun",
    group: "فال",
    popular: true,
    accent: "#B8862B",
  },
  {
    href: "/fortune/choice",
    title: "انتخاب بین دو گزینه",
    short: "دو راهی",
    description: "وقتی مردد هستی، دو گزینه‌ات را بنویس تا یک انتخاب نمادین با توضیح ببینی.",
    icon: "scale",
    group: "فال",
    accent: "#1B6B73",
  },
  {
    href: "/astrology",
    title: "طالع‌بینی",
    short: "طالع‌بینی",
    description: "طالع روزانه، هفتگی و ماهانه‌ی دوازده برج، ویژگی‌ها و سازگاری نمادین برج‌ها.",
    icon: "star",
    group: "طالع‌بینی",
    accent: "#B8862B",
  },
  {
    href: "/astrology/chinese",
    title: "طالع‌بینی چینی",
    short: "طالع چینی",
    description: "حیوان سال تولدت را بر پایه‌ی چرخه‌ی دوازده‌ساله‌ی تقویم چینی پیدا کن.",
    icon: "flame",
    group: "طالع‌بینی",
    accent: "#C0392B",
  },
  {
    href: "/astrology/compatibility",
    title: "سازگاری برج‌ها",
    short: "سازگاری",
    description: "دو ماه تولد را انتخاب کن و هماهنگی نمادین آن‌ها را ببین؛ سرگرمی برای شناخت بهتر.",
    icon: "heart",
    group: "طالع‌بینی",
    accent: "#9C3B6B",
  },
  {
    href: "/tools/numerology",
    title: "عددشناسی نام و تاریخ تولد",
    short: "عددشناسی",
    description: "عدد نام و عدد زندگی‌ات را با روش شفاف محاسبه کن و معنای نمادین آن را بخوان.",
    icon: "calculator",
    group: "خودشناسی",
    accent: "#1B6B73",
  },
  {
    href: "/tools/abjad",
    title: "حساب ابجد",
    short: "ابجد",
    description: "ارزش ابجد نام یا عبارت را محاسبه کن؛ یک ابزار فرهنگی و عددی.",
    icon: "hash",
    group: "خودشناسی",
    accent: "#6B4A9C",
  },
  {
    href: "/tools/colors",
    title: "نمادشناسی رنگ‌ها",
    short: "رنگ‌ها",
    description: "معنای نمادین رنگ‌ها را در فرهنگ‌ها و ایران بخوان.",
    icon: "palette",
    group: "خودشناسی",
    accent: "#C0392B",
  },
  {
    href: "/tools/birthstone",
    title: "سنگ ماه تولد",
    short: "سنگ تولد",
    description: "سنگ ماه تولدت را بر اساس تقویم شمسی پیدا کن و معنای نمادین آن را ببین.",
    icon: "gem",
    group: "خودشناسی",
    accent: "#2B7A9B",
  },
  {
    href: "/tools/palmistry",
    title: "کف‌بینی و نمادشناسی دست",
    short: "کف‌بینی",
    description: "با نمودار خطوط اصلی کف دست، خط زندگی، قلب، سر و سرنوشت را بشناس.",
    icon: "hand",
    group: "خودشناسی",
    accent: "#8A5A2B",
  },
  {
    href: "/quizzes",
    title: "آزمون‌های سرگرمی",
    short: "آزمون‌ها",
    description: "آزمون‌های کوتاه برای سرگرمی و تأمل؛ سبک تصمیم‌گیری، نقاط قوت، عادت‌ها و زبان عاطفی.",
    icon: "brain",
    group: "خودشناسی",
    accent: "#6B4A9C",
  },
];

export function getTool(href: string): ToolMeta | undefined {
  return tools.find((t) => t.href === href);
}
