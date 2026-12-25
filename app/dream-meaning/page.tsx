import Link from "next/link";
import { PageHero, SectionHeading, Disclaimer } from "@/components/ui";
import { DreamSearch } from "@/components/tools/dream-search";
import { DREAM_CATEGORIES, dreamSymbols, dreamsByCategory } from "@/lib/data/dreams";
import { Icon } from "@/lib/icons";
import { pageMeta } from "@/lib/seo";
import { toFa } from "@/lib/utils";

export const metadata = pageMeta({
  title: "تعبیر خواب — جست‌وجوی نمادهای خواب",
  description:
    "تعبیر خواب آنلاین: خوابت را بنویس یا نماد را جست‌وجو کن. تعبیر خواب مار، دندان، آب، مرده، سقوط، پرواز و ده‌ها نماد دیگر را از نگاه سنت‌های ایرانی، اسلامی و فرهنگی بخوان.",
  path: "/dream-meaning",
});

export default async function DreamPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const initialQuery = (q ?? "").slice(0, 200);

  return (
    <>
      <PageHero
        eyebrow={`دانشنامه • ${toFa(dreamSymbols.length)} نماد خواب`}
        title="تعبیر خواب"
        description="خواب‌ها زبان نمادین ذهن‌اند. خوابت را بنویس تا نمادهای اصلی آن را پیدا کنیم، یا از میان نمادهای پرجست‌وجو یکی را انتخاب کن و تعبیرهای سنتی و نگاه‌های فرهنگی درباره‌ی آن را بخوان."
        crumbs={[{ label: "تعبیر خواب" }]}
      />
      <div className="container-x py-8 md:py-12 space-y-12">
        <section>
          <DreamSearch initialQuery={initialQuery} />
        </section>

        <section>
          <SectionHeading
            eyebrow={`${toFa(DREAM_CATEGORIES.length)} دسته‌بندی`}
            title="دسته‌های تعبیر خواب"
            description="نمادهای خواب در دسته‌های موضوعی مرتب شده‌اند تا سریع‌تر به آنچه می‌خواهی برسی."
          />
          <div className="grid gap-3 grid-cols-2 md:grid-cols-4">
            {DREAM_CATEGORIES.map((c) => {
              const count = dreamsByCategory(c.key).length;
              const first = dreamsByCategory(c.key)[0];
              return (
                <Link
                  key={c.key}
                  href={first ? `/dream-meaning/${first.slug}` : "/dream-meaning"}
                  className="card card-hover p-4 flex items-start gap-3"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy text-gold-light">
                    <Icon name={c.icon} size={18} />
                  </span>
                  <span>
                    <span className="block text-sm font-extrabold text-navy">{c.label}</span>
                    <span className="mt-0.5 block text-[11px] text-muted leading-5">{c.description}</span>
                    <span className="mt-1 block text-[11px] text-gold">{toFa(count)} نماد</span>
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        <section>
          <SectionHeading eyebrow="فهرست کامل" title="همه‌ی نمادهای خواب" />
          <div className="space-y-6">
            {DREAM_CATEGORIES.map((c) => (
              <div key={c.key}>
                <h3 className="text-base font-extrabold text-navy flex items-center gap-2">
                  <Icon name={c.icon} size={17} className="text-gold" />
                  {c.label}
                </h3>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {dreamsByCategory(c.key).map((d) => (
                    <Link
                      key={d.slug}
                      href={`/dream-meaning/${d.slug}`}
                      className="rounded-full border border-navy/10 bg-white px-3.5 py-1.5 text-sm text-ink/75 hover:border-gold hover:text-navy transition"
                    >
                      تعبیر خواب {d.name}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <Disclaimer>
          <strong className="text-navy">تعبیر خواب، فرهنگی و نمادین است:</strong> تعبیرهایی که در فالگیر می‌خوانی
          از سنت‌های ایرانی، اسلامی و فرهنگ‌های دیگر گرد آمده‌اند و برای سرگرمی و آشنایی فرهنگی‌اند. تعبیر خواب
          تشخیص پزشکی یا روان‌شناختی نیست و پیش‌بینی قطعی آینده هم نیست. اگر خواب‌های آزاردهنده یا مکرر داری،
          گفت‌وگو با مشاور یا پزشک می‌تواند کمک‌کننده باشد.
        </Disclaimer>
      </div>
    </>
  );
}
