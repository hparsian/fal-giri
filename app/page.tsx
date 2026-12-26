import Link from "next/link";
import Image from "next/image";
import { Sparkles, Search, Zap, ShieldCheck, Clock, ArrowLeft, Star, BookOpen, Heart } from "lucide-react";
import { SectionHeading, JsonLd } from "@/components/ui";
import { Icon } from "@/lib/icons";
import { tools } from "@/lib/data/tools";
import { superstitionCategories, totalSuperstitionCount, allSuperstitionArticles } from "@/lib/data/superstitions";
import { DREAM_CATEGORIES, dreamSymbols } from "@/lib/data/dreams";
import { zodiacSigns } from "@/lib/data/astrology";
import { symbols } from "@/lib/data/symbols";
import { countries } from "@/lib/data/countries";
import { stories } from "@/lib/data/stories";
import { absoluteUrl, faDate, toFa } from "@/lib/utils";

export default function HomePage() {
  const popularTools = tools.filter((t) => t.popular);
  const popularArticles = allSuperstitionArticles.filter(({ article }) =>
    ["evil-eye", "history-of-magic", "black-cat", "broken-mirror", "angel-numbers", "number-13", "hamsa"].includes(article.slug)
  ).slice(0, 6);

  const latestArticles = allSuperstitionArticles.slice(-6).reverse();
  const featuredSymbols = symbols.slice(0, 6);
  const featuredStories = stories.slice(0, 3);
  const dreamQuick = ["مار", "دندان", "آب", "مرده", "پرواز"];

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "فالگیر FALGIR",
            alternateName: "FALGIR",
            url: absoluteUrl("/"),
            inLanguage: "fa-IR",
            description:
              "پلتفرم فارسی فال، تعبیر خواب، طالع‌بینی و دانشنامه‌ی خرافات، نمادها و باورهای عامیانه‌ی جهان.",
          },
          {
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "فالگیر FALGIR",
            url: absoluteUrl("/"),
            logo: absoluteUrl("/icon.svg"),
          },
        ]}
      />

      {/* 1) Hero */}
      <section className="hero-bg relative overflow-hidden text-cream">
        <div className="stars-bg absolute inset-0 opacity-70" aria-hidden="true" />
        <div className="container-x relative grid items-center gap-10 py-14 md:py-20 lg:grid-cols-2">
          <div>
            <span className="chip chip-dark">
              <Sparkles size={14} />
              ابزارهای رایگان • بدون ثبت‌نام • نتیجه‌ی فوری
            </span>
            <h1 className="mt-5 text-4xl md:text-5xl lg:text-[3.4rem] font-extrabold leading-[1.35]">
              <span className="gold-text">دنیای رازها،</span>
              <br />
              نمادها و سرنوشت
            </h1>
            <p className="mt-5 max-w-xl text-sm md:text-base leading-8 text-cream/70">
              فال تاروت، فال قهوه، فال حافظ، تعبیر خواب و طالع‌بینی را در چند ثانیه تجربه کن و در دانشنامه‌ی
              خرافات و باورهای عامیانه‌ی ایران و جهان غرق شو. فالگیر سریع است، فارسی است و برای شروع از تو
              ثبت‌نام نمی‌خواهد.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/fortune/tarot" className="btn-gold !px-6 !py-3.5">
                <Sparkles size={18} />
                شروع فال تاروت
              </Link>
              <Link href="/dream-meaning" className="btn-outline !px-6 !py-3.5">
                تعبیر خوابم را ببین
              </Link>
            </div>
            <dl className="mt-8 grid max-w-lg grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { v: `${toFa(tools.length)}+`, l: "ابزار رایگان" },
                { v: `${toFa(totalSuperstitionCount)}+`, l: "مقاله‌ی دانشنامه" },
                { v: toFa(dreamSymbols.length), l: "نماد خواب" },
                { v: toFa(countries.length), l: "کشور و فرهنگ" },
              ].map((s) => (
                <div key={s.l} className="rounded-2xl border border-white/10 bg-white/[0.04] px-3 py-2.5">
                  <dt className="text-[11px] text-cream/55">{s.l}</dt>
                  <dd className="text-lg font-extrabold text-gold-light">{s.v}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Hero visual */}
          <div className="relative mx-auto w-full max-w-[560px]">
            <div className="absolute -inset-5 rounded-[2.4rem] bg-gold/20 blur-3xl" aria-hidden="true" />
            <div className="relative overflow-hidden rounded-[2rem] border border-gold/45 shadow-[0_34px_90px_-34px_rgba(0,0,0,0.85)]">
              <Image
                src="/images/hero.png"
                alt="فنجان قهوه‌ی برنجی، کارت‌های تاروت با نقش‌های طلایی، مهره‌های فیروزه، کتاب شعر و هلال ماه بر پارچه‌ی سرمه‌ای"
                width={1184}
                height={880}
                priority
                sizes="(max-width: 1024px) 100vw, 560px"
                className="h-auto w-full"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-transparent" aria-hidden="true" />
              <div className="pointer-events-none absolute inset-x-4 bottom-4 flex items-center justify-between gap-2">
                <span className="rounded-full border border-gold/40 bg-navy/80 px-3 py-1.5 text-[11px] text-gold-light backdrop-blur">
                  ✨ ۲۲ کارت بزرگ تاروت
                </span>
                <span className="rounded-full border border-gold/40 bg-navy/80 px-3 py-1.5 text-[11px] text-gold-light backdrop-blur">
                  🔮 امروز: {faDate()}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2) Quick entry */}
      <section className="relative z-10 -mt-8 md:-mt-10">
        <div className="container-x">
          <div className="card p-5 md:p-6 shadow-[0_24px_50px_-24px_rgba(16,24,43,0.35)]">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
              <div className="lg:w-72 shrink-0">
                <h2 className="text-lg font-extrabold text-navy">امروز دنبال چه جوابی هستی؟</h2>
                <p className="mt-1 text-xs leading-6 text-muted">جست‌وجو کن یا از میان موضوع‌های پرطرفدار انتخاب کن.</p>
              </div>
              <form action="/search" method="get" role="search" className="flex flex-1 gap-2">
                <div className="relative flex-1">
                  <Search size={17} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted" aria-hidden="true" />
                  <input
                    name="q"
                    type="search"
                    placeholder="مثلاً: تعبیر خواب مار، چشم زخم، فال تاروت عشق…"
                    aria-label="جست‌وجو در فالگیر"
                    className="field !pr-10"
                  />
                </div>
                <button type="submit" className="btn-gold shrink-0 !px-5">جست‌وجو</button>
              </form>
            </div>
            <div className="mt-4 flex flex-wrap gap-2 border-t border-navy/5 pt-4">
              {[
                { label: "فال قهوه", href: "/fortune/coffee" },
                { label: "فال تاروت", href: "/fortune/tarot" },
                { label: "فال حافظ", href: "/fortune/hafez" },
                { label: "تعبیر خواب", href: "/dream-meaning" },
                { label: "فال عشق", href: "/fortune/love" },
                { label: "فال روزانه", href: "/fortune/daily" },
                { label: "طالع امروز", href: "/astrology" },
                { label: "چشم زخم چیست؟", href: "/superstitions/evil-eye/evil-eye" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-full border border-navy/10 bg-cream px-3.5 py-1.5 text-xs font-medium text-ink/75 hover:border-gold hover:text-navy transition"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3) Popular tools */}
      <section className="container-x pt-14 md:pt-20">
        <SectionHeading
          eyebrow="ابزارهای محبوب"
          title="پرکاربردترین فال‌های فالگیر"
          description="هر ابزار در دو یا سه گام به نتیجه می‌رسد، رایگان است و نتیجه‌اش در تاریخچه‌ی مرورگر تو ذخیره می‌شود."
          href="/tools"
          hrefLabel="همه‌ی ابزارها"
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {popularTools.map((t) => (
            <Link key={t.href} href={t.href} className="card card-hover p-5 flex gap-4 items-start group">
              <span
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white shadow-sm"
                style={{ background: t.accent ?? "#10182B" }}
              >
                <Icon name={t.icon} size={22} />
              </span>
              <span className="min-w-0">
                <span className="block text-base font-extrabold text-navy">{t.title}</span>
                <span className="mt-1 block text-sm leading-7 text-ink/70">{t.description}</span>
                <span className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-gold">
                  شروع کن
                  <ArrowLeft size={14} className="transition group-hover:-translate-x-1" />
                </span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 4) Try now */}
      <section className="container-x pt-14 md:pt-20">
        <div className="card-dark relative overflow-hidden p-6 md:p-10">
          <div className="stars-bg absolute inset-0 opacity-50" aria-hidden="true" />
          <div className="relative grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:items-center">
            <div>
              <span className="chip chip-dark">
                <Zap size={14} />
                همین حالا امتحان کن
              </span>
              <h2 className="mt-4 text-2xl md:text-3xl font-extrabold leading-snug text-gold-light">
                یک کلیک تا اولین فال امروزت
              </h2>
              <p className="mt-3 max-w-md text-sm leading-8 text-cream/65">
                لازم نیست فرم پر کنی یا ثبت‌نام کنی. یکی از سه مسیر زیر را انتخاب کن و در کمتر از چند ثانیه نتیجه را
                ببین. بعد از آن می‌توانی بقیه‌ی ابزارها را هم کشف کنی.
              </p>
            </div>
            <div className="space-y-3">
              {[
                { href: "/fortune/daily", icon: <Zap size={18} />, title: "فال روزانه", desc: "بدون هیچ ورودی؛ پیام امروزت را بگیر" },
                { href: "/fortune/hafez", icon: <BookOpen size={18} />, title: "فال حافظ", desc: "نیت کن و یک غزل بگیر" },
                { href: "/fortune/choice", icon: <Sparkles size={18} />, title: "انتخاب بین دو گزینه", desc: "وقتی مردد هستی، تصمیم را به تاس نمادین بسپار" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-4 rounded-2xl border border-gold/20 bg-white/[0.04] px-4 py-3.5 hover:border-gold/60 hover:bg-white/[0.07] transition group"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold/15 text-gold-light">
                    {item.icon}
                  </span>
                  <span className="flex-1">
                    <span className="block text-sm font-extrabold text-cream">{item.title}</span>
                    <span className="block text-xs text-cream/55">{item.desc}</span>
                  </span>
                  <ArrowLeft size={17} className="text-gold transition group-hover:-translate-x-1" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5) Superstition categories */}
      <section className="container-x pt-14 md:pt-20">
        <SectionHeading
          eyebrow="دانشنامه‌ی خرافات و باورهای عامیانه"
          title="باورها را از کدام دریچه ببینیم؟"
          description="چشم‌زخم، خوش‌شانسی، جادو، حیوانات، خانه، عشق و اعداد؛ هر دسته با مقالات مستقل و نگاه فرهنگی و تاریخی."
          href="/superstitions"
          hrefLabel="ورود به دانشنامه"
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {superstitionCategories.map((cat) => (
            <Link key={cat.slug} href={`/superstitions/${cat.slug}`} className="card card-hover p-5 flex gap-4 items-start">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-navy text-gold-light">
                <Icon name={cat.icon} size={22} />
              </span>
              <span className="min-w-0">
                <span className="flex items-center gap-2">
                  <span className="text-base font-extrabold text-navy">{cat.title}</span>
                  <span className="text-[10px] text-gold">{toFa(cat.articles.length)} مقاله</span>
                </span>
                <span className="mt-1 block text-sm leading-7 text-ink/70 line-clamp-2">{cat.description}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 6) Dream */}
      <section className="container-x pt-14 md:pt-20">
        <div className="card overflow-hidden p-6 md:p-9 bg-gradient-to-bl from-white via-white to-gold/10">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="eyebrow">
                <Sparkles size={14} />
                تعبیر خواب هوشمند
              </span>
              <h2 className="mt-2 text-2xl md:text-[1.7rem] font-extrabold leading-snug text-navy">
                خوابت را بنویس، نمادهایش را پیدا کن
              </h2>
              <p className="mt-3 max-w-lg text-sm leading-8 text-ink/70">
                خواب‌ها معمولاً چند نماد دارند. متن خوابت را بنویس یا نماد اصلی آن را جست‌وجو کن تا تعبیرهای سنتی
                ایرانی، اسلامی و فرهنگی درباره‌ی آن را ببینی. {toFa(dreamSymbols.length)} نماد در {toFa(DREAM_CATEGORIES.length)} دسته آماده است.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {dreamQuick.map((k) => (
                  <Link
                    key={k}
                    href={`/dream-meaning?q=${encodeURIComponent(k)}`}
                    className="rounded-full border border-navy/10 bg-white px-3.5 py-1.5 text-xs text-ink/75 hover:border-gold hover:text-navy transition"
                  >
                    تعبیر خواب {k}
                  </Link>
                ))}
                <Link href="/dream-meaning" className="rounded-full border border-gold bg-gold/10 px-3.5 py-1.5 text-xs font-bold text-navy hover:bg-gold/20 transition">
                  همه‌ی نمادها ←
                </Link>
              </div>
            </div>
            <form action="/dream-meaning" method="get" className="rounded-3xl border border-navy/10 bg-white p-5 shadow-[0_16px_40px_-24px_rgba(16,24,43,0.3)]">
              <label htmlFor="home-dream" className="text-sm font-extrabold text-navy flex items-center gap-2">
                <span className="text-lg" aria-hidden="true">🌙</span>
                خوابت را همین‌جا بنویس
              </label>
              <textarea
                id="home-dream"
                name="q"
                rows={3}
                placeholder="مثلاً: خواب دیدم در دریا شنا می‌کنم و یک مار بزرگ می‌بینم…"
                className="field mt-3 resize-none"
              />
              <button type="submit" className="btn-gold w-full mt-3 !py-3">
                <Search size={17} />
                دیدن تعبیر خواب
              </button>
              <p className="mt-2 text-[11px] leading-6 text-muted">
                متن خواب تو فقط برای همان لحظه‌ی جست‌وجو استفاده می‌شود و ذخیره نمی‌شود.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* 7) Daily astrology strip */}
      <section className="container-x pt-14 md:pt-20">
        <SectionHeading
          eyebrow="فال و طالع روزانه"
          title="برجت را انتخاب کن و طالع امروز را ببین"
          description="طالع روزانه، هفتگی و ماهانه‌ی دوازده برج با الگوریتم نمادین ثابت؛ برای سرگرمی و شروع آگاهانه‌ی روز."
          href="/astrology"
          hrefLabel="همه‌ی برج‌ها"
        />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {zodiacSigns.map((z) => (
            <Link key={z.slug} href={`/astrology/${z.slug}`} className="card card-hover p-4 text-center block">
              <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl bg-navy text-xl text-gold-light">
                {z.glyph}
              </span>
              <span className="mt-2 block text-sm font-extrabold text-navy">{z.name}</span>
              <span className="mt-0.5 block text-[10px] text-muted leading-5">{z.dates}</span>
              <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold text-gold">
                طالع امروز <ArrowLeft size={12} />
              </span>
            </Link>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link href="/astrology/chinese" className="chip hover:bg-gold/20 transition">🐉 طالع‌بینی چینی سال تولد</Link>
          <Link href="/astrology/compatibility" className="chip hover:bg-gold/20 transition">💞 سازگاری برج‌ها</Link>
          <Link href="/fortune/daily" className="chip hover:bg-gold/20 transition">🌤️ فال روزانه</Link>
        </div>
      </section>

      {/* 8) World symbols */}
      <section className="container-x pt-14 md:pt-20">
        <SectionHeading
          eyebrow="نمادشناسی"
          title="نمادهای شگفت‌انگیز جهان"
          description="گربه‌ی سیاه در جایی بدشانسی است و در جایی خوش‌شانسی؛ جغد گاه نماد خرد است و گاه شب. معنای نمادها را در فرهنگ‌های مختلف بشناس."
          href="/symbols"
          hrefLabel="همه‌ی نمادها"
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featuredSymbols.map((s) => (
            <Link key={s.slug} href={`/symbols/${s.slug}`} className="card card-hover p-5 flex gap-4 items-start">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-cream text-navy border border-gold/30">
                <Icon name={s.icon} size={22} />
              </span>
              <span className="min-w-0">
                <span className="block text-base font-extrabold text-navy">{s.name}</span>
                <span className="mt-1 block text-sm leading-7 text-ink/70">{s.summary}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 9) Popular content */}
      <section className="container-x pt-14 md:pt-20">
        <SectionHeading
          eyebrow="پربازدید و محبوب"
          title="خواندنی‌های محبوب فالگیر"
          description="مقاله‌ها و داستان‌هایی که بیشترین بازدید و گفت‌وگو را میان کاربران فالگیر داشته‌اند."
          href="/superstitions"
          hrefLabel="دانشنامه‌ی خرافات"
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {popularArticles.map(({ category, article }) => (
            <Link
              key={`${category.slug}-${article.slug}`}
              href={`/superstitions/${category.slug}/${article.slug}`}
              className="card card-hover p-5 block"
            >
              <span className="chip">{category.short}</span>
              <h3 className="mt-3 text-base font-extrabold leading-relaxed text-navy">{article.title}</h3>
              <p className="mt-2 text-sm leading-7 text-ink/70 line-clamp-3">{article.summary}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-gold">
                خواندن مقاله <ArrowLeft size={13} />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 10) Countries */}
      <section className="container-x pt-14 md:pt-20">
        <SectionHeading
          eyebrow="باورهای کشورهای جهان"
          title="از ایران تا ژاپن، مصر و مکزیک"
          description="هر کشور صفحه‌ای اختصاصی با باورهای مشهور، فال‌های سنتی، نمادهای خوش‌شانسی، افسانه‌ها و آیین‌ها دارد."
          href="/countries"
          hrefLabel="همه‌ی کشورها"
        />
        <div className="flex flex-wrap gap-2">
          {countries.map((c) => (
            <Link
              key={c.slug}
              href={`/countries/${c.slug}`}
              className="inline-flex items-center gap-2 rounded-full border border-navy/10 bg-white px-4 py-2 text-sm text-ink/80 hover:border-gold hover:text-navy hover:shadow-sm transition"
            >
              <span className="text-lg" aria-hidden="true">{c.flag}</span>
              {c.name}
            </Link>
          ))}
        </div>
      </section>

      {/* 11) Stories */}
      <section className="container-x pt-14 md:pt-20">
        <SectionHeading
          eyebrow="داستان‌ها و افسانه‌ها"
          title="قصه‌هایی از دل تاریخ و خیال"
          description="سیمرغ، جن و پری، قلعه‌های مرموز و افسانه‌های باستانی؛ با تفکیک روشن میان افسانه و گزارش تاریخی."
          href="/stories"
          hrefLabel="کتابخانه‌ی داستان‌ها"
        />
        <div className="grid gap-4 md:grid-cols-3">
          {featuredStories.map((s) => (
            <Link key={s.slug} href={`/stories/${s.slug}`} className="card card-hover p-5 block">
              <span className="chip">{s.kind}</span>
              <h3 className="mt-3 text-base font-extrabold leading-relaxed text-navy">{s.title}</h3>
              <p className="mt-2 text-sm leading-7 text-ink/70">{s.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* 12) Premium */}
      <section className="container-x pt-14 md:pt-20">
        <div className="card-dark relative overflow-hidden p-6 md:p-10">
          <div className="stars-bg absolute inset-0 opacity-50" aria-hidden="true" />
          <div className="relative grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-center">
            <div>
              <span className="chip chip-dark">
                <Star size={14} />
                فالگیر پریمیوم
              </span>
              <h2 className="mt-4 text-2xl md:text-3xl font-extrabold leading-snug text-gold-light">
                تجربه‌ای عمیق‌تر برای دوست‌داران رازها
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-8 text-cream/65">
                در نسخه‌ی فعلی، همه‌ی ابزارها و دانشنامه‌ی فالگیر رایگان‌اند. پلن‌های پریمیوم و حرفه‌ای برای آینده
                طراحی شده‌اند: تاریخچه‌ی نامحدود و همگام‌سازی، تحلیل‌های گسترده‌تر، محتوای ویژه و دسترسی بیشتر به دستیار
                هوشمند. پرداخت آنلاین هنوز فعال نیست.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link href="/premium" className="btn-gold !py-3">
                  <Sparkles size={17} />
                  دیدن پلن‌ها و نقشه‌ی راه
                </Link>
                <Link href="/tools" className="btn-outline !py-3">استفاده از ابزارهای رایگان</Link>
              </div>
            </div>
            <ul className="space-y-3">
              {[
                "تاریخچه‌ی نامحدود و همگام‌سازی با حساب کاربری (آینده)",
                "چیدمان‌ها و تحلیل‌های بیشتر تاروت و فال (آینده)",
                "دستیار هوشمند فالگیر با سقف استفاده‌ی بالاتر (در توسعه)",
                "تجربه‌ی بدون تبلیغات مزاحم",
              ].map((f) => (
                <li key={f} className="flex items-start gap-3 rounded-2xl border border-gold/20 bg-white/[0.04] px-4 py-3 text-sm leading-7 text-cream/80">
                  <Clock size={16} className="mt-1.5 shrink-0 text-gold" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 13) Latest articles */}
      <section className="container-x pt-14 md:pt-20">
        <SectionHeading
          eyebrow="تازه‌ها و پیشنهادها"
          title="مقاله‌های جدید و پیشنهادی"
          description="تازه‌ترین مقاله‌های دانشنامه‌ی خرافات و باورهای عامیانه؛ همه با پاسخ کوتاه، نگاه فرهنگی و پرسش‌های متداول."
          href="/superstitions"
          hrefLabel="همه‌ی مقاله‌ها"
        />
        <div className="grid gap-4 md:grid-cols-2">
          {latestArticles.map(({ category, article }) => (
            <Link
              key={`latest-${category.slug}-${article.slug}`}
              href={`/superstitions/${category.slug}/${article.slug}`}
              className="card card-hover p-5 flex flex-col gap-2"
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="chip">{category.short}</span>
                <span className="inline-flex items-center gap-1 text-[11px] text-muted">
                  <Clock size={12} />
                  {toFa(article.updated)}
                </span>
              </div>
              <h3 className="text-base font-extrabold leading-relaxed text-navy">{article.title}</h3>
              <p className="text-sm leading-7 text-ink/70 line-clamp-2">{article.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* 14) Trust + final CTA */}
      <section className="container-x pt-14 md:pt-20">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              icon: <Zap size={20} />,
              title: "سرعت و سادگی",
              text: "ابزارها در دو یا سه گام و بدون ثبت‌نام به نتیجه می‌رسند. نتیجه‌ی ابزارهای آماده بلافاصله نمایش داده می‌شود.",
            },
            {
              icon: <ShieldCheck size={20} />,
              title: "صادقانه و بدون ترساندن",
              text: "هیچ پیش‌بینی قطعی، وعده‌ی رفع طلسم یا وعده‌ی بازگشت معشوق نمی‌دهیم و کاربران را به خرید خدمات غیرواقعی هدایت نمی‌کنیم.",
            },
            {
              icon: <Heart size={20} />,
              title: "حریم خصوصی تو",
              text: "نیت‌ها، نام‌ها و تاریخچه‌ی فال‌ها فقط در مرورگر خودت ذخیره می‌شوند و به سرور ارسال نمی‌شوند.",
            },
          ].map((b) => (
            <div key={b.title} className="card p-5">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold/15 text-gold">{b.icon}</span>
              <h3 className="mt-3 text-base font-extrabold text-navy">{b.title}</h3>
              <p className="mt-1.5 text-sm leading-7 text-ink/70">{b.text}</p>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-8 max-w-3xl rounded-2xl border border-gold/30 bg-gold/8 p-4 text-center text-xs leading-7 text-ink/70">
          <strong className="text-navy">یادآوری:</strong> فال، طالع‌بینی و تعبیر خواب در فالگیر برای سرگرمی و آشنایی با
          سنت‌های فرهنگی است. این نتایج پیش‌بینی قطعی آینده یا جایگزین تصمیم‌گیری آگاهانه و مشاوره‌ی تخصصی نیست.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2 text-xs">
          <Link href="/about" className="chip hover:bg-gold/20 transition">درباره فالگیر</Link>
          <Link href="/sources" className="chip hover:bg-gold/20 transition">منابع و کتاب‌شناسی</Link>
          <Link href="/privacy" className="chip hover:bg-gold/20 transition">حریم خصوصی</Link>
          <Link href="/quizzes" className="chip hover:bg-gold/20 transition">آزمون‌های سرگرمی</Link>
        </div>
      </section>
    </>
  );
}
