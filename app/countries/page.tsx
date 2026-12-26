import Link from "next/link";
import { PageHero, Disclaimer } from "@/components/ui";
import { countries } from "@/lib/data/countries";
import { pageMeta } from "@/lib/seo";
import { toFa } from "@/lib/utils";

export const metadata = pageMeta({
  title: "باورهای عامیانه کشورهای جهان",
  description:
    "باورها، فال‌های سنتی، نمادهای خوش‌شانسی و افسانه‌های کشورها و فرهنگ‌های جهان: ایران، ترکیه، هند، چین، ژاپن، یونان، مصر، ایتالیا، روسیه و بیش از ۱۵ فرهنگ.",
  path: "/countries",
});

export default function CountriesPage() {
  return (
    <>
      <PageHero
        eyebrow={`دانشنامه • ${toFa(countries.length)} کشور و فرهنگ`}
        title="باورهای کشورهای جهان"
        description="از اسپند و فال حافظ در ایران تا نازار ترکیه، فنگ‌شوی چین، ماتی یونان و روز مردگان مکزیک: در این بخش با باورها، فال‌ها، نمادها و افسانه‌های فرهنگ‌های مختلف آشنا می‌شوی."
        crumbs={[{ label: "باورهای کشورها" }]}
      />
      <div className="container-x py-10 md:py-14 space-y-10">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {countries.map((c) => (
            <Link key={c.slug} href={`/countries/${c.slug}`} className="card card-hover p-5 block">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy text-2xl" aria-hidden="true">
                    {c.flag}
                  </span>
                  <span>
                    <span className="block text-lg font-extrabold text-navy">{c.name}</span>
                    {c.localName && <span className="block text-[11px] text-muted">{c.localName}</span>}
                  </span>
                </div>
              </div>
              <p className="mt-3 text-sm leading-7 text-ink/75">{c.summary}</p>
              <span className="mt-3 inline-block text-sm font-semibold text-gold">خواندن باورها ←</span>
            </Link>
          ))}
        </div>

        <div className="card p-6 md:p-8">
          <h2 className="text-xl font-extrabold text-navy">چرا در این بخش از تعمیم پرهیز می‌کنیم؟</h2>
          <p className="mt-2 max-w-3xl text-sm leading-8 text-ink/75">
            هر کشور از اقوام، زبان‌ها و باورهای گوناگون تشکیل شده است. چیزی که در یک شهر یا خانواده رایج است،
            لزوماً باور همه‌ی مردم آن کشور نیست. در فالگیر تلاش می‌کنیم هر باور را با زمینه‌ی فرهنگی و منطقه‌ای‌اش
            معرفی کنیم و از جمله‌هایی مثل «همه‌ی مردم فلان کشور چنین باوری دارند» بپرهیزیم.
          </p>
          <div className="mt-6">
            <Disclaimer>
              <strong className="text-navy">نگاه مردم‌شناختی:</strong> این صفحات برای آشنایی فرهنگی و سرگرمی نوشته
              شده‌اند. باورهای معرفی‌شده اعتقاد رسمی یا علمی همه‌ی مردم آن کشورها نیستند.
            </Disclaimer>
          </div>
        </div>
      </div>
    </>
  );
}
