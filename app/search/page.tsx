import Link from "next/link";
import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import { searchAll } from "@/lib/search";
import { pageMeta } from "@/lib/seo";
import { toFa } from "@/lib/utils";

export const metadata: Metadata = pageMeta({
  title: "جست‌وجو",
  description: "جست‌وجو در دانشنامه، ابزارها، نمادها، تعبیر خواب، کشورها و داستان‌های فالگیر.",
  path: "/search",
});

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const query = (q ?? "").trim().slice(0, 100);
  const results = query ? searchAll(query) : [];

  const SUGGESTIONS = [
    "فال قهوه",
    "فال تاروت",
    "تعبیر خواب مار",
    "تعبیر خواب دندان",
    "چشم زخم",
    "نعل اسب",
    "عدد ۱۱۱",
    "فال حافظ",
    "طالع حمل",
    "گربه سیاه",
  ];

  return (
    <>
      <PageHero
        eyebrow="جست‌وجوی سریع"
        title={query ? `نتایج جست‌وجو برای «${query}»` : "جست‌وجو در فالگیر"}
        description={
          query
            ? results.length > 0
              ? `${toFa(results.length)} نتیجه در دانشنامه، ابزارها و بخش‌های فالگیر پیدا شد.`
              : "نتیجه‌ای پیدا نشد. املای عبارت را بررسی کن یا یکی از پیشنهادهای زیر را امتحان کن."
            : "در دانشنامه‌ی خرافات، تعبیر خواب، نمادها، کشورها، داستان‌ها و ابزارها جست‌وجو کن."
        }
        crumbs={[{ label: "جست‌وجو" }]}
      >
        <form action="/search" method="get" role="search" className="flex max-w-xl gap-2">
          <input
            name="q"
            type="search"
            defaultValue={query}
            placeholder="مثلاً: تعبیر خواب مار"
            aria-label="عبارت جست‌وجو"
            className="field-dark !py-3"
          />
          <button type="submit" className="btn-gold shrink-0 !py-3">
            جست‌وجو
          </button>
        </form>
      </PageHero>

      <div className="container-x py-8 md:py-12 space-y-8">
        {!query && (
          <div className="card p-5">
            <h2 className="text-sm font-extrabold text-navy">جست‌وجوهای پرطرفدار</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {SUGGESTIONS.map((s) => (
                <Link key={s} href={`/search?q=${encodeURIComponent(s)}`} className="chip hover:bg-gold/20 transition">
                  {s}
                </Link>
              ))}
            </div>
          </div>
        )}

        {query && results.length > 0 && (
          <ul className="space-y-3">
            {results.map((r) => (
              <li key={r.href}>
                <Link href={r.href} className="card card-hover p-5 block">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="chip">{r.kind}</span>
                  </div>
                  <h2 className="mt-2 text-base font-extrabold text-navy">{r.title}</h2>
                  <p className="mt-1 text-sm leading-7 text-ink/70 line-clamp-2">{r.description}</p>
                </Link>
              </li>
            ))}
          </ul>
        )}

        {query && results.length === 0 && (
          <div className="card p-6 text-center">
            <p className="text-3xl" aria-hidden="true">🔍</p>
            <h2 className="mt-3 text-lg font-extrabold text-navy">چیزی پیدا نکردیم</h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-muted">
              می‌توانی کلمه‌ی کوتاه‌تری امتحان کنی، مثلاً «مار» به جای «تعبیر خواب مار»، یا از پیشنهادهای زیر استفاده کنی.
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {SUGGESTIONS.map((s) => (
                <Link key={s} href={`/search?q=${encodeURIComponent(s)}`} className="chip hover:bg-gold/20 transition">
                  {s}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
