export interface ZodiacSign {
  id: string;
  nameFa: string;
  nameEn: string;
  elementFa: string;
  datesFa: string;
  symbol: string;
  traitsFa: string;
  dailyFocusFa: string;
  weeklyFocusFa: string;
  monthlyFocusFa: string;
  luckyColorFa: string;
  birthstoneFa: string;
}

export const WESTERN_ZODIAC: ZodiacSign[] = [
  { id: 'aries', nameFa: 'فروردین (حمل)', nameEn: 'Aries', elementFa: 'آتش', datesFa: '۱ تا ۳۱ فروردین', symbol: '♈', traitsFa: 'پرجنب‌وجوش، پیشگام، رک‌گو', dailyFocusFa: 'امروز زمان خوبی برای برداشتن نخستین گام یک ایده کوچک است.', weeklyFocusFa: 'انرژی خود را روی یک اولویت اصلی متمرکز کنید.', monthlyFocusFa: 'شروع تازه با برنامه‌ریزی آرام ماندگارتر خواهد بود.', luckyColorFa: 'سرخ لاکی', birthstoneFa: 'الماس / کوارتز شفاف' },
  { id: 'taurus', nameFa: 'اردیبهشت (ثور)', nameEn: 'Taurus', elementFa: 'خاک', datesFa: '۱ تا ۳۱ اردیبهشت', symbol: '♉', traitsFa: 'صبور، استوار، زیبایی‌شناس', dailyFocusFa: 'نظم دادن به فضا و بودجه حس آرامش امروزتان را بالا می‌برد.', weeklyFocusFa: 'روی پروژه‌های ریشه‌دار و بلندمدت تمرکز کنید.', monthlyFocusFa: 'ماه خوبی برای تحکیم پیوندها و ثبات مالی است.', luckyColorFa: 'سبز زمردی', birthstoneFa: 'زمرد' },
  { id: 'gemini', nameFa: 'خرداد (جوزا)', nameEn: 'Gemini', elementFa: 'هوا', datesFa: '۱ تا ۳۱ خرداد', symbol: '♊', traitsFa: 'کنجکاو، خوش‌سخن، منعطف', dailyFocusFa: 'گفت‌وگوی کوتاه امروز گره ذهنی مهمی را باز می‌کند.', weeklyFocusFa: 'از پراکندگی کارها بکاهید و نوشته‌ها را مرور کنید.', monthlyFocusFa: 'یادگیری مهارت تازه‌ای درهای جدیدی می‌گشاید.', luckyColorFa: 'زرد کهربایی', birthstoneFa: 'مروارید / مون‌استون' },
  { id: 'cancer', nameFa: 'تیر (سرطان)', nameEn: 'Cancer', elementFa: 'آب', datesFa: '۱ تا ۳۱ تیر', symbol: '♋', traitsFa: 'هم‌دل، مراقب، شهودی', dailyFocusFa: 'به آرامش خانه و استراحت واقعی امروز اهمیت بدهید.', weeklyFocusFa: 'گفت‌وگوی صادقانه با نزدیکان سوءتفاهم را برطرف می‌کند.', monthlyFocusFa: 'مراقبت از مرزهای احساسی انرژی شما را حفظ می‌کند.', luckyColorFa: 'نقره‌ای مهتابی', birthstoneFa: 'یاقوت سرخ' },
  { id: 'leo', nameFa: 'مرداد (اسد)', nameEn: 'Leo', elementFa: 'آتش', datesFa: '۱ تا ۳۱ مرداد', symbol: '♌', traitsFa: 'خلاق، گشاده‌دست، الهام‌بخش', dailyFocusFa: 'ایده خلاقانه‌تان را بدون تعارف به اشتراک بگذارید.', weeklyFocusFa: 'تقدیر از دیگران اعتماد تیمی را تقویت می‌کند.', monthlyFocusFa: 'ماه مناسبی برای دیده‌شدن کارهای کیفی است.', luckyColorFa: 'طلایی', birthstoneFa: 'زبرجد' },
  { id: 'virgo', nameFa: 'شهریور (سنبله)', nameEn: 'Virgo', elementFa: 'خاک', datesFa: '۱ تا ۳۱ شهریور', symbol: '♍', traitsFa: 'دقیق، کاربردی، منظم', dailyFocusFa: 'یک اصلاح کوچک در برنامه روزانه زمان زیادی آزاد می‌کند.', weeklyFocusFa: 'کمال‌گرایی بیش از حد را با «کافی و خوب» جایگزین کنید.', monthlyFocusFa: 'بهبود عادت‌های سلامت و کار ثمره مشخصی دارد.', luckyColorFa: 'سرمه‌ای', birthstoneFa: 'یاقوت کبود' },
  { id: 'libra', nameFa: 'مهر (میزان)', nameEn: 'Libra', elementFa: 'هوا', datesFa: '۱ تا ۳۰ مهر', symbol: '♎', traitsFa: 'میانه‌رو، خوش‌ذوق، صلح‌جو', dailyFocusFa: 'ایجاد توازن میان کار و استراحت محور اصلی امروز است.', weeklyFocusFa: 'تصمیمی را که به تعویق افتاده با آرامش جمع‌بندی کنید.', monthlyFocusFa: 'گفت‌وگوهای شراکتی و همکاری‌ها رنگ تازه‌ای می‌گیرند.', luckyColorFa: 'فیروزه‌ای روشن', birthstoneFa: 'اوپال' },
  { id: 'scorpio', nameFa: 'آبان (عقرب)', nameEn: 'Scorpio', elementFa: 'آب', datesFa: '۱ تا ۳۰ آبان', symbol: '♏', traitsFa: 'ژرف‌نگر، متمرکز، وفادار', dailyFocusFa: 'قبل از واکنش سریع، اطلاعات پشت ماجرا را بررسی کنید.', weeklyFocusFa: 'رها کردن یک دغدغه قدیمی انرژی زیادی برمی‌گرداند.', monthlyFocusFa: 'ماه خوبی برای بازنگری راهبردی و پژوهش عمیق است.', luckyColorFa: 'زرشکی تیره', birthstoneFa: 'توپاز' },
  { id: 'sagittarius', nameFa: 'آذر (قوس)', nameEn: 'Sagittarius', elementFa: 'آتش', datesFa: '۱ تا ۳۰ آذر', symbol: '♐', traitsFa: 'آزاداندیش، خوش‌بین، جست‌وجوگر', dailyFocusFa: 'خواندن یک دیدگاه تازه ذهن شما را روشن می‌کند.', weeklyFocusFa: 'سفر کوتاه یا تغییر روتین انگیزه می‌آورد.', monthlyFocusFa: 'افق‌های آموزشی و فرهنگی گسترش می‌یابند.', luckyColorFa: 'لاجوردی', birthstoneFa: 'فیروزه' },
  { id: 'capricorn', nameFa: 'دی (جدی)', nameEn: 'Capricorn', elementFa: 'خاک', datesFa: '۱ تا ۳۰ دی', symbol: '♑', traitsFa: 'سخت‌کوش، مسئول، دوراندیش', dailyFocusFa: 'گام‌های کوچک اما دقیق امروز بنیان کار فردا را می‌سازند.', weeklyFocusFa: 'مسئولیت‌ها را اولویت‌بندی کنید و کمی بار را سبک نمایید.', monthlyFocusFa: 'ثبات و پیگیری مستمر ثمره قابل اتکایی دارد.', luckyColorFa: 'زغالی و برنز', birthstoneFa: 'گارنت' },
  { id: 'aquarius', nameFa: 'بهمن (دلو)', nameEn: 'Aquarius', elementFa: 'هوا', datesFa: '۱ تا ۳۰ بهمن', symbol: '♒', traitsFa: 'نوآور، مستقل، جامعه‌نگر', dailyFocusFa: 'یک روش غیرمعمول را در کاری ساده امتحان کنید.', weeklyFocusFa: 'ارتباط با جمع‌های فکری تازه الهام‌بخش است.', monthlyFocusFa: 'زمان مناسبی برای طراحی پروژه‌های نو و فناوری است.', luckyColorFa: 'آبی کاربنی', birthstoneFa: 'آمیتیست' },
  { id: 'pisces', nameFa: 'اسفند (حوت)', nameEn: 'Pisces', elementFa: 'آب', datesFa: '۱ تا ۲۹/۳۰ اسفند', symbol: '♓', traitsFa: 'لطیف، خلاق، همدل', dailyFocusFa: 'موسیقی، هنر یا سکوت کوتاه تمرکزتان را بازیابی می‌کند.', weeklyFocusFa: 'مرزهای زمانی خود را واضح بیان کنید تا خسته نشوید.', monthlyFocusFa: 'بستن کارهای ناتمام با مهربانی فصل نو را آماده می‌کند.', luckyColorFa: 'آبی دریایی', birthstoneFa: 'آکوامارین' },
];

export const CHINESE_ZODIAC = [
  'موش (Rat)', 'گاو (Ox)', 'ببر (Tiger)', 'خرگوش (Rabbit)',
  'اژدها (Dragon)', 'مار (Snake)', 'اسب (Horse)', 'بز (Goat)',
  'میمون (Monkey)', 'خروس (Rooster)', 'سگ (Dog)', 'خوک (Pig)',
];

export function getChineseZodiac(gregorianYear: number): string {
  const index = ((gregorianYear - 1900) % 12 + 12) % 12;
  return CHINESE_ZODIAC[index];
}

export function getSymbolicCompatibility(signAId: string, signBId: string) {
  const a = WESTERN_ZODIAC.find((s) => s.id === signAId);
  const b = WESTERN_ZODIAC.find((s) => s.id === signBId);
  if (!a || !b) return null;

  if (a.elementFa === b.elementFa) {
    return {
      title: `هم‌عنصر (${a.elementFa} و ${b.elementFa})`,
      summary: 'در نمادشناسی کلاسیک، هم‌عنصرها سبک نگاه و سرعت تصمیم‌گیری نزدیکی دارند؛ البته احترام به تفاوت‌های فردی همچنان کلید اصلی است.',
      tip: 'برای حفظ تعادل، از فضای گفتگو برای بررسی دیدگاه‌های تازه استفاده کنید.',
    };
  }

  const pair = new Set([a.elementFa, b.elementFa]);
  if ((pair.has('آتش') && pair.has('هوا')) || (pair.has('خاک') && pair.has('آب'))) {
    return {
      title: `مکمل کلاسیک (${a.elementFa} و ${b.elementFa})`,
      summary: 'در روایت‌های سنتی اخترشناسی، این دو عنصر اغلب مکمل هم توصیف می‌شوند و می‌توانند انرژی و ثبات یکدیگر را تقویت کنند.',
      tip: 'تفاوت سرعت و اولویت را به چشم فرصت ببینید، نه مانع.',
    };
  }

  return {
    title: `ترکیب آموزنده (${a.elementFa} و ${b.elementFa})`,
    summary: 'این ترکیب نماد دو سبک متفاوت در نگاه به جهان است؛ یادگیری و گفت‌وگوی شفاف آن را بسیار پربار می‌کند.',
    tip: 'هیچ رابطه واقعی با نشان ماه تولد محدود نمی‌شود؛ همدلی و صداقت تعیین‌کننده واقعی است.',
  };
}

// Classical Abjad Kabir values (Arabic/Persian letter equivalents)
const ABJAD_VALUES: Record<string, number> = {
  'ا': 1, 'آ': 1, 'أ': 1, 'إ': 1,
  'ب': 2, 'پ': 2,
  'ج': 3, 'چ': 3,
  'د': 4,
  'ه': 5, 'ة': 5,
  'و': 6, 'ؤ': 6,
  'ز': 7, 'ژ': 7,
  'ح': 8,
  'ط': 9,
  'ی': 10, 'ي': 10, 'ئ': 10,
  'ک': 20, 'ك': 20, 'گ': 20,
  'ل': 30,
  'م': 40,
  'ن': 50,
  'س': 60,
  'ع': 70,
  'ف': 80,
  'ص': 90,
  'ق': 100,
  'ر': 200,
  'ش': 300,
  'ت': 400,
  'ث': 500,
  'خ': 600,
  'ذ': 700,
  'ض': 800,
  'ظ': 900,
  'غ': 1000,
};

export function calculateAbjad(text: string) {
  const chars = [...text.trim()];
  let kabir = 0;
  for (const ch of chars) {
    kabir += ABJAD_VALUES[ch] ?? 0;
  }
  const saghir = kabir === 0 ? 0 : kabir % 12 || 12;
  const reduced = kabir === 0 ? 0 : ((kabir - 1) % 9) + 1;
  return { kabir, saghir, reduced };
}

export const NUMEROLOGY_MEANINGS: Record<number, string> = {
  1: 'نماد آغازگری، استقلال فکری و اعتمادبه‌نفس.',
  2: 'نماد همکاری، تعادل، شنوندگی و دیپلماسی.',
  3: 'نماد خلاقیت، بیان روشن، نشاط و هنر.',
  4: 'نماد نظم، پایداری، ساختار و مسئولیت‌پذیری.',
  5: 'نماد تغییر، سفر، کنجکاوی و انعطاف.',
  6: 'نماد مراقبت، خانواده، آرامش و زیبایی‌شناسی.',
  7: 'نماد تفکر عمیق، مطالعه، پژوهش و شهود.',
  8: 'نماد مدیریت، هدفمندی، ثبات مالی و استقامت.',
  9: 'نماد نوع‌دوستی، جمع‌بندی، بخشش و دید گسترده.',
};

export const ANGEL_NUMBERS = [
  { code: '۱۱۱', meaning: 'یادآوری فرهنگی برای تمرکز بر نیت تازه و آغاز آگاهانه.' },
  { code: '۲۲۲', meaning: 'دعوت به تعادل، همکاری و شکیبایی در روند کارها.' },
  { code: '۳۳۳', meaning: 'نماد خلاقیت، ارتباط روشن و بیان صادقانه احساسات.' },
  { code: '۴۴۴', meaning: 'یادآور ساختارسازی، ثبات قدم و مراقبت از پایه‌های زندگی.' },
  { code: '۵۵۵', meaning: 'نماد دگرگونی مثبت، انعطاف‌پذیری و استقبال از تغییر.' },
  { code: '۶۶۶', meaning: 'در عددشناسی بازتابی، دعوت به توازن میان مسئولیت بیرونی و آرامش درون.' },
  { code: '۷۷۷', meaning: 'نماد تأمل، یادگیری عمیق و قدردانی از تجربه مسیر.' },
  { code: '۸۸۸', meaning: 'نماد برداشت ثمره کوشش، نظم مالی و چرخه فراوانی.' },
  { code: '۹۹۹', meaning: 'نشانه جمع‌بندی یک فصل قدیمی و آماده شدن برای آغاز تازه.' },
  { code: '۱۰۱۰', meaning: 'یادآوری بازبینی هدف‌ها و برداشتن گام بعدی با اعتمادبه‌نفس.' },
];

export const COLOR_SYMBOLISM = [
  { nameFa: 'سرمه‌ای', hex: '#10182B', meaningFa: 'وقار، عمق فکری، آرامش و تمرکز.' },
  { nameFa: 'طلایی', hex: '#D6B36A', meaningFa: 'گرمی، خرد، ارزش و روشنایی.' },
  { nameFa: 'فیروزه‌ای', hex: '#1E6F78', meaningFa: 'صفا، گفت‌وگو و محافظت نمادین در هنر ایرانی.' },
  { nameFa: 'سبز زمردی', hex: '#164E3B', meaningFa: 'تازگی، رشد، تعادل و امید.' },
  { nameFa: 'قرمز اناری', hex: '#8C2D2D', meaningFa: 'انرژی، شجاعت، حرکت و نشاط.' },
  { nameFa: 'عاجی روشن', hex: '#F6F3ED', meaningFa: 'سادگی، شفافیت و آغاز تازه.' },
  { nameFa: 'بنفش ارغوانی', hex: '#5B3A7A', meaningFa: 'الهام، تخیل شاعرانه و ژرف‌نگری.' },
  { nameFa: 'مشکی ابسیدین', hex: '#1C1F26', meaningFa: 'استواری، جدیت، محافظت و رمزآلودگی.' },
  { nameFa: 'سفید مرواریدی', hex: '#F4F6F9', meaningFa: 'پاکی، صداقت، آشتی و روشنی.' },
  { nameFa: 'نارنجی زعفرانی', hex: '#D9772B', meaningFa: 'سرور، مهمان‌نوازی، گرمی و انگیزه.' },
  { nameFa: 'صورتی گل‌سرخی', hex: '#C76D85', meaningFa: 'مهربانی، همدلی و لطافت در ارتباط.' },
  { nameFa: 'نقره‌ای مهتابی', hex: '#9BA5B8', meaningFa: 'شهود، انعطاف و آرامش شبانه.' },
];

export interface BirthstoneEntry {
  monthFa: string;
  monthEn: string;
  stoneFa: string;
  stoneEn: string;
  hex: string;
  meaningFa: string;
}

export const BIRTHSTONES_BY_MONTH: BirthstoneEntry[] = [
  { monthFa: 'فروردین', monthEn: 'Aries · Mar–Apr', stoneFa: 'الماس و کوارتز شفاف', stoneEn: 'Diamond / Clear Quartz', hex: '#E6EEF7', meaningFa: 'نماد روشنی نیت، اراده و آغاز تازه در باورهای کلاسیک.' },
  { monthFa: 'اردیبهشت', monthEn: 'Taurus · Apr–May', stoneFa: 'زمرد', stoneEn: 'Emerald', hex: '#1E6B4F', meaningFa: 'مظهر آرامش، رشد، زیبایی طبیعت و وفاداری.' },
  { monthFa: 'خرداد', monthEn: 'Gemini · May–Jun', stoneFa: 'مروارید و مون‌استون', stoneEn: 'Pearl / Moonstone', hex: '#EAE6DF', meaningFa: 'نماد لطافت، تعادل احساسی و گفت‌وگوی روشن.' },
  { monthFa: 'تیر', monthEn: 'Cancer · Jun–Jul', stoneFa: 'یاقوت سرخ', stoneEn: 'Ruby', hex: '#9D2235', meaningFa: 'در سنت کهن نشانه گرمای قلب، شجاعت و صمیمیت خانه.' },
  { monthFa: 'مرداد', monthEn: 'Leo · Jul–Aug', stoneFa: 'زبرجد', stoneEn: 'Peridot', hex: '#7FA650', meaningFa: 'نماد نشاط تابستانی، خلاقیت و بخشندگی.' },
  { monthFa: 'شهریور', monthEn: 'Virgo · Aug–Sep', stoneFa: 'یاقوت کبود', stoneEn: 'Sapphire', hex: '#1F3B73', meaningFa: 'مظهر خرد، دقت، تمرکز و آرامش ذهن.' },
  { monthFa: 'مهر', monthEn: 'Libra · Sep–Oct', stoneFa: 'اوپال', stoneEn: 'Opal', hex: '#9AB8C2', meaningFa: 'نماد هم‌آهنگی رنگ‌ها، ذوق هنری و انعطاف.' },
  { monthFa: 'آبان', monthEn: 'Scorpio · Oct–Nov', stoneFa: 'توپاز و سیترین', stoneEn: 'Topaz / Citrine', hex: '#D49A3A', meaningFa: 'نشانه گرمابخشی، استقامت و روشنایی در ژرفای فکر.' },
  { monthFa: 'آذر', monthEn: 'Sagittarius · Nov–Dec', stoneFa: 'فیروزه', stoneEn: 'Turquoise', hex: '#2B8F9A', meaningFa: 'سنگ محبوب هنر ایرانی و نماد خوش‌سفری و صفا.' },
  { monthFa: 'دی', monthEn: 'Capricorn · Dec–Jan', stoneFa: 'گارنت (لعل)', stoneEn: 'Garnet', hex: '#6E1E2A', meaningFa: 'مظهر استواری، تعهد، گرما و پیوند ریشه‌دار.' },
  { monthFa: 'بهمن', monthEn: 'Aquarius · Jan–Feb', stoneFa: 'آمیتیست', stoneEn: 'Amethyst', hex: '#6E4C9A', meaningFa: 'در فولکلور قدیم با آرامش ذهن و نوآوری همراه بوده است.' },
  { monthFa: 'اسفند', monthEn: 'Pisces · Feb–Mar', stoneFa: 'آکوامارین', stoneEn: 'Aquamarine', hex: '#5FA8B8', meaningFa: 'نماد زلالی آب، همدلی و آمادگی برای بهار نو.' },
];

export const PALMISTRY_LINES = [
  {
    id: 'life',
    nameFa: 'خط زندگی',
    traditionFa: 'در روایت‌های کف‌بینی، این خط با انرژی، تغییر سبک زندگی و تجربه‌های پررنگ مرتبط دانسته می‌شود (و طول آن هرگز معیار علمی عمر نیست).',
  },
  {
    id: 'heart',
    nameFa: 'خط قلب',
    traditionFa: 'نماد نحوه بیان احساسات، دوستی و سبک همدلی در روابط روزمره است.',
  },
  {
    id: 'head',
    nameFa: 'خط سر (اندیشه)',
    traditionFa: 'در کتاب‌های سنتی با شیوه تمرکز، تحلیل منطقی یا خلاقیت ذهنی پیوند داده می‌شود.',
  },
  {
    id: 'fate',
    nameFa: 'خط مسیر (سرنوشت)',
    traditionFa: 'یادآور تغییرهای شغلی، اولویت‌های زندگی و انتخاب‌های آگاهانه فرد است.',
  },
  {
    id: 'sun',
    nameFa: 'خط خورشید (خلاقیت)',
    traditionFa: 'در سنت کلاسیک کف‌بینی با ذوق هنری، رضایت درونی و اشتیاق به ابراز خلاقیت پیوند داده می‌شود.',
  },
  {
    id: 'marriage',
    nameFa: 'خط پیوندها',
    traditionFa: 'خطوط ظریف زیر انگشت کوچک که در روایت‌های عامه به سبک همراهی، تعهد و همدلی اشاره می‌کنند (و تعداد آن‌ها تعداد واقعی روابط نیست).',
  },
  {
    id: 'intuition',
    nameFa: 'خط شهود (ماه)',
    traditionFa: 'قوسی آرام در لبه بیرونی کف دست که در داستان‌های نمادین با خیال‌پردازی، گوش دادن به حس درونی و توجه به نشانه‌ها همراه دانسته می‌شود.',
  },
];

export interface SelfQuiz {
  id: string;
  titleFa: string;
  descriptionFa: string;
  disclaimerFa: string;
  questions: Array<{
    q: string;
    options: Array<{ label: string; score: 'A' | 'B' | 'C' }>;
  }>;
  results: Record<'A' | 'B' | 'C', { title: string; summary: string }>;
}

export const SELF_QUIZZES: SelfQuiz[] = [
  {
    id: 'decision-style',
    titleFa: 'آزمون سرگرمی سبک تصمیم‌گیری',
    descriptionFa: 'با سه پرسش کوتاه ببینید در دوراهی‌ها بیشتر به تحلیل، شهود یا مشورت تکیه می‌کنید.',
    disclaimerFa: 'این آزمون صرفاً جنبه سرگرمی و تأمل شخصی دارد و تشخیص روان‌شناختی محسوب نمی‌شود.',
    questions: [
      {
        q: 'وقتی پیشنهاد تازه‌ای می‌رسد، اولین کار شما چیست؟',
        options: [
          { label: 'فهرست مزایا و معایب می‌نویسم', score: 'A' },
          { label: 'به حس اولیه و اشتیاقم دقت می‌کنم', score: 'B' },
          { label: 'با یک دوست یا متخصص مشورت می‌کنم', score: 'C' },
        ],
      },
      {
        q: 'در شرایط ابهام چه چیزی بیشتر آرامتان می‌کند؟',
        options: [
          { label: 'داده‌های دقیق و برنامه مرحله‌به‌مرحله', score: 'A' },
          { label: 'خلوت کوتاه و فکر کردن در سکوت', score: 'B' },
          { label: 'شنیدن تجربه کسانی که راه را رفته‌اند', score: 'C' },
        ],
      },
      {
        q: 'بهترین تصمیمی که تا امروز گرفته‌اید چگونه بوده است؟',
        options: [
          { label: 'با بررسی منطقی و سنجش ریسک', score: 'A' },
          { label: 'با اعتماد به انگیزه و ندای درونی', score: 'B' },
          { label: 'در گفت‌وگو با یک همراه مطمئن', score: 'C' },
        ],
      },
    ],
    results: {
      A: { title: 'سبک تحلیلی و ساختارمند', summary: 'داده‌ها، شفافیت و برنامه‌ریزی ستون اصلی انتخاب‌های شماست. گاهی اجازه دادن به انعطاف کوچک، سرعتتان را بیشتر می‌کند.' },
      B: { title: 'سبک شهودی و خلاق', summary: 'به جریان حسی و شناخت درونی خود اعتماد دارید. ترکیب آن با بررسی ساده واقعیت‌ها اطمینانتان را دوچندان می‌کند.' },
      C: { title: 'سبک هم‌فکری و مشورتی', summary: 'زاویه دید دیگران به شما کمک می‌کند نقاط کور را ببینید. در پایان، صدای انتخاب خودتان را محور بگذارید.' },
    },
  },
  {
    id: 'energy-compass',
    titleFa: 'آزمون سرگرمی قطب‌نمای آرامش و تمرکز',
    descriptionFa: 'با سه پرسش کوتاه ببینید کدام آیین روزانه بیشتر به بازیابی انرژی شما کمک می‌کند.',
    disclaimerFa: 'این آزمون صرفاً جهت سرگرمی و شناخت عادت‌های روزمره طراحی شده است.',
    questions: [
      {
        q: 'پس از یک هفته شلوغ، چه چیز بیشتر خستگی‌تان را می‌گیرد؟',
        options: [
          { label: 'یک پیاده‌روی آرام در طبیعت یا سکوت', score: 'A' },
          { label: 'خواندن شعر، کتاب یا دیدن یک اثر هنری', score: 'B' },
          { label: 'گپ‌وگفت صمیمی با دوستان نزدیک', score: 'C' },
        ],
      },
      {
        q: 'در لحظه‌های سردرگمی معمولاً به سراغ چه می‌روید؟',
        options: [
          { label: 'مرتب کردن فضا و نفس عمیق', score: 'A' },
          { label: 'نوشتن احساسات در دفترچه یادداشت', score: 'B' },
          { label: 'تماس با یک هم‌صحبت قابل اعتماد', score: 'C' },
        ],
      },
      {
        q: 'بهترین بخش یک عصر دلپذیر برای شما چیست؟',
        options: [
          { label: 'نور ملایم، چای گرم و سکوت خانه', score: 'A' },
          { label: 'موسیقی بی‌کلام و خیال‌پردازی خلاقانه', score: 'B' },
          { label: 'خنده و اشتراک خاطره‌ها در جمع', score: 'C' },
        ],
      },
    ],
    results: {
      A: { title: 'آرامش از راه سکوت و فضا', summary: 'نظم محیطی و لحظه‌های بی‌هیاهو سریع‌ترین راه بازیابی ذهن شماست.' },
      B: { title: 'آرامش از راه هنر و نوشتن', summary: 'ادبیات، خیال‌پردازی و ثبت احساسات به شما وضوح و تعادل می‌بخشد.' },
      C: { title: 'آرامش از راه پیوند انسانی', summary: 'گفت‌وگوی گرم و حس تعلق در جمع، منبع اصلی نشاط و انگیزه شماست.' },
    },
  },
  {
    id: 'communication-style',
    titleFa: 'آزمون سرگرمی سبک همدلی و ارتباط',
    descriptionFa: 'با سه پرسش کوتاه سبک طبیعی‌تان را در گفت‌وگو و بیان احساسات کشف کنید.',
    disclaimerFa: 'این آزمون جنبه فرهنگی و سرگرمی دارد و جایگزین مشاوره یا ارزیابی تخصصی نیست.',
    questions: [
      {
        q: 'وقتی کسی برایتان درددل می‌کند، نخستین واکنشتان چیست؟',
        options: [
          { label: 'دنبال راه‌حل عملی و روشن می‌گردم', score: 'A' },
          { label: 'با آرامش گوش می‌دهم و حسش را درک می‌کنم', score: 'B' },
          { label: 'با یک خاطره یا مثال امیدبخش روحیه‌اش را بالا می‌برم', score: 'C' },
        ],
      },
      {
        q: 'در اختلاف‌نظرها چه شیوه‌ای برایتان راحت‌تر است؟',
        options: [
          { label: 'بیان مستقیم و منظم نکته‌ها', score: 'A' },
          { label: 'مکث کوتاه و سپس گفت‌وگوی آرام', score: 'B' },
          { label: 'پیدا کردن نقطه مشترک با لحن گرم و طنز لطیف', score: 'C' },
        ],
      },
      {
        q: 'دوستانتان شما را بیشتر به چه ویژگی می‌شناسند؟',
        options: [
          { label: 'صریح، دقیق و قابل‌اتکا', score: 'A' },
          { label: 'صبور، شنونده خوب و رازدار', score: 'B' },
          { label: 'خوش‌صحبت، پرانرژی و صمیمی', score: 'C' },
        ],
      },
    ],
    results: {
      A: { title: 'هم‌صحبت شفاف و راهگشا', summary: 'صراحت و وضوح شما سوءتفاهم‌ها را کم می‌کند؛ گاهی یک جمله همدلانه پیش از راه‌حل معجزه می‌کند.' },
      B: { title: 'هم‌صحبت آرام و ژرف‌نگر', summary: 'فضای امنی که با گوش دادن می‌سازید باعث آرامش دیگران است؛ بیان نیازهای خودتان را هم فراموش نکنید.' },
      C: { title: 'هم‌صحبت گرم و الهام‌بخش', summary: 'شادی و انگیزه‌ای که به جمع می‌بخشید پیوندها را تازه نگه می‌دارد؛ در موضوعات حساس کمی کندتر پیش بروید.' },
    },
  },
];
