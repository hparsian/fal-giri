import { MINOR_ARCANA_CARDS } from './tarotMinor';

export type TarotSuit = 'major' | 'wands' | 'cups' | 'swords' | 'pentacles';

export interface TarotCard {
  id: string;
  number: number;
  arcana?: 'major' | 'minor';
  suit?: TarotSuit;
  rank?: string;
  nameFa: string;
  nameEn: string;
  keywordsFa: string;
  uprightFa: string;
  reversedFa: string;
  loveFa: string;
  careerFa: string;
  financeFa: string;
  symbolTag: string;
}

export type TarotSpreadId = 'single' | 'three' | 'love' | 'career' | 'finance' | 'crossroads';
export type TarotDeckMode = 'full' | 'major';

export interface TarotSpreadDef {
  id: TarotSpreadId;
  nameFa: string;
  nameEn: string;
  descriptionFa: string;
  positions: Array<{ key: string; labelFa: string; labelEn: string }>;
}

export const TAROT_SPREADS: TarotSpreadDef[] = [
  {
    id: 'single',
    nameFa: 'تک‌کارتی سریع',
    nameEn: 'Daily Single Card',
    descriptionFa: 'یک پیام نمادین و کوتاه برای تمرکز امروز.',
    positions: [{ key: 'focus', labelFa: 'پیام امروز', labelEn: 'Focus' }],
  },
  {
    id: 'three',
    nameFa: 'گذشته، حال، آینده',
    nameEn: 'Past, Present, Future',
    descriptionFa: 'مروری سه‌مرحله‌ای بر ریشه، وضعیت اکنون و چشم‌انداز پیش‌رو.',
    positions: [
      { key: 'past', labelFa: 'گذشته', labelEn: 'Past' },
      { key: 'present', labelFa: 'حال', labelEn: 'Present' },
      { key: 'future', labelFa: 'چشم‌انداز آینده', labelEn: 'Outlook' },
    ],
  },
  {
    id: 'love',
    nameFa: 'تاروت عشق و رابطه',
    nameEn: 'Love & Connection',
    descriptionFa: 'نگاهی نمادین به احساس، پویایی رابطه و گام پیشنهادی.',
    positions: [
      { key: 'you', labelFa: 'احساس و نیاز تو', labelEn: 'Your Energy' },
      { key: 'dynamic', labelFa: 'فضای مشترک رابطه', labelEn: 'Dynamic' },
      { key: 'advice', labelFa: 'پیشنهاد برای تعادل', labelEn: 'Guidance' },
    ],
  },
  {
    id: 'career',
    nameFa: 'تاروت شغلی و مسیر',
    nameEn: 'Career & Path',
    descriptionFa: 'بررسی فرصت، مانع و جهت پیشنهادی در کار یا تحصیل.',
    positions: [
      { key: 'current', labelFa: 'جایگاه فعلی', labelEn: 'Current' },
      { key: 'challenge', labelFa: 'چالش اصلی', labelEn: 'Challenge' },
      { key: 'next', labelFa: 'گام بعدی', labelEn: 'Next Step' },
    ],
  },
  {
    id: 'finance',
    nameFa: 'تاروت مالی و منابع',
    nameEn: 'Resources & Finance',
    descriptionFa: 'تأمل در نحوه مدیریت منابع، ریسک و چشم‌انداز اقتصادی.',
    positions: [
      { key: 'base', labelFa: 'وضعیت منابع', labelEn: 'Foundation' },
      { key: 'caution', labelFa: 'نکته احتیاط', labelEn: 'Caution' },
      { key: 'growth', labelFa: 'فرصت رشد', labelEn: 'Growth' },
    ],
  },
  {
    id: 'crossroads',
    nameFa: 'چهارراه تصمیم (۵ کارتی)',
    nameEn: 'Crossroads (5 Cards)',
    descriptionFa: 'چیدمانی عمیق برای مقایسه وضعیت، مانع، منبع کمک و چشم‌انداز دو گزینه.',
    positions: [
      { key: 'core', labelFa: 'هسته موضوع', labelEn: 'Core' },
      { key: 'obstacle', labelFa: 'مانع یا چالش', labelEn: 'Obstacle' },
      { key: 'support', labelFa: 'نقطه اتکا', labelEn: 'Support' },
      { key: 'path_a', labelFa: 'درس صبر', labelEn: 'Pause Path' },
      { key: 'path_b', labelFa: 'چشم‌انداز حرکت', labelEn: 'Action Path' },
    ],
  },
];

export const TAROT_CARDS: TarotCard[] = [
  {
    id: 'fool',
    number: 0,
    nameFa: 'ابله (آغازگر)',
    nameEn: 'The Fool',
    keywordsFa: 'آغاز تازه · شجاعت · کنجکاوی',
    uprightFa: 'فصل تازه‌ای پیش روست؛ با ذهن باز و آمادگی برای یادگیری گام بردارید.',
    reversedFa: 'پیش از پریدن، زمین زیر پای خود را بررسی کنید تا شتاب‌زدگی زیان نزند.',
    loveFa: 'گشودگی برای آشنایی تازه یا تازه کردن فضای رابطه.',
    careerFa: 'شروع مسیر جدید، ایده خام یا تجربه متفاوت شغلی.',
    financeFa: 'ریسک کوچک آگاهانه خوب است؛ از خرج‌های ناگهانی بپرهیزید.',
    symbolTag: '0',
  },
  {
    id: 'magician',
    number: 1,
    nameFa: 'کیمیاگر (جادوگر)',
    nameEn: 'The Magician',
    keywordsFa: 'توانایی · ابتکار · تمرکز',
    uprightFa: 'ابزار لازم برای پیش‌برد نیتتان در دست خود شماست؛ ایده را به عمل تبدیل کنید.',
    reversedFa: 'انرژی پراکنده است؛ از وعده‌های ظاهراً جذاب اما بی‌بنیان دوری کنید.',
    loveFa: 'ابتکار عمل صادقانه و ارتباط روشن نتیجه خوبی دارد.',
    careerFa: 'زمان درخشش مهارت‌های شخصی و آغاز پروژه جدید.',
    financeFa: 'با خلاقیت و برنامه‌ریزی می‌توانید منابع موجود را بهینه کنید.',
    symbolTag: 'I',
  },
  {
    id: 'high-priestess',
    number: 2,
    nameFa: 'کاهنه اعظم',
    nameEn: 'The High Priestess',
    keywordsFa: 'شهود · سکوت · آگاهی نهان',
    uprightFa: 'پاسخ در شلوغی بیرون نیست؛ کمی درنگ کنید و به حس درونی و نشانه‌های آرام گوش دهید.',
    reversedFa: 'نادیده گرفتن اطلاعات یا پنهان‌کاری ممکن است باعث سوءتفاهم شود.',
    loveFa: 'صبر و شناخت آرام احساسات، عمق بیشتری می‌سازد.',
    careerFa: 'پیش از تصمیم نهایی منتظر روشن شدن کامل جزئیات بمانید.',
    financeFa: 'اسناد و شرایط پنهان قرارداد را بادقت بخوانید.',
    symbolTag: 'II',
  },
  {
    id: 'empress',
    number: 3,
    nameFa: 'ملکه (امپراتریس)',
    nameEn: 'The Empress',
    keywordsFa: 'فراوانی · خلاقیت · پرورش',
    uprightFa: 'دوره رشد، گرمی، زایش ایده‌ها و مراقبت از خود و اطرافیان آغاز شده است.',
    reversedFa: 'از وابستگی بیش از اندازه یا فراموش کردن نیازهای خود بکاهید.',
    loveFa: 'گرما، امنیت و مراقبت متقابل در رابطه پررنگ است.',
    careerFa: 'پروژه‌های خلاقانه و کارهایی که با حوصله رشد می‌کنند شکوفا می‌شوند.',
    financeFa: 'نشانه ثبات، پس‌انداز آگاهانه و بهبود تدریجی.',
    symbolTag: 'III',
  },
  {
    id: 'emperor',
    number: 4,
    nameFa: 'امپراتور',
    nameEn: 'The Emperor',
    keywordsFa: 'ساختار · نظم · مسئولیت',
    uprightFa: 'نظم، چارچوب روشن و تصمیم‌گیری منطقی امنیت و ثبات می‌آورد.',
    reversedFa: 'سخت‌گیری بیش از حد یا لجاجت می‌تواند فرصت همکاری را محدود کند.',
    loveFa: 'ایجاد مرزهای سالم و قابل اعتماد بودن پایه آرامش است.',
    careerFa: 'برنامه‌ریزی دقیق، مدیریت زمان و پذیرش نقش رهبری.',
    financeFa: 'بودجه‌بندی منظم و پرهیز از تصمیم‌های هیجانی.',
    symbolTag: 'IV',
  },
  {
    id: 'hierophant',
    number: 5,
    nameFa: 'مرشد (پاپ)',
    nameEn: 'The Hierophant',
    keywordsFa: 'سنت · آموزش · مشورت',
    uprightFa: 'بهره‌گیری از دانش افراد باتجربه، آموزش و روش‌های آزموده‌شده راهگشاست.',
    reversedFa: 'بازنگری در عادت‌های قدیمی و یافتن مسیر شخصی‌تر شاید لازم باشد.',
    loveFa: 'احترام به ارزش‌های مشترک و گفت‌وگو درباره انتظارهای واقعی.',
    careerFa: 'یادگیری رسمی، راهنمایی استاد یا رعایت استانداردهای حرفه‌ای.',
    financeFa: 'روش‌های محافظه‌کارانه و معتبر در این مرحله امن‌ترند.',
    symbolTag: 'V',
  },
  {
    id: 'lovers',
    number: 6,
    nameFa: 'عشاق (انتخاب)',
    nameEn: 'The Lovers',
    keywordsFa: 'پیوند · هم‌سویی · انتخاب آگاهانه',
    uprightFa: 'انتخابی میان دل و ارزش‌هایتان در پیش است؛ هماهنگی و صداقت راهنمای اصلی است.',
    reversedFa: 'ناهماهنگی در اولویت‌ها نیازمند گفت‌وگوی شفاف و بدون تعارف است.',
    loveFa: 'همدلی و تصمیم مشترک برای حرکت به مرحله بعدی رابطه.',
    careerFa: 'شراکت یا انتخاب میان دو مسیر کاری بر پایه ارزش‌های شخصی.',
    financeFa: 'در تصمیم‌های مالی مشترک شفافیت کامل را حفظ کنید.',
    symbolTag: 'VI',
  },
  {
    id: 'chariot',
    number: 7,
    nameFa: 'ارابه',
    nameEn: 'The Chariot',
    keywordsFa: 'اراده · حرکت · تمرکز',
    uprightFa: 'با هدایت نیروهای متضاد در یک جهت واحد، به پیشرفت ملموسی دست می‌یابید.',
    reversedFa: 'کشمکش ذهنی و نبود مسیر روشن باعث اتلاف انرژی می‌شود.',
    loveFa: 'نیاز به جهت‌گیری مشترک و احترام به سرعت یکدیگر.',
    careerFa: 'پیشرفت با پشتکار، انضباط و پایبندی به هدف.',
    financeFa: 'کنترل دقیق هزینه‌ها برای رسیدن به هدف مالی.',
    symbolTag: 'VII',
  },
  {
    id: 'strength',
    number: 8,
    nameFa: 'قدرت',
    nameEn: 'Strength',
    keywordsFa: 'شکیبایی · آرامش · خویشتن‌داری',
    uprightFa: 'قدرت حقیقی در آرامش، مهربانی و مدیریت ملایم هیجان‌هاست، نه سخت‌گیری.',
    reversedFa: 'خستگی یا شک به توان خود موقتی است؛ به خودتان فرصت بازیابی بدهید.',
    loveFa: 'بردباری و همدلی فشارهای مقطعی را فرو می‌نشاند.',
    careerFa: 'حل تنش محیط کار با خونسردی و اعتمادبه‌نفس آرام.',
    financeFa: 'پایداری و کنترل تکانه‌های خرید، نتیجه بلندمدت دارد.',
    symbolTag: 'VIII',
  },
  {
    id: 'hermit',
    number: 9,
    nameFa: 'زاهد (تأمل)',
    nameEn: 'The Hermit',
    keywordsFa: 'خلوت · بازنگری · خرد',
    uprightFa: 'زمانی برای فاصله گرفتن از شلوغی و یافتن پاسخ‌های روشن‌تر در درون خود.',
    reversedFa: 'انزوای طولانی ممکن است نگرانی را افزایش دهد؛ با دوست امین گفت‌وگو کنید.',
    loveFa: 'نیاز به فضای شخصی سالم برای شناخت نیازهای واقعی.',
    careerFa: 'بررسی دقیق مسیر فعلی پیش از برداشتن گام بزرگ.',
    financeFa: 'صرفه‌جویی، تحلیل آرام و پرهیز از خرید نمایشی.',
    symbolTag: 'IX',
  },
  {
    id: 'wheel',
    number: 10,
    nameFa: 'چرخ بخت',
    nameEn: 'Wheel of Fortune',
    keywordsFa: 'تغییر · چرخش · فرصت',
    uprightFa: 'شرایط در حال تغییر است؛ انعطاف‌پذیری به شما کمک می‌کند از موج تازه بهره ببرید.',
    reversedFa: 'در برابر تغییر مقاومت نکنید؛ چرخه‌های سخت نیز گذرا هستند.',
    loveFa: 'دگرگونی تازه یا مرحله‌ای متفاوت در پویایی رابطه.',
    careerFa: 'فرصتی غیرمنتظره یا جابه‌جایی مهم در برنامه کاری.',
    financeFa: 'نوسان طبیعی است؛ نقدینگی احتیاطی را حفظ کنید.',
    symbolTag: 'X',
  },
  {
    id: 'justice',
    number: 11,
    nameFa: 'عدالت',
    nameEn: 'Justice',
    keywordsFa: 'انصاف · شفافیت · پاسخگویی',
    uprightFa: 'نتیجه متناسب با شفافیت، اسناد روشن و انصاف خواهد بود.',
    reversedFa: 'به بررسی بی‌طرفانه ماجرا نیاز است تا تصمیمی ناعادلانه گرفته نشود.',
    loveFa: 'توازن میان دادن و گرفتن و گفت‌وگوی منصفانه.',
    careerFa: 'ارزیابی، قرارداد، یا تصمیمی که نیازمند دقت حقوقی است.',
    financeFa: 'حسابرسی دقیق و رعایت کامل تعهدات مالی.',
    symbolTag: 'XI',
  },
  {
    id: 'hanged-man',
    number: 12,
    nameFa: 'مرد آویخته (مکث)',
    nameEn: 'The Hanged Man',
    keywordsFa: 'مکث · زاویه تازه · رهاسازی',
    uprightFa: 'ایست موقت نشانه شکست نیست؛ از زاویه‌ای تازه به موضوع نگاه کنید.',
    reversedFa: 'تعویق بی‌هدف ممکن است شما را از عمل بازدارد؛ تصمیم را شفاف کنید.',
    loveFa: 'تأمل و پذیرش تفاوت دیدگاه‌ها فشار را کم می‌کند.',
    careerFa: 'توقف کوتاه برای یادگیری یا بازطراحی راهبرد.',
    financeFa: 'بهتر است خرید یا سرمایه‌گذاری بزرگ را موقتاً بسنجید.',
    symbolTag: 'XII',
  },
  {
    id: 'death',
    number: 13,
    nameFa: 'تحول (پایان فصل)',
    nameEn: 'Death',
    keywordsFa: 'دگرگونی · پایان عادت · نوزایی',
    uprightFa: 'در معنای نمادین تاروت، این کارت نشانه پایان فصلی قدیمی و گشوده شدن فضای نو است.',
    reversedFa: 'ترس از رها کردن آنچه دیگر کارایی ندارد روند تازه را کند می‌کند.',
    loveFa: 'تغییر الگوی ارتباطی قدیمی برای رشد تازه.',
    careerFa: 'اتمام یک پروژه یا نقش برای ورود به فصل دیگر.',
    financeFa: 'تغییر سبک مدیریت هزینه و کنار گذاشتن عادت زیانبار.',
    symbolTag: 'XIII',
  },
  {
    id: 'temperance',
    number: 14,
    nameFa: 'اعتدال',
    nameEn: 'Temperance',
    keywordsFa: 'تعادل · ترکیب · صبوری',
    uprightFa: 'میانه‌روی و ترکیب هوشمندانه گزینه‌های موجود آرامش و پایداری می‌آورد.',
    reversedFa: 'افراط و تفریط انرژی را فرسوده می‌کند؛ تعادل را بازیابید.',
    loveFa: 'هم‌آهنگی آرام و گذشت متقابل.',
    careerFa: 'پیشرفت مرحله‌به‌مرحله و همکاری متعادل.',
    financeFa: 'تقسیم متوازن منابع میان هزینه، پس‌انداز و رشد.',
    symbolTag: 'XIV',
  },
  {
    id: 'devil',
    number: 15,
    nameFa: 'وابستگی (سایه)',
    nameEn: 'The Devil',
    keywordsFa: 'عادت محدودکننده · آگاهی · رهایی',
    uprightFa: 'نماد عادت‌ها یا وابستگی‌هایی است که اختیار را محدود می‌کنند؛ آگاهی نخستین گام رهایی است.',
    reversedFa: 'نشانه‌ای از شکستن الگوهای ناسالم و بازیافتن آزادی انتخاب.',
    loveFa: 'مراقب وابستگی عاطفی یک‌طرفه یا کنترل‌گری باشید.',
    careerFa: 'دوری از فشار بیش‌ازحد و قراردادهای محدودکننده.',
    financeFa: 'بررسی دقیق بدهی‌ها و پرهیز از خرج‌های هیجانی.',
    symbolTag: 'XV',
  },
  {
    id: 'tower',
    number: 16,
    nameFa: 'برج (بیداری)',
    nameEn: 'The Tower',
    keywordsFa: 'تکان ناگهانی · شفاف‌سازی · بازسازی',
    uprightFa: 'ساختارهای ناپایدار فرومی‌ریزند تا زمینه برای بنایی صادقانه و محکم‌تر باز شود.',
    reversedFa: 'بازنگری پیشگیرانه می‌تواند شدت تغییرات ناگهانی را کم کند.',
    loveFa: 'روشن شدن ناگهانی یک موضوع که نیاز به گفت‌وگوی بالغانه دارد.',
    careerFa: 'تغییر سریع برنامه؛ با انعطاف و برنامه پشتیبان عمل کنید.',
    financeFa: 'حفظ ذخیره امن برای رویدادهای پیش‌بینی‌نشده.',
    symbolTag: 'XVI',
  },
  {
    id: 'star',
    number: 17,
    nameFa: 'ستاره',
    nameEn: 'The Star',
    keywordsFa: 'امید · التیام · الهام',
    uprightFa: 'پس از روزهای پرآشوب، آرامش، امید واقعی و روشنی راه دوباره بازمی‌گردد.',
    reversedFa: 'خستگی ذهنی را جدی بگیرید و با گام‌های کوچک امید را تغذیه کنید.',
    loveFa: 'بهبود تدریجی، اعتماد تازه و آرامش عاطفی.',
    careerFa: 'الهام برای پروژه تازه و هم‌سویی با هدف بلندمدت.',
    financeFa: 'روند متعادل و پرامید با صبر و برنامه‌ریزی.',
    symbolTag: 'XVII',
  },
  {
    id: 'moon',
    number: 18,
    nameFa: 'ماه',
    nameEn: 'The Moon',
    keywordsFa: 'ابهام · تخیل · احساس',
    uprightFa: 'همه‌چیز هنوز شفاف نیست؛ احساسات و حدس‌ها را از واقعیت‌های روشن جدا کنید.',
    reversedFa: 'پرده ابهام کنار می‌رود و تصویر واقعی‌تر نمایان می‌شود.',
    loveFa: 'از نتیجه‌گیری بدون گفت‌وگوی مستقیم بپرهیزید.',
    careerFa: 'شفاف‌سازی انتظارها و پرهیز از شایعه در محیط کار.',
    financeFa: 'پیش از تصمیم مالی مهم، داده‌های واقعی را بررسی کنید.',
    symbolTag: 'XVIII',
  },
  {
    id: 'sun',
    number: 19,
    nameFa: 'خورشید',
    nameEn: 'The Sun',
    keywordsFa: 'روشنی · نشاط · کامیابی',
    uprightFa: 'شفافیت، شادمانی، انرژی مثبت و دیده شدن نتیجه تلاش‌ها.',
    reversedFa: 'موفقیت نزدیک است؛ تنها مراقب خستگی یا عجله باشید.',
    loveFa: 'گرمی، صداقت و لحظه‌های سرشار از اطمینان.',
    careerFa: 'نتیجه روشن، رشد و قدردانی از کار شما.',
    financeFa: 'نشانه ثبات و جریان سالم مالی.',
    symbolTag: 'XIX',
  },
  {
    id: 'judgement',
    number: 20,
    nameFa: 'داوری (بیداری)',
    nameEn: 'Judgement',
    keywordsFa: 'جمع‌بندی · بازبینی · دعوت تازه',
    uprightFa: 'زمان جمع‌بندی تجربه‌های گذشته و گرفتن تصمیمی آگاهانه برای مرحله بعد است.',
    reversedFa: 'از خودسرزنشی مداوم دست بکشید تا بتوانید پیش بروید.',
    loveFa: 'گفت‌وگوی صادقانه درباره آینده مشترک.',
    careerFa: 'ارزیابی دستاوردها و آمادگی برای نقش جدید.',
    financeFa: 'بازبینی گزارش مالی و اصلاح اولویت‌ها.',
    symbolTag: 'XX',
  },
  {
    id: 'world',
    number: 21,
    nameFa: 'جهان',
    nameEn: 'The World',
    keywordsFa: 'تکمیل · یکپارچگی · دستاورد',
    uprightFa: 'چرخه‌ای مهم با موفقیت و آموخته‌های ارزشمند به پایان می‌رسد.',
    reversedFa: 'برای بستن کامل این فصل، چند جزئیات آخر را تکمیل کنید.',
    loveFa: 'حس کامل بودن، احترام متقابل و چشم‌انداز گسترده.',
    careerFa: 'پایان موفق پروژه بزرگ و آمادگی برای افق‌های وسیع‌تر.',
    financeFa: 'ثبات نسبی و نتیجه شیرین برنامه‌ریزی بلندمدت.',
    symbolTag: 'XXI',
  },
];

export const ALL_TAROT_CARDS: TarotCard[] = [
  ...TAROT_CARDS.map((card) => ({ ...card, arcana: 'major' as const, suit: 'major' as const })),
  ...MINOR_ARCANA_CARDS,
];

export function drawTarotSpread(spreadId: TarotSpreadId, deckMode: TarotDeckMode = 'full') {
  const spread = TAROT_SPREADS.find((s) => s.id === spreadId) ?? TAROT_SPREADS[1];
  const sourceDeck = deckMode === 'major' ? TAROT_CARDS : ALL_TAROT_CARDS;
  const pool = [...sourceDeck];
  const items = spread.positions.map((pos) => {
    const idx = Math.floor(Math.random() * pool.length);
    const card = pool.splice(idx, 1)[0];
    const reversed = Math.random() < 0.28;
    return { pos, card, reversed };
  });

  const reversedCount = items.filter((i) => i.reversed).length;
  const synthesis =
    items.length === 1
      ? `کارت «${items[0].card.nameFa}»${items[0].reversed ? ' (معکوس)' : ''} یادآور تمرکز بر «${items[0].card.keywordsFa}» است.`
      : `هم‌نشینی «${items.map((i) => i.card.nameFa).join('»، «')}» ${
          reversedCount >= 2
            ? 'نیاز به درنگ، بازنگری و پرهیز از شتاب پیش از اقدام نهایی را برجسته می‌کند.'
            : 'از پیوستگی تجربه گذشته و انتخاب آگاهانه امروز به سوی چشم‌اندازی روشن حکایت دارد.'
        }`;

  return { spread, items, synthesis };
}
