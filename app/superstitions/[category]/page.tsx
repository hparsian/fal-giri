import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero, SourceList, Disclaimer } from "@/components/ui";
import { getCategory, superstitionCategories } from "@/lib/data/superstitions";
import { pageMeta } from "@/lib/seo";
import { toFa } from "@/lib/utils";

export function generateStaticParams() {
  return superstitionCategories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const cat = getCategory(category);
  if (!cat) return {};
  return pageMeta({
    title: cat.title,
    description: cat.description.slice(0, 158),
    path: `/superstitions/${cat.slug}`,
  });
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const cat = getCategory(category);
  if (!cat) notFound();
  const others = superstitionCategories.filter((c) => c.slug !== cat.slug);

  return (
    <>
      <PageHero
        eyebrow={`دانشنامه خرافات • ${toFa(cat.articles.length)} مقاله`}
        title={cat.title}
        description={cat.description}
        crumbs={[{ label: "دانشنامه خرافات", href: "/superstitions" }, { label: cat.short }]}
      />
      <div className="container-x py-8 md:py-12">
        <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
          <div className="min-w-0 space-y-4">
            {cat.articles.map((a) => (
              <Link key={a.slug} href={`/superstitions/${cat.slug}/${a.slug}`} className="card card-hover p-5 block">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="chip">{cat.short}</span>
                  <span className="text-[11px] text-muted">مطالعه: {toFa(a.minutes)} دقیقه</span>
                </div>
                <h2 className="mt-3 text-lg font-extrabold leading-relaxed text-navy">{a.title}</h2>
                <p className="mt-2 text-sm leading-7 text-ink/70">{a.summary}</p>
                <span className="mt-3 inline-block text-sm font-semibold text-gold">خواندن مقاله ←</span>
              </Link>
            ))}
            <SourceList sources={cat.sources} />
            <Disclaimer />
          </div>

          <aside className="space-y-4 lg:sticky lg:top-24 h-fit">
            <nav className="card p-5" aria-label="فهرست مقالات این دسته">
              <h2 className="text-sm font-extrabold text-navy">در این دسته</h2>
              <ul className="mt-3 space-y-1.5">
                {cat.articles.map((a) => (
                  <li key={a.slug}>
                    <Link href={`/superstitions/${cat.slug}/${a.slug}`} className="block rounded-lg px-2.5 py-1.5 text-sm text-ink/70 hover:bg-cream hover:text-navy transition">
                      {a.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <nav className="card p-5" aria-label="دسته‌های دیگر">
              <h2 className="text-sm font-extrabold text-navy">دسته‌های دیگر</h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {others.map((c) => (
                  <Link key={c.slug} href={`/superstitions/${c.slug}`} className="chip hover:bg-gold/20 transition">
                    {c.short}
                  </Link>
                ))}
              </div>
            </nav>
          </aside>
        </div>
      </div>
    </>
  );
}
