import Link from "next/link";
import { PageHero, SectionHeading, Disclaimer } from "@/components/ui";
import { zodiacSigns } from "@/lib/data/astrology";
import { pageMeta } from "@/lib/seo";
import { faDate, toFa } from "@/lib/utils";

export const metadata = pageMeta({
  title: "طالع‌بینی و طالع بینی برج‌ها",
  description:
    "طالع‌بینی امروز، هفتگی و ماهانه دوازده برج: حمل، ثور، جوزا، سرطان، اسد، سنبله، میزان، عقرب، قوس، جدی، دلو و حوت. ویژگی‌ها، سازگاری برج‌ها و طالع‌بینی چینی.",
  path: "/astrology",
});

const ELEMENT_STYLE: Record<string, string> = {
  "آتش": "bg-rose-50 text-rose-700 border-rose-200",
  "خاک": "bg-amber-50 text-amber-800 border-amber-200",
  "باد": "bg-sky-50 text-sky-700 border-sky-200",
  "آب": "bg-blue-50 text-blue-700 border-blue-200",
};

export default function AstrologyPage() {
  return (
    <>
      <PageHero
        eyebrow="دانشنامه • طالع‌بینی"
        title="طالع‌بینی و برج‌های دوازده‌گانه"
        description="خورشید در هر ماه سال در یکی از دوازده برج زودیاک قرار می‌گیرد و هر برج ویژگی‌ها و نمادهای خاص خود را دارد. برج خود را انتخاب کن تا طالع روزانه، هفتگی و ماهانه‌اش را ببینی."
        crumbs={[{ label: "طالع‌بینی" }]}
      />
      <div className="container-x py-10 md:py-14 space-y-12">
        <section>
          <SectionHeading
            eyebrow={`امروز: ${faDate()}`}
            title="دوازده برج زودیاک"
            description="تاریخ‌های هر برج تقریبی و بر پایه‌ی تقویم میلادی است؛ در مرزهای برج‌ها، ساعت و سال تولد هم تعیین‌کننده است."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {zodiacSigns.map((sign) => (
              <Link key={sign.slug} href={`/astrology/${sign.slug}`} className="card card-hover p-5 block">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy text-2xl text-gold-light">
                      {sign.glyph}
                    </span>
                    <span>
                      <span className="block text-lg font-extrabold text-navy">{sign.name}</span>
                      <span className="block text-[11px] tracking-wide text-muted">{sign.nameEn}</span>
                    </span>
                  </div>
                  <span className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold ${ELEMENT_STYLE[sign.element]}`}>
                    {sign.element}
                  </span>
                </div>
                <p className="mt-3 text-xs text-muted">{sign.dates}</p>
                <p className="mt-2 text-sm leading-7 text-ink/75">{sign.description}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {sign.traits.slice(0, 3).map((t) => (
                    <span key={t} className="chip !text-[11px] !px-2.5 !py-0.5">
                      {t}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-2">
          <Link href="/astrology/chinese" className="card-dark card-hover p-6 block">
            <span className="chip chip-dark">ابزار تعاملی</span>
            <h2 className="mt-3 text-xl font-extrabold text-gold-light">طالع‌بینی چینی</h2>
            <p className="mt-2 text-sm leading-7 text-cream/70">
              سال تولدت را وارد کن تا حیوان سالت را در چرخه‌ی دوازده‌ساله‌ی تقویم چینی (موش تا خوک) ببینی.
            </p>
            <span className="mt-3 inline-block text-sm font-semibold text-gold">پیدا کردن حیوان سال ←</span>
          </Link>
          <Link href="/astrology/compatibility" className="card-dark card-hover p-6 block">
            <span className="chip chip-dark">ابزار تعاملی</span>
            <h2 className="mt-3 text-xl font-extrabold text-gold-light">سازگاری برج‌ها</h2>
            <p className="mt-2 text-sm leading-7 text-cream/70">
              دو ماه تولد را انتخاب کن و هماهنگی نمادین عناصر آتش، خاک، باد و آب را ببین؛ سرگرمی برای شناخت بهتر.
            </p>
            <span className="mt-3 inline-block text-sm font-semibold text-gold">دیدن سازگاری برج‌ها ←</span>
          </Link>
        </section>

        <section className="card p-6 md:p-8">
          <h2 className="text-xl font-extrabold text-navy">چهار عنصر زودیاک</h2>
          <p className="mt-2 max-w-3xl text-sm leading-8 text-ink/75">
            دوازده برج به چهار گروه سه‌تایی تقسیم می‌شوند: آتش (حمل، اسد، قوس)، خاک (ثور، سنبله، جدی)، باد (جوزا،
            میزان، دلو) و آب (سرطان، عقرب، حوت). در طالع‌بینی سنتی، هم‌عنصری‌ها زبان مشترک بیشتری دارند و عناصر
            مکمل (آتش با باد و خاک با آب) یکدیگر را تقویت می‌کنند.
          </p>
          <p className="mt-3 text-sm leading-8 text-ink/75">
            امروز {faDate()} است و {toFa(zodiacSigns.length)} برج در فالگیر صفحه‌ی اختصاصی با طالع روزانه، هفتگی و
            ماهانه دارند. تاریخ‌ها در این صفحه بر پایه‌ی تقویم میلادی است و ممکن است با برخی تقویم‌های فارسی یک روز
            اختلاف داشته باشد.
          </p>
          <div className="mt-6">
            <Disclaimer>
              <strong className="text-navy">سرگرمی و سنت:</strong> طالع‌بینی و ستاره‌شناسی از کهن‌ترین سنت‌های
              فرهنگی بشر است، اما پیش‌بینی‌های آن پایه‌ی علمی معتبری ندارد. طالع‌های این صفحه با الگوریتم نمادین
              و برای سرگرمی ساخته می‌شوند و نباید مبنای تصمیم‌های مهم زندگی باشند.
            </Disclaimer>
          </div>
        </section>
      </div>
    </>
  );
}
