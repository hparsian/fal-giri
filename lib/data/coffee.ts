export type CoffeeSymbol = {
  id: string;
  name: string;
  category: string;
  meaning: string;
};

export const COFFEE_CATEGORIES: { id: string; label: string }[] = [
  { id: "people", label: "انسان و بدن" },
  { id: "animals", label: "حیوانات" },
  { id: "objects", label: "اشیا" },
  { id: "nature", label: "طبیعت و آسمان" },
  { id: "food", label: "خوراکی و گیاه" },
  { id: "signs", label: "نشانه‌ها" },
];

export const coffeeSymbols: CoffeeSymbol[] = [
  { id: "person", name: "انسان", category: "people", meaning: "حضور کسی در زندگی یا نیاز به گفت‌وگو و همنشینی با دیگران." },
  { id: "eye", name: "چشم", category: "people", meaning: "توجه و نگاه دیگران؛ گاه یادآور چشم‌زخم یا نیاز به دقت و بصیرت." },
  { id: "hand", name: "دست", category: "people", meaning: "کمک، بخشندگی و فرصتی که در دستان خودت قرار دارد." },
  { id: "heart", name: "قلب", category: "people", meaning: "احساسات عمیق، عشق یا تصمیمی که از دل می‌گیری." },
  { id: "ring", name: "حلقه", category: "people", meaning: "تعهد، پیوند، ازدواج یا توافقی که در راه است." },
  { id: "bird", name: "پرنده", category: "animals", meaning: "خبر خوش، نامه و پیامی که از راه دور می‌رسد." },
  { id: "fish", name: "ماهی", category: "animals", meaning: "روزی، برکت، خبر تازه و گاهی فرصتی پنهان در دل ناآرامی." },
  { id: "snake", name: "مار", category: "animals", meaning: "فردی که زبان دوپهلو دارد یا رازی که باید از آن آگاه شوی." },
  { id: "cat", name: "گربه", category: "animals", meaning: "مهمانی، نیاز به خلوت یا کسی که دلش را به تو نزدیک کرده است." },
  { id: "dog", name: "سگ", category: "animals", meaning: "دوستی وفادار و همراهی که در سختی‌ها کنار توست." },
  { id: "horse", name: "اسب", category: "animals", meaning: "تلاش، حرکت به سوی هدف و قدرتی که به کار خواهی برد." },
  { id: "butterfly", name: "پروانه", category: "animals", meaning: "دگرگونی، خبری از مهمان یا زیبایی گذرایی که قدرش را باید دانست." },
  { id: "key", name: "کلید", category: "objects", meaning: "گشایش مشکل، راه‌حل تازه و دری که به فرصت می‌رسد." },
  { id: "home", name: "خانه", category: "objects", meaning: "خانواده، آرامش درونی و موضوعی که به زندگی شخصی مربوط است." },
  { id: "bridge", name: "پل", category: "objects", meaning: "ارتباط، عبور از بحران و یافتن راهی میان دو وضعیت." },
  { id: "lock", name: "قفل", category: "objects", meaning: "مانع، راز یا موضوعی که هنوز باز نشده است." },
  { id: "ship", name: "کشتی", category: "objects", meaning: "سفر، تغییر مسیر و آرزوهایی که از ما دورند." },
  { id: "candle", name: "شمع", category: "objects", meaning: "نیت، امید، روشنایی و آگاهی تازه." },
  { id: "book", name: "کتاب", category: "objects", meaning: "دانش، خبری که در راه است یا موضوعی که نیاز به بررسی دارد." },
  { id: "tree", name: "درخت", category: "nature", meaning: "ریشه، رشد و پیوند خانوادگی؛ درختی سبز نشانه‌ی ثبات است." },
  { id: "mountain", name: "کوه", category: "nature", meaning: "هدف بزرگ، مانع یا چالشی که با صبر از آن می‌گذری." },
  { id: "sun", name: "خورشید", category: "nature", meaning: "موفقیت، شادی، روشنی و خبری که همه را گرم می‌کند." },
  { id: "moon", name: "ماه", category: "nature", meaning: "احساسات، شهود و چیزی که به‌تدریج روشن می‌شود." },
  { id: "star", name: "ستاره", category: "nature", meaning: "امید، آرزوی برآورده‌شده و هدایتی در راه." },
  { id: "cloud", name: "ابر", category: "nature", meaning: "دوران گذرای ابهام که با صبر روشنی جای آن را می‌گیرد." },
  { id: "rain", name: "باران", category: "nature", meaning: "رحمت، پاکی و گشایشی که پس از دشواری می‌رسد." },
  { id: "flower", name: "گل", category: "food", meaning: "عشق، مهمانی، زیبایی و خبر خوش در روابط." },
  { id: "grape", name: "انگور", category: "food", meaning: "برکت، لذت ساده و شیرینی زندگی در جمع." },
  { id: "pomegranate", name: "انار", category: "food", meaning: "فراوانی، باروری و خوش‌شانسی." },
  { id: "bread", name: "نان", category: "food", meaning: "روزی حلال، امنیت و سخاوت." },
  { id: "cross", name: "صلیب", category: "signs", meaning: "رنج، ایمان یا بار سنگینی که باید بر دوش کشید." },
  { id: "flag", name: "پرچم", category: "signs", meaning: "خبر، افتخار یا موضوعی که به جمع و خانواده مربوط است." },
];

export function getCoffeeSymbol(id: string): CoffeeSymbol | undefined {
  return coffeeSymbols.find((s) => s.id === id);
}
