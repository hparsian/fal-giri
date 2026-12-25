import Link from "next/link";
import { PageHero, SectionHeading, Disclaimer } from "@/components/ui";
import { Icon } from "@/lib/icons";
import { symbols } from "@/lib/data/symbols";
import { pageMeta } from "@/lib/seo";
import { toFa } from "@/lib/utils";

export const metadata = pageMeta({
  title: "نمادشناسی — معنی نمادها در فرهنگ‌های جهان",
  description:
    "معنی گربه سیاه، جغد، کلاغ، مار، پروانه، چشم، کلید، خورشید، ماه، ستاره، نعل اسب و اعداد تکراری مانند ۱۱۱ و ۲۲۲ را در فرهنگ‌های ایران و جهان بخوانید.",
  path: "/symbols",
});

export default function SymbolsPage() {
  return (
    <>
      <PageHero
        eyebrow={`دانشنامه • ${toFa(symbols.length)} نماد`}
        title="نمادشناسی"
        description="نمادها زبان مشترک فرهنگ‌ها هستند، اما معنای هر نماد از فرهنگی به فرهنگ دیگر تغییر می‌کند. در این بخش نمادهای پرکاربرد جهان را از نگاه تاریخی و فرهنگی می‌شناسیم."
        crumbs={[{ label: "نمادشناسی" }]}
      />
      <div className="container-x py-10 md:py-14 space-y-12">
        <section>
          <SectionHeading eyebrow="فرهنگ نمادها" title="نماد را انتخاب کن" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {symbols.map((s) => (
              <Link key={s.slug} href={`/symbols/${s.slug}`} className="card card-hover p-5 flex gap-4 items-start">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-navy text-gold-light">
                  <Icon name={s.icon} size={22} />
                </span>
                <span className="min-w-0">
                  <span className="block text-base font-extrabold text-navy">{s.name}</span>
                  <span className="mt-1 block text-sm leading-7 text-ink/70">{s.summary}</span>
                  <span className="mt-2 inline-block text-xs font-semibold text-gold">معنی نماد ←</span>
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="card p-6 md:p-8">
          <h2 className="text-xl font-extrabold text-navy">نمادها از کجا می‌آیند؟</h2>
          <p className="mt-2 max-w-3xl text-sm leading-8 text-ink/75">
            انسان از دیرباز برای بیان چیزهایی که گفتنشان دشوار بود از نماد کمک گرفته است: خورشید برای روشنایی، مار
            برای دگرگونی و درمان، چشم برای آگاهی و محافظت. برخی نمادها مانند آب و آتش در بسیاری فرهنگ‌ها مشترک‌اند و
            برخی دیگر مانند گربه‌ی سیاه معنایی متناقض دارند. شناخت این تفاوت‌ها به ما کمک می‌کند فرهنگ‌های دیگر را
            بهتر بفهمیم.
          </p>
          <div className="mt-6">
            <Disclaimer>
              <strong className="text-navy">نگاه فرهنگی:</strong> معانی نمادها قراردادی و فرهنگی‌اند و پیش‌بینی
              قطعی آینده یا اثر جادویی ندارند. برای مطالعه‌ی بیشتر می‌توانی به{" "}
              <Link href="/superstitions" className="text-gold hover:underline">دانشنامه‌ی خرافات</Link> و{" "}
              <Link href="/countries" className="text-gold hover:underline">باورهای کشورها</Link> سر بزنی.
            </Disclaimer>
          </div>
        </section>
      </div>
    </>
  );
}
