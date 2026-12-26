export interface EncyclopediaArticle {
  slug: string;
  category:
    | 'evil-eye'
    | 'luck'
    | 'magic-history'
    | 'animals'
    | 'home'
    | 'love'
    | 'numbers'
    | 'legends';
  titleFa: string;
  titleEn: string;
  summaryFa: string;
  summaryEn: string;
  contentFa: string;
  contentEn: string;
  culturalNoteFa: string;
  sources: string;
  authorName: string;
}

export const ENCYCLOPEDIA_CATEGORIES = [
  { id: 'all', labelFa: 'همه موضوعات', labelEn: 'All Topics' },
  { id: 'evil-eye', labelFa: 'چشم‌زخم و باورهای محافظتی', labelEn: 'Evil Eye & Protection' },
  { id: 'luck', labelFa: 'خوش‌شانسی و بدشانسی', labelEn: 'Luck & Superstitions' },
  { id: 'magic-history', labelFa: 'تاریخچه جادو، طلسم و تعویذ', labelEn: 'Magic & Talismans History' },
  { id: 'animals', labelFa: 'حیوانات و نشانه‌ها', labelEn: 'Animals & Omens' },
  { id: 'home', labelFa: 'خانه و اشیای روزمره', labelEn: 'Home & Objects' },
  { id: 'love', labelFa: 'عشق، ازدواج و بخت', labelEn: 'Love & Marriage' },
  { id: 'numbers', labelFa: 'اعداد، حروف و نمادشناسی', labelEn: 'Numbers & Symbols' },
  { id: 'legends', labelFa: 'افسانه‌ها و داستان‌های رازآلود', labelEn: 'Legends & Folklore' },
];

export const ENCYCLOPEDIA_ARTICLES: EncyclopediaArticle[] = [
  {
    slug: 'evil-eye-history',
    category: 'evil-eye',
    titleFa: 'چشم‌زخم چیست و چگونه در تمدن‌ها شکل گرفت؟',
    titleEn: 'What Is the Evil Eye Across Civilizations?',
    summaryFa: 'نگاهی تاریخی و مردم‌شناختی به یکی از کهن‌ترین باورهای مشترک در مدیترانه، ایران، آناتولی و شمال آفریقا.',
    summaryEn: 'A historical look at one of the oldest shared protective beliefs across Iran, Anatolia, and the Mediterranean.',
    contentFa:
      'پاسخ کوتاه: باور به چشم‌زخم (نگاه حسادت‌آمیز که در فرهنگ عامیانه عامل آسیب یا بدشانسی تصور می‌شد) دست‌کم از دوران سومریان و مصر باستان ثبت شده است.\n\nدر ایران این باور با آیین‌های محلی مانند دود کردن اسپند و خواندن دعاهای خیر همراه است. در ترکیه مهره آبی‌رنگ «نظر» (Nazar Boncuğu) در خانه‌ها و هدیه‌ها دیده می‌شود و در یونان همان نماد با نام «ماتی» شناخته می‌شود. در کشورهای عربی و شمال آفریقا نیز نماد «دست حمسا» یا خمسه برای محافظت نمادین رایج است.\n\nنکته علمی: هیچ پژوهش مستند علمی اثر فیزیکی نگاه را تأیید نکرده است؛ مردم‌شناسان این باور را راهی فرهنگی برای مدیریت حسادت، ترس از تغییر ناگهانی و نیاز انسان به احساس امنیت می‌دانند.',
    contentEn:
      'Belief in the evil eye dates back thousands of years to ancient Mesopotamia and Egypt. Today it appears as Iran’s rue smoke traditions, Turkey’s blue Nazar bead, Greece’s Mati, and the Hamsa hand across North Africa and the Levant. Anthropologists interpret these symbols as cultural expressions of social caution and reassurance rather than measurable physical forces.',
    culturalNoteFa: 'هدف این مقاله معرفی میراث فرهنگی است و به هیچ وجه وعده رفع مشکلات واقعی از طریق اشیا یا طلسم نمی‌دهد.',
    sources: 'دائرةالمعارف مردم‌شناسی خاورمیانه؛ موزه باستان‌شناسی آناتولی',
    authorName: 'تحریریه فالگیر',
  },
  {
    slug: 'hamsa-and-blue-eye',
    category: 'evil-eye',
    titleFa: 'مهره چشم آبی و نماد دست حمسا چه تفاوتی دارند؟',
    titleEn: 'Blue Eye Bead vs. The Hamsa Hand',
    summaryFa: 'ریشه نمادشناسی دو نقش مشهور محافظتی در خاورمیانه و شمال آفریقا.',
    summaryEn: 'Origins and symbolism behind two iconic protective motifs.',
    contentFa:
      'مهره چشم آبی بیشتر در ترکیه، یونان و مناطق مدیترانه‌ای ریشه دارد و رنگ لاجوردی آن از دوران فنیقی‌ها با آسمان و دفع نگاه منفی پیوند خورده است. در مقابل، دست حمسا (خمسه) شکل یک کف دست متقارن است که در تاریخ شمال آفریقا و خاورمیانه با مفهوم «پنج»، خیرخواهی، محافظت و تعادل شناخته می‌شود.\n\nهر دو نماد امروزه بیشتر جنبه هنری، هویتی و تزئینی در فرهنگ عامه دارند.',
    contentEn:
      'While the blue glass Nazar bead traces its cobalt heritage to Phoenician and Anatolian glassmaking, the Hamsa depicts a symmetrical open palm historically linked to blessing and hospitality across North Africa and the Middle East.',
    culturalNoteFa: 'تفسیر این نمادها میان اقوام و مذاهب مختلف متفاوت است.',
    sources: 'مطالعات هنرهای تزئینی شرق مدیترانه',
    authorName: 'تحریریه فالگیر',
  },
  {
    slug: 'breaking-mirror',
    category: 'luck',
    titleFa: 'شکستن آینه و باور به هفت سال بدشانسی از کجا آمد؟',
    titleEn: 'Where Did the Broken Mirror Superstition Come From?',
    summaryFa: 'ردپای تاریخ رومیان باستان و گرانی آینه‌های شیشه‌ای در شکل‌گیری این باور معروف.',
    summaryEn: 'Tracing the myth back to ancient Rome and the economic cost of early glass mirrors.',
    contentFa:
      'پاسخ کوتاه: رومیان باستان باور داشتند که بازتاب چهره در آینه بخشی از روح را نمایش می‌دهد و دوره بازسازی بدن انسان را هفت سال می‌پنداشتند.\n\nدر کنار این افسانه، دلیل بسیار عملی‌تری هم وجود داشت: در قرون گذشته ساخت آینه شیشه‌ای بسیار گران‌بها بود و شکستن آن خسارت مالی سنگینی داشت. ایجاد ترس درباره بدشانسی کمک می‌کرد خدمتکاران و اعضای خانواده با احتیاط بیشتری از آن مراقبت کنند.',
    contentEn:
      'Ancient Romans linked reflections to renewal cycles of seven years, while practical economics amplified the myth: handcrafted glass mirrors were extraordinarily expensive, so superstition encouraged careful handling.',
    culturalNoteFa: 'شکستن آینه هیچ پیامد جادویی ندارد؛ تنها مراقب خرده‌شیشه‌ها برای جلوگیری از آسیب باشید.',
    sources: 'تاریخ آینه‌سازی در اروپا و منابع فولکلور روم',
    authorName: 'تحریریه فالگیر',
  },
  {
    slug: 'numbers-13-7-4',
    category: 'luck',
    titleFa: 'چرا عدد ۱۳، ۷ و ۴ در فرهنگ‌های مختلف معنای متفاوتی دارند؟',
    titleEn: 'Why Numbers 13, 7, and 4 Carry Different Meanings',
    summaryFa: 'مقایسه عددشناسی فرهنگی در ایران، اروپا، چین و ژاپن.',
    summaryEn: 'Comparing cultural attitudes toward 13, 7, and 4 across continents.',
    contentFa:
      'عدد ۷ در ایران و بسیاری از فرهنگ‌های باستانی (هفت آسمان، هفت شهر عشق، هفت‌سین) نماد کمال و نیک‌یمنی بوده است. عدد ۱۳ در غرب به دلیل روایت‌های تاریخی و میانی به «نحس» شهرت یافت؛ در حالی که در ایتالیا گاهی ۱۷ چنین شهرتی دارد و در ایران روز سیزده‌بدر روزی برای رفتن به طبیعت است.\n\nدر شرق آسیا به‌ویژه چین و ژاپن، عدد ۴ به دلیل شباهت تلفظ با واژه مرگ پرهیز می‌شود و در مقابل عدد ۸ نماد رونق و بخت نیک است.',
    contentEn:
      'While 7 signifies wholeness in Persian and Western lore, 13 holds varied reputations across Europe and Iran’s Sizdah Bedar. In China and Japan, phonetic similarities shape reverence for 8 and avoidance of 4.',
    culturalNoteFa: 'هیچ عددی ذاتاً خوش‌یمن یا بدیمن نیست؛ معناها حاصل زبان و تاریخ هر جامعه‌اند.',
    sources: 'کتاب تاریخ اعداد و فرهنگ ملل',
    authorName: 'تحریریه فالگیر',
  },
  {
    slug: 'spilling-salt-horseshoe-clover',
    category: 'luck',
    titleFa: 'ریختن نمک، نعل اسب، شبدر چهاربرگ و دست زدن به چوب',
    titleEn: 'Spilled Salt, Horseshoes, Clovers, and Knocking on Wood',
    summaryFa: 'چهار باور رایج روزمره و ریشه‌های تاریخی شگفت‌انگیزشان.',
    summaryEn: 'Practical historical origins behind four everyday luck symbols.',
    contentFa:
      'نمک در جهان باستان چنان ارزشمند بود که بخش مهمی از دستمزد سربازان را با آن می‌پرداختند؛ پس ریختن آن نشانه اسراف و ضرر بود. نعل اسب به دلیل شکل هلالی و جنس آهن در ادبیات قدیم اروپا محافظ خانه دانسته می‌شد. شبدر چهاربرگ صرفاً به خاطر کمیابی طبیعی‌اش به نشانه بخت خوب مشهور شد و «زدن به چوب» به سنت‌های باستانی احترام به درختان و طبیعت بازمی‌گردد.',
    contentEn:
      'Salt was once precious enough to serve as wages; horseshoes symbolized durable iron craft; four-leaf clovers owe their fame to rarity; knocking on wood echoes ancient woodland folklore.',
    culturalNoteFa: 'تمامی این نشانه‌ها امروزه بخشی از تاریخ زبان و استعاره‌های فرهنگی هستند.',
    sources: 'فرهنگ ریشه‌های خرافات اروپایی',
    authorName: 'تحریریه فالگیر',
  },
  {
    slug: 'history-of-alchemy-and-talismans',
    category: 'magic-history',
    titleFa: 'تاریخچه کیمیاگری، تعویذهای تاریخی و کتاب‌های رمزآلود',
    titleEn: 'History of Alchemy and Historical Talismans',
    summaryFa: 'مروری علمی و تاریخی بر چگونگی پیوند کیمیاگری با آغاز شیمی مدرن و هنرهای باستانی.',
    summaryEn: 'How ancient alchemy bridged symbolic manuscripts and modern chemistry.',
    contentFa:
      'در قرون میانه، کیمیاگری نه صرفاً افسانه تبدیل مس به طلا، بلکه آمیزه‌ای از آزمایش‌های واقعی تقطیر، آلیاژسازی، پزشکی سنتی و فلسفه نمادین بود. دانشمندانی مانند جابر بن حیان و زکریای رازی ابزارهایی پدید آوردند که زیربنای شیمی نوین شد.\n\nتعویذها و نقش‌های هندسی موزه‌ها نیز اسنادی ارزشمند برای شناخت نگرانی‌ها، هنر خوشنویسی و زبان مردم در گذشته‌اند.',
    contentEn:
      'Medieval alchemy blended early laboratory distillation and metallurgy with philosophical metaphor. Historical amulets preserved in museums act as cultural records of art, literacy, and everyday fears.',
    culturalNoteFa: 'این مقاله رویکردی تاریخی دارد و هیچ آموزش جادویی یا ادعای قدرت ماورایی ارائه نمی‌دهد.',
    sources: 'تاریخ علم در تمدن اسلامی و مجموعه نسخه‌های خطی کتابخانه‌های ملی',
    authorName: 'تحریریه فالگیر',
  },
  {
    slug: 'black-cat-owl-raven',
    category: 'animals',
    titleFa: 'کلاغ، جغد و گربه سیاه؛ بدیمن یا نماد خرد؟',
    titleEn: 'Crows, Owls, and Black Cats: Omens or Wisdom?',
    summaryFa: 'چرا یک حیوان در یک کشور نشانه خوش‌شانسی و در کشور دیگر نماد نگرانی است؟',
    summaryEn: 'How cultural framing transforms the same animal into a lucky or ominous symbol.',
    contentFa:
      'گربه سیاه در برخی روایت‌های اروپای قرون وسطی بدشانسی تلقی می‌شد، اما در بریتانیا، ژاپن و میان دریانوردان باستان اغلب نماد بخت خوب و نگهبانی از کشتی بود. جغد در یونان باستان نماد الهه خرد (آتنا) است و در بسیاری از افسانه‌های محلی ایران تنها به دلیل حضور شبانه و صدای خاصش با قصه‌های رازآلود پیوند خورده است.\n\nکلاغ نیز در افسانه‌های اسکاندیناوی پیام‌آور آگاهی و حافظه و در ادبیات عامیانه گاه خبررسان تغییر است.',
    contentEn:
      'Black cats symbolize good fortune among sailors and in Japan, owls embody wisdom in classical Greece, and ravens represent memory in Norse myth—demonstrating how perception varies dramatically by culture.',
    culturalNoteFa: 'حیوانات هیچ نقشی در بدشانسی ندارند؛ حفاظت از جانداران ارزشمند و اخلاقی است.',
    sources: 'اسطوره‌شناسی تطبیقی حیوانات',
    authorName: 'تحریریه فالگیر',
  },
  {
    slug: 'home-objects-salt-key-mirror',
    category: 'home',
    titleFa: 'نمادشناسی اشیای خانه: کلید، آینه، شمع و آستانه در',
    titleEn: 'Everyday Home Symbols: Keys, Mirrors, Candles & Thresholds',
    summaryFa: 'چرا آستانه در، ساعت و کلید در قصه‌ها و باورهای روزمره اهمیت دارند؟',
    summaryEn: 'Why doorways, mirrors, and keys loom large in folklore and literature.',
    contentFa:
      'آستانه در در بسیاری از فرهنگ‌ها مرز میان فضای امن خانه و دنیای ناشناخته بیرون محسوب می‌شده است؛ به همین دلیل سنت‌هایی مانند «دست ندادن روی آستانه در» در روسیه یا «گل‌باران کردن درگاه» در هند شکل گرفتند. کلید در هنر و ادبیات نشانه دسترسی به آگاهی و حل گره است و شمع در فرهنگ‌های گوناگون استعاره از امید، تمرکز و یادبود است.',
    contentEn:
      'Thresholds mark the boundary between sanctuary and the outside world, explaining countless customs from Moscow doorways to Indian rangoli greetings.',
    culturalNoteFa: 'کاربرد صحیح و ایمن اشیای خانه مهم‌ترین عامل آرامش محیط زندگی است.',
    sources: 'مردم‌شناسی فضای سکونت',
    authorName: 'تحریریه فالگیر',
  },
  {
    slug: 'angel-numbers-and-abjad',
    category: 'numbers',
    titleFa: 'معنی اعداد تکرارشونده (۱۱۱، ۲۲۲، ۷۷۷) و حساب ابجد',
    titleEn: 'Angel Numbers (111, 222, 777) and Classical Abjad',
    summaryFa: 'مروری بر تفاوت عددشناسی مدرن و سنت کهن ابجد در ادب فارسی.',
    summaryEn: 'Comparing modern angel-number reflection with traditional Persian Abjad numerology.',
    contentFa:
      'در عددشناسی مدرن، دیدن ساعت‌های تکرارشونده مانند ۱۱:۱۱ یا ۲۲۲ به یادآوری توجه به لحظه اکنون تعبیر می‌شود. در مقابل، «حساب ابجد» نظام تاریخی ارزش‌گذاری عددی بر ۲۸ حرف الفباست که در ادبیات کلاسیک فارسی برای ثبت تاریخ ساخت بناها و اشعار (ماده‌تاریخ) به کار می‌رفت.\n\nدر بخش ابزارهای فالگیر می‌توانید از ماشین‌حساب ابجد و عددشناسی نام و تاریخ تولد به‌صورت سرگرمی و فرهنگی استفاده کنید.',
    contentEn:
      'Modern repeating-number lore encourages mindful pauses, while classical Abjad assigned numerical values to letters—historically used by Persian poets to encode architectural dates in verse.',
    culturalNoteFa: 'اعداد تکرارشونده بیشتر ناشی از توجه گزینشی ذهن (پدیده بادر-ماینهوف) هستند و آینده را تعیین نمی‌کنند.',
    sources: 'تاریخ ادبیات فارسی و شناخت ماده‌تاریخ',
    authorName: 'تحریریه فالگیر',
  },
  {
    slug: 'simorgh-and-mystic-legends',
    category: 'legends',
    titleFa: 'افسانه سیمرغ، ققنوس و موجودات شگفت‌انگیز ادبیات',
    titleEn: 'Simorgh, Phoenix, and Legendary Creatures',
    summaryFa: 'سفری به دنیای اساطیر مشترک ایران، مصر و یونان.',
    summaryEn: 'Exploring shared mythic birds and symbolic tales across Iran, Egypt, and Greece.',
    contentFa:
      'سیمرغ در شاهنامه فردوسی نگهبان و درمانگر، و در منطق‌الطیر عطار نماد وحدت و کشف حقیقت در درون انسان است. در فرهنگ مصر و یونان نیز «ققنوس» نماد برخاستن دوباره از میان خاکستر سختی‌هاست. این داستان‌های کهن نه گزارش تاریخی، بلکه گنجینه‌ای از استعاره‌های امید و تاب‌آوری‌اند.',
    contentEn:
      'In Ferdowsi’s Shahnameh and Attar’s Conference of the Birds, the Simorgh evolves from mythic guardian into an allegory for inner unity—echoing the Egyptian and Greek Phoenix.',
    culturalNoteFa: 'محتوای افسانه‌ای و اسطوره‌ای برای شناخت ادبیات و تخیل کهن ارائه می‌شود و از گزارش تاریخی متمایز است.',
    sources: 'شاهنامه فردوسی؛ منطق‌الطیر عطار نیشابوری',
    authorName: 'تحریریه فالگیر',
  },
  {
    slug: 'love-marriage-rituals-worldwide',
    category: 'love',
    titleFa: 'آیین‌های سنتی عشق، ازدواج و باورهای بخت‌گشایی در جهان',
    titleEn: 'Traditional Marriage Rituals & Love Symbols Worldwide',
    summaryFa: 'از سفره عقد و آینه و شمعدان در ایران تا حلقه ازدواج رومی و گره‌های قرمز شرق آسیا.',
    summaryEn: 'From Iran’s Sofreh Aghd mirror to Roman wedding rings and East Asian red threads.',
    contentFa:
      'سفره عقد ایرانی سرشار از نمادهای فرهنگی مانند آینه (روشنایی)، تخم‌مرغ و بادام (باروری)، عسل (شیرینی) و قرآن است. در روم باستان، باور به «رگ عشق» در انگشت چهارم دست چپ شکل‌گیری سنت حلقه ازدواج را تقویت کرد. در ژاپن و چین نیز افسانه «نخ قرمز سرنوشت» می‌گوید پیوندهای عمیق انسانی فراتر از زمان و مکان شکل می‌گیرند.',
    contentEn:
      'Wedding symbols across cultures celebrate harmony and hope—from Iran’s mirrored Sofreh Aghd and sweet honey, to the Roman ring-finger tradition and the East Asian myth of the Red Thread of Fate.',
    culturalNoteFa: 'این مقاله نگاهی مردم‌شناختی به آیین‌های شاد ازدواج است و ادعای پیش‌بینی زمان ازدواج یا تغییر احساس دیگران ندارد.',
    sources: 'پژوهش‌های آیین‌های ازدواج در ایران و مدیترانه',
    authorName: 'تحریریه فالگیر',
  },
  {
    slug: 'knock-on-wood-umbrella-sneeze',
    category: 'luck',
    titleFa: 'چرا به چوب می‌زنیم؟ ریشه عطسه، خارش دست و باز کردن چتر در خانه',
    titleEn: 'Knocking on Wood, Indoor Umbrellas & Sneezing Lore',
    summaryFa: 'تاریخچه واقعی باورهای روزمره‌ای که هنوز در گفت‌وگوهای دوستانه تکرار می‌شوند.',
    summaryEn: 'Origins of everyday superstitions like knocking on wood, sneezing cues, and opening umbrellas indoors.',
    contentFa:
      'باز کردن چتر در فضای بسته در دوره ویکتوریایی اروپا به دلیل فنرهای فلزی خطرناک چترها می‌توانست به اشیا یا افراد آسیب بزند؛ به همین دلیل این هشدار عملی کم‌کم به باور بدشانسی تبدیل شد. در ایران باور به «صبر آمدن» هنگام عطسه ریشه در احتیاط و درنگ کوتاه پیش از تصمیم دارد و «زدن به چوب» در بسیاری از فرهنگ‌ها با احترام کهن به درختان مقدس پیوند دارد.',
    contentEn:
      'Opening an umbrella indoors likely became discouraged in Victorian England due to rigid metal spokes hurting people or breaking lamps. Knocking on wood echoes ancient European tree reverence.',
    culturalNoteFa: 'بسیاری از باورهای عامیانه در آغاز راه‌حل‌های ایمنی یا نشانه‌های ادب اجتماعی بوده‌اند.',
    sources: 'تاریخ فولکلور اروپا و فرهنگ مردم ایران',
    authorName: 'تحریریه فالگیر',
  },
  {
    slug: 'historical-folklore-genies-fairies',
    category: 'magic-history',
    titleFa: 'افسانه‌های جن، پری و کتاب‌های رمزآلود در تاریخ ادبیات',
    titleEn: 'Djinn, Fairies & Mythic Books in Literary History',
    summaryFa: 'بررسی تفاوت باورهای عامیانه با تاریخ واقعی در داستان‌های کهن شرقی و غربی.',
    summaryEn: 'A literary and historical overview of mythic beings and grimoires across Eastern and Western tales.',
    contentFa:
      'در داستان‌های هزارویک‌شب و افسانه‌های فارسی، «پری» اغلب موجودی بالدار و زیبا و «دیو» نماد موانع و ترس‌های درونی بوده است. در اروپای قرون وسطی نیز «گریموارها» کتاب‌های گردآوری‌کننده دستورهای نمادین و ستاره‌شناسی قدیم بودند. این آثار امروز به عنوان میراث ادبی، هنری و مردم‌شناسی مطالعه می‌شوند.',
    contentEn:
      'From One Thousand and One Nights to medieval European folktales, stories of fairies, djinn, and arcane manuscripts served as moral fables and imaginative storytelling.',
    culturalNoteFa: 'فالگیر هیچ آموزش یا تبلیغی برای سحر، طلسم یا وعده‌های آسیب‌زا و غیرواقعی ارائه نمی‌دهد.',
    sources: 'هزارویک‌شب؛ تاریخ فرهنگ عامه خاورمیانه',
    authorName: 'تحریریه فالگیر',
  },
  {
    slug: 'birds-bees-butterfly-omens',
    category: 'animals',
    titleFa: 'پروانه، زنبور و کبوتر؛ پیام‌آوران کوچک در باورهای کهن',
    titleEn: 'Butterflies, Bees & Doves in Traditional Lore',
    summaryFa: 'چگونه انسان‌های باستان حضور ناگهانی حشرات و پرندگان را با مهمان و خبر پیوند دادند؟',
    summaryEn: 'How ancient traditions associated butterflies, bees, and doves with visits, change, and hope.',
    contentFa:
      'در ایران و برخی کشورهای اروپایی، نشستن پروانه در خانه اغلب نماد دگرگونی لطیف یا یادآور خاطره عزیزان دانسته می‌شود. ورود زنبور به خانه در فولکلور قدیم اروپا نشانه رسیدن مهمان یا خیر بوده است. کبوتر نیز تقریباً در سراسر جهان نماد صلح، وفاداری و رساندن پیام است.',
    contentEn:
      'Butterflies symbolize transformation, bees have historically signaled unexpected guests, and doves stand worldwide for peace and loyalty.',
    culturalNoteFa: 'این تعبیرها بخشی از شاعرانگی فرهنگ عامه هستند و مبنای پیش‌بینی واقعی ندارند.',
    sources: 'نمادشناسی حیوانات در فرهنگ جهان',
    authorName: 'تحریریه فالگیر',
  },
  {
    slug: 'clock-shoes-broom-home-lore',
    category: 'home',
    titleFa: 'ساعت ایستاده، کفش روی میز و جارو زدن شبانه در باورهای خانه',
    titleEn: 'Stopped Clocks, Shoes on Tables & Night Sweeping',
    summaryFa: 'مروری بر عادت‌های نمادین مربوط به نظم، زمان و رفت‌وآمد در فضای خانه.',
    summaryEn: 'Exploring domestic folklore surrounding time, hospitality, and sweeping at night.',
    contentFa:
      'در قدیم که روشنایی شب محدود به شمع و چراغ نفتی بود، جارو زدن شبانه می‌توانست باعث گم شدن سکه‌ها یا اشیای ریز در تاریکی شود و همین دلیل عملی کم‌کم به باور عامیانه تبدیل شد. همچنین درباره ساعت ایستاده، برخی آن را یادآور گره‌خوردن زمان می‌دانستند؛ در حالی که از نظر امروزی صرفاً نشانه نیاز به تعمیر یا تعویض باتری است.',
    contentEn:
      'Sweeping at night was historically discouraged when dim oil lamps made it easy to accidentally sweep away dropped coins or jewelry. Folklore often preserves old practical wisdom.',
    culturalNoteFa: 'توضیح علمی و تاریخی به ما کمک می‌کند میان زیبایی‌های فرهنگی و ترس‌های بی‌دلیل تفاوت بگذاریم.',
    sources: 'مطالعات مردم‌شناسی زندگی روزمره',
    authorName: 'تحریریه فالگیر',
  },
  {
    slug: 'legend-of-atlantis-and-lost-cities',
    category: 'legends',
    titleFa: 'آتلانتیس، شهرهای گمشده و راز جاده‌های باستانی جهان',
    titleEn: 'Atlantis & Lost Cities in Ancient Myth',
    summaryFa: 'مرز میان افسانه فلسفی افلاطون و یافته‌های واقعی باستان‌شناسی.',
    summaryEn: 'Separating Plato’s philosophical allegory from real archaeological discoveries.',
    contentFa:
      'داستان آتلانتیس نخستین بار حدود ۲۴۰۰ سال پیش در نوشته‌های افلاطون مطرح شد؛ بسیاری از مورخان امروزی آن را یک تمثیل فلسفی درباره غرور تمدن‌ها می‌دانند، نه گزارشی جغرافیایی. در فرهنگ ایران نیز داستان «ارم ذات‌العماد» و قصرهای شگفت‌انگیز شاهنامه بازتاب همین اشتیاق انسان به کشف تمدن‌های پنهان است.',
    contentEn:
      'First described by Plato, Atlantis is widely understood by historians as a philosophical allegory about hubris—echoed by legendary lost cities across Middle Eastern storytelling.',
    culturalNoteFa: 'در فالگیر همیشه مرز میان اسطوره، تاریخ مستند و افسانه ادبی شفاف بیان می‌شود.',
    sources: 'رساله کریتیاس و تیمائوس افلاطون؛ باستان‌شناسی کلاسیک',
    authorName: 'تحریریه فالگیر',
  },
  {
    slug: 'evil-eye-regional-comparison',
    category: 'evil-eye',
    titleFa: 'مقایسه چشم‌زخم در ایران، ترکیه، یونان و جهان عرب',
    titleEn: 'Evil Eye Traditions Compared: Iran, Turkey, Greece & Arab World',
    summaryFa: 'یک باور باستانی چگونه در چهار فرهنگ همسایه با آیین‌ها و رنگ‌های متفاوت زنده ماند؟',
    summaryEn: 'How one shared Mediterranean-Iranian belief evolved distinct symbols across four regions.',
    contentFa:
      'اگرچه ریشه باور به چشم‌زخم در میان تمدن‌های کهن میان‌رودان و مدیترانه مشترک است، شیوه بیان آن در هر سرزمین ویژگی خاص خود را یافته است. در ایران، دود کردن اسفند در آیین‌های محلی و گفتن عبارت‌های خیر مانند «ماشاءالله» رایج است. در ترکیه، مهره‌های شیشه‌ای آبی (Nazar Boncuğu) حاصل هنر شیشه‌گری آناتولی هستند.\n\nدر یونان نماد «ماتی» علاوه بر زیورآلات در معماری سفید و آبی جزایر اژه دیده می‌شود و در کشورهای عربی و شمال آفریقا، نماد پنج‌انگشتی «خمسه» (دست حمسا) همراه با خوشنویسی و نقوش هندسی جایگاه ویژه‌ای دارد.',
    contentEn:
      'Though rooted in ancient Mesopotamia and the Mediterranean, protective folklore diverged beautifully: Iran’s wild rue smoke, Turkey’s cobalt Nazar glass, Greece’s Mati pendants, and the Hamsa motif across North Africa and the Levant.',
    culturalNoteFa: 'شناخت این شباهت‌ها کمک می‌کند میراث مشترک فرهنگی ملت‌ها را بهتر درک کنیم.',
    sources: 'موزه مردم‌شناسی استانبول؛ پژوهش‌های فولکلور مدیترانه',
    authorName: 'تحریریه فالگیر',
  },
  {
    slug: 'ancient-magic-egypt-babylon',
    category: 'magic-history',
    titleFa: 'تاریخچه جادو در مصر باستان و بابل؛ از پزشکی تا اخترشناسی',
    titleEn: 'Magic History in Ancient Egypt & Babylon',
    summaryFa: 'چرا در تمدن‌های اولیه میان نیایش، ستاره‌شناسی، پزشکی و آیین مرزی وجود نداشت؟',
    summaryEn: 'Why medicine, astronomy, poetry, and ritual overlapped in the ancient world.',
    contentFa:
      'در مصر و بابل باستان، مفهومی به نام «علم تجربی» جدا از آیین و شعر هنوز شکل نگرفته بود. پزشکان بابلی هم‌زمان با تجویز گیاهان دارویی، جدول‌های حرکت ستارگان و سروده‌های آرامش‌بخش را نیز به کار می‌بردند. پاپیروس‌های مصری نیز نشان می‌دهند واژه باستانی «هِکا» بیشتر به معنای نظم کیهانی و نیروی زبان بود تا نمایش‌های فانتزی امروزی.\n\nمطالعه این اسناد توسط باستان‌شناسان، پنجره‌ای به شناخت ذهنیت و ترس‌های انسان سه هزار سال پیش می‌گشاید.',
    contentEn:
      'Ancient Egyptian papyri and Babylonian clay tablets show that herbal healing, star observation, and ritual prayer functioned as a single intertwined tradition long before modern science emerged.',
    culturalNoteFa: 'این گزارش تاریخی است و هیچ توصیه درمانی یا آیینی غیرعلمی ارائه نمی‌کند.',
    sources: 'مجموعه لوح‌های موزه بریتانیا؛ تاریخ پزشکی باستان',
    authorName: 'تحریریه فالگیر',
  },
  {
    slug: 'historical-talismans-amulets',
    category: 'magic-history',
    titleFa: 'تعویذها و نقش‌های هندسی در موزه‌های تاریخ هنر',
    titleEn: 'Historical Amulets & Geometric Inscriptions in Art Museums',
    summaryFa: 'نگاهی به هنر حکاکی روی عقیق، فیروزه و ظروف نقره در دوران اسلامی و باستان.',
    summaryEn: 'Appreciating calligraphy, geometric squares, and gemstone engraving in historic museum collections.',
    contentFa:
      'از نگین‌های عقیق تراش‌خورده در ایران باستان تا جام‌های برنجی نقش‌دار دوره سلجوقی و صفوی، اشیای حفاظتی تاریخی بخش مهمی از تاریخ خوشنویسی و هندسه را شکل می‌دهند. استادکاران گذشته از مربع‌های عددی (وفق)، اشعار کوتاه و نقوش گیاهی برای خلق آثاری استفاده می‌کردند که حامل آرزوی سلامتی و امنیت برای صاحب اثر باشد.\n\nامروزه این آثار در موزه‌ها به عنوان نمونه‌های درخشان هنر کاربردی و مردم‌شناسی بررسی می‌شوند.',
    contentEn:
      'Engraved agates, brass bowls, and calligraphic pendants preserved in museums demonstrate how historic craftspeople combined geometry, poetry, and metalwork to express hopes for safety.',
    culturalNoteFa: 'فالگیر هیچ طلسم یا تعویذی نمی‌فروشد و ادعای اثرگذاری فراطبیعی اشیا ندارد.',
    sources: 'فهرست هنرهای فلزی و کتیبه‌های دوره اسلامی؛ موزه متروپولیتن',
    authorName: 'تحریریه فالگیر',
  },
  {
    slug: 'owl-crow-snake-myths',
    category: 'animals',
    titleFa: 'افسانه جغد، کلاغ و مار در اساطیر ایران، یونان و هند',
    titleEn: 'Mythic Roles of Owls, Crows & Snakes in Iran, Greece & India',
    summaryFa: 'چگونه همان سه جانور در سه تمدن باستانی به سه روایت کاملاً متفاوت تبدیل شدند؟',
    summaryEn: 'Comparing the vastly different symbolic identities of owls, crows, and snakes across three ancient traditions.',
    contentFa:
      'جغد در سکه و ادبیات آتن باستان نماد آتنا و خردورزی است، اما در ادبیات عامیانه برخی مناطق به خاطر زیست شبانه نشانه تنهایی شمرده شده است. کلاغ در اساطیر اسکاندیناوی دو همراه دانای اودین (اندیشه و حافظه) هستند و در حکایت‌های ایرانی اغلب با هوش و دوربینی یاد می‌شوند.\n\nمار نیز در پزشکی باستان (چوب‌دستی اسکلپیوس) نماد شفا و دگرگونی پوست بود و در اسطوره‌های هندی با نگهبانی از آب‌ها و گنجینه‌های خرد پیوند داشت.',
    contentEn:
      'From Athena’s owl of wisdom and Odin’s twin ravens to the healing serpent of Asclepius, wildlife symbolism reveals more about human imagination than the creatures themselves.',
    culturalNoteFa: 'شناخت ریشه این داستان‌ها جلوی نگرانی بی‌مورد از جانداران بی‌آزار را می‌گیرد.',
    sources: 'اسطوره‌شناسی تطبیقی اوراسیا',
    authorName: 'تحریریه فالگیر',
  },
  {
    slug: 'flowers-love-symbolism',
    category: 'love',
    titleFa: 'زبان گل‌ها و نمادهای عاشقانه در شعر فارسی و اروپا',
    titleEn: 'The Language of Flowers in Persian Poetry & European Lore',
    summaryFa: 'از گل سرخ و بلبل در غزل‌های شیراز تا معنای نرگس، بنفشه و یاس در دوره ویکتوریایی.',
    summaryEn: 'How roses, narcissus, jasmine, and lavender carried coded messages of affection across centuries.',
    contentFa:
      'در غزل فارسی، گل سرخ (گل محمدی) نماد زیبایی و لطافت و سرو نماد آزادگی و قامت استوار بوده است. در سده نوزدهم میلادی در اروپا نیز «زبان گل‌ها» (Floriography) بسیار رواج یافت؛ به‌طوری که فرستادن شاخه‌ای اسطوخودوس نشانه آرامش و شکوفه پرتقال نشانه آرزوی پیوند شاد به شمار می‌رفت.\n\nامروزه نیز این استعاره‌ها بخشی لطیف از هنر هدیه‌دادن و ادبیات عاشقانه‌اند.',
    contentEn:
      'Both classical Persian ghazals and Victorian floriography turned roses, jasmine, cypress, and violet into poetic vocabularies of affection, loyalty, and hope.',
    culturalNoteFa: 'گل‌ها نشانه زیبایی و همدلی‌اند و انتخاب هر گل بیشتر به سلیقه و فرهنگ شما برمی‌گردد.',
    sources: 'دیوان حافظ و سعدی؛ فرهنگ زبان گل‌های اروپا',
    authorName: 'تحریریه فالگیر',
  },
  {
    slug: 'sacred-geometry-symbols',
    category: 'numbers',
    titleFa: 'هندسه نمادین: دایره، مارپیچ، گره چینی و نیلوفر آبی',
    titleEn: 'Symbolic Geometry: Circles, Spirals, Persian Knots & Lotus',
    summaryFa: 'آشنایی با الگوهای تکرارشونده‌ای که در کاشی‌کاری ایرانی، معماری معابد و هنر جهان دیده می‌شوند.',
    summaryEn: 'Reading recurring geometric motifs found in Persian tilework, temples, and global decorative art.',
    contentFa:
      'هندسه در معماری سنتی ایران تنها تزیین نیست؛ ستاره‌های هشت‌پر و دوازده‌پر (گره‌چینی) بازتاب نظم، تناسب و پیوستگی‌اند. دایره در بیشتر فرهنگ‌ها نشانه تمامیت و گردش فصل‌هاست، مارپیچ نماد رشد تدریجی و نیلوفر آبی (لوتوس) در هنر مصر، ایران (تخت‌جمشید) و هند مظهر رویش و پاکی از دل آب است.',
    contentEn:
      'Persian girih star patterns, spirals, circles, and lotus reliefs at Persepolis reflect a shared human fascination with symmetry, seasonal cycles, and harmony.',
    culturalNoteFa: 'این مقاله نگاهی هنرمندانه و تاریخی به هندسه نقوش سنتی دارد.',
    sources: 'مبانی هنر و هندسه نقوش سنتی ایران',
    authorName: 'تحریریه فالگیر',
  },
  {
    slug: 'thresholds-windows-vintage-lore',
    category: 'home',
    titleFa: 'پنجره‌ها، وسایل دست‌دوم و عادت‌های خوش‌یمنی خانه',
    titleEn: 'Windows, Vintage Heirlooms & Everyday Home Folklore',
    summaryFa: 'نگاهی مردم‌شناختی به اینکه چرا تهویه هوا، نورگیرها و وسایل قدیمی در قصه‌ها پررنگ شده‌اند.',
    summaryEn: 'Why sunlight, open windows, and antique objects gather folklore across cultures.',
    contentFa:
      'در بسیاری از فرهنگ‌ها، گشودن پنجره در صبحگاه نشانه استقبال از هوای تازه و آغاز فصلی نو بوده است؛ سنتی که امروز دلیل کاملاً علمی آن (تهویه و نور طبیعی) روشن است. درباره وسایل قدیمی و یادگاری نیز داستان‌های محلی اغلب یادآور اهمیت احترام به خاطره نسل‌های پیشین و رعایت بهداشت و ایمنی وسایل پیش از استفاده مجدد هستند.',
    contentEn:
      'Opening morning windows celebrates renewal—backed today by basic airflow science—while lore around heirlooms reflects human attachment to family memory and stories.',
    culturalNoteFa: 'لوازم قدیمی هیچ انرژی ماورایی منتقل نمی‌کنند؛ ارزش آن‌ها در هنر ساخت و خاطره تاریخی است.',
    sources: 'جامعه‌شناسی فرهنگ روزمره و تاریخ معماری مسکونی',
    authorName: 'تحریریه فالگیر',
  },
  {
    slug: 'world-mythic-creatures',
    category: 'legends',
    titleFa: 'موجودات افسانه‌ای جهان: هما، گریفین، اژدهای شرق و کیتسون',
    titleEn: 'World Mythic Creatures: Homa, Griffin, Eastern Dragon & Kitsune',
    summaryFa: 'سفری تصویری در ادبیات عامه ملل از فلات ایران تا چین، ژاپن و اروپا.',
    summaryEn: 'Comparing benevolent guardians and trickster spirits in global folklore traditions.',
    contentFa:
      'در حالی که اژدها در افسانه‌های قرون وسطی اروپا اغلب نشانه خطر و آزمون بود، در چین و شرق آسیا نماد باران، خرد و بخت نیک به شمار می‌آید. پرنده «هما» در شعر فارسی استعاره از همت بلند و سعادت بوده، «گریفین» (شیردال) در هنر باستانی ایران و یونان نقش نگهبان را داشته و «کیتسون» (روباه افسانه‌ای ژاپن) نماد هوش و دگرگونی است.',
    contentEn:
      'Unlike Europe’s fire-breathing dragons, Eastern dragons bring rain and wisdom. Likewise, Iran’s Homa bird, the guardian Griffin, and Japan’s Kitsune showcase how storytelling diverges worldwide.',
    culturalNoteFa: 'تمامی این موجودات آفریده‌های تخیل شاعرانه بشر در گذر تاریخ هستند.',
    sources: 'فرهنگ اساطیر جهان؛ نقوش تخت‌جمشید',
    authorName: 'تحریریه فالگیر',
  },
];
