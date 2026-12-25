import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero, FaqList, FaqJsonLd, Disclaimer, JsonLd } from "@/components/ui";
import { DREAM_CATEGORIES, dreamSymbols, dreamsByCategory, getDream } from "@/lib/data/dreams";
import { pageMeta } from "@/lib/seo";
import { absoluteUrl, toFa } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const dream = getDream(slug);
  if (!dream) return {};
  return pageMeta({
    title: `تعبیر خواب ${dream.name} — معنی دیدن ${dream.name} در خواب`,
    description: `تعبیر خواب ${dream.name} در فالگیر: ${dream.quick}`.slice(0, 158),
    path: `/dream-meaning/${dream.slug}`,
    type: "article",
  });
}

export default async function DreamDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const dream = getDream(slug);
  if (!dream) notFound();

  const category = DREAM_CATEGORIES.find((c) => c.key === dream.category);
  const related = dreamsByCategory(dream.category)
    .filter((d) => d.slug !== dream.slug)
    .slice(0, 6);

  return (
    <>
      <FaqJsonLd items={dream.faq} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: `تعبیر خواب ${dream.name}`,
          description: dream.summary,
          inLanguage: "fa-IR",
          mainEntityOfPage: absoluteUrl(`/dream-meaning/${dream.slug}`),
          author: { "@type": "Organization", name: "فالگیر FALGIR" },
          publisher: { "@type": "Organization", name: "فالگیر FALGIR" },
          dateModified: "2026-12-20",
          articleSection: category?.label,
        }}
      />
      <PageHero
        eyebrow={`تعبیر خواب • ${category?.label ?? ""}`}
        title={`تعبیر خواب ${dream.name}`}
        description={dream.summary}
        crumbs={[{ label: "تعبیر خواب", href: "/dream-meaning" }, { label: dream.name }]}
      />

      <div className="container-x py-8 md:py-12">
        <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
          <article className="min-w-0 space-y-6">
            <div className="rounded-2xl border border-gold/35 bg-gold/8 p-5">
              <h2 className="text-sm font-extrabold text-navy">پاسخ کوتاه</h2>
              <p className="mt-2 text-base leading-8 text-ink/85 font-medium">{dream.quick}</p>
            </div>

            <section>
              <h2 className="text-xl font-extrabold text-navy">تعبیر خواب {dream.name} از نگاه‌های مختلف</h2>
              <div className="mt-4 space-y-4">
                {dream.views.map((v) => (
                  <div key={v.label} className="card p-5">
                    <h3 className="text-base font-extrabold text-navy">{v.label}</h3>
                    <p className="mt-2 text-sm leading-8 text-ink/80">{v.text}</p>
                  </div>
                ))}
              </div>
            </section>

            {dream.psychological && (
              <div className="rounded-2xl border border-navy/10 bg-white p-5">
                <h2 className="text-sm font-extrabold text-navy">یک نکته‌ی مراقبتی</h2>
                <p className="mt-2 text-sm leading-8 text-ink/75">{dream.psychological}</p>
              </div>
            )}

            <section>
              <h2 className="text-xl font-extrabold text-navy">پرسش‌های متداول درباره‌ی تعبیر خواب {dream.name}</h2>
              <div className="mt-4">
                <FaqList items={dream.faq} />
              </div>
            </section>

            <div className="rounded-2xl border border-navy/10 bg-white p-5">
              <h2 className="text-sm font-extrabold text-navy">نمادهای مرتبط در خواب</h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {dream.keywords.map((k) => (
                  <span key={k} className="chip">
                    {k}
                  </span>
                ))}
              </div>
              {related.length > 0 && (
                <div className="mt-4">
                  <p className="text-xs text-muted">از همین دسته:</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {related.map((r) => (
                      <Link
                        key={r.slug}
                        href={`/dream-meaning/${r.slug}`}
                        className="rounded-full border border-navy/10 bg-white px-3.5 py-1.5 text-sm text-ink/75 hover:border-gold hover:text-navy transition"
                      >
                        تعبیر خواب {r.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="card-dark p-6">
              <h2 className="text-lg font-extrabold text-gold-light">خواب کاملت را هم بنویس</h2>
              <p className="mt-2 text-sm leading-7 text-cream/70">
                خواب‌ها معمولاً چند نماد دارند. متن خوابت را در ابزار تعبیر خواب بنویس تا نمادهای اصلی آن را کنار هم
                ببینی.
              </p>
              <Link href="/dream-meaning" className="btn-gold mt-4 !py-2.5 text-sm">
                جست‌وجوی خواب با متن
              </Link>
            </div>

            <Disclaimer />
          </article>

          <aside className="space-y-4 lg:sticky lg:top-24 h-fit">
            <div className="card p-5">
              <h2 className="text-sm font-extrabold text-navy">همه‌ی نمادهای خواب</h2>
              <div className="mt-3 space-y-1.5 max-h-[420px] overflow-y-auto pl-1">
                {dreamSymbols.map((d) => (
                  <Link
                    key={d.slug}
                    href={`/dream-meaning/${d.slug}`}
                    className={`block rounded-lg px-3 py-1.5 text-sm transition ${
                      d.slug === dream.slug ? "bg-gold/15 text-navy font-bold" : "text-ink/70 hover:bg-cream hover:text-navy"
                    }`}
                  >
                    {d.name}
                  </Link>
                ))}
              </div>
              <p className="mt-3 text-[11px] text-muted">{toFa(dreamSymbols.length)} نماد در {toFa(DREAM_CATEGORIES.length)} دسته</p>
            </div>
            <div className="rounded-2xl border border-gold/30 bg-gold/8 p-4 text-[11px] leading-6 text-ink/75">
              <strong className="text-navy">یادآوری:</strong> تعبیر خواب در فالگیر سرگرمی و فرهنگی است و تشخیص
              پزشکی یا روان‌شناختی نیست.
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
