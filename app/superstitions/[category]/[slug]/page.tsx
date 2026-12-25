import Link from "next/link";
import { notFound } from "next/navigation";
import {
  PageHero,
  ReadingMeta,
  FaqList,
  FaqJsonLd,
  SourceList,
  Disclaimer,
  JsonLd,
} from "@/components/ui";
import { allSuperstitionArticles, getSuperstitionArticle } from "@/lib/data/superstitions";
import { pageMeta } from "@/lib/seo";
import { absoluteUrl, toFa } from "@/lib/utils";

export function generateStaticParams() {
  return allSuperstitionArticles.map(({ category, article }) => ({
    category: category.slug,
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { category, slug } = await params;
  const found = getSuperstitionArticle(category, slug);
  if (!found) return {};
  return pageMeta({
    title: found.article.title,
    description: found.article.summary.slice(0, 158),
    path: `/superstitions/${category}/${slug}`,
    type: "article",
  });
}

export default async function SuperstitionArticlePage({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { category, slug } = await params;
  const found = getSuperstitionArticle(category, slug);
  if (!found) notFound();
  const { category: cat, article } = found;

  const related = (article.related ?? [])
    .map((s) => cat.articles.find((a) => a.slug === s))
    .filter(Boolean) as typeof cat.articles;

  return (
    <>
      <FaqJsonLd items={article.faq} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: article.title,
          description: article.summary,
          inLanguage: "fa-IR",
          mainEntityOfPage: absoluteUrl(`/superstitions/${cat.slug}/${article.slug}`),
          author: { "@type": "Organization", name: "فالگیر FALGIR" },
          publisher: { "@type": "Organization", name: "فالگیر FALGIR" },
          datePublished: article.updated,
          dateModified: article.updated,
          articleSection: cat.title,
        }}
      />
      <PageHero
        eyebrow={`${cat.title} • دانشنامه خرافات`}
        title={article.title}
        description={article.summary}
        crumbs={[
          { label: "دانشنامه خرافات", href: "/superstitions" },
          { label: cat.short, href: `/superstitions/${cat.slug}` },
          { label: article.title },
        ]}
      />

      <div className="container-x py-8 md:py-12">
        <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
          <article className="min-w-0 space-y-6">
            <div className="rounded-2xl border border-gold/40 bg-gold/10 p-5">
              <span className="text-xs font-extrabold text-gold">پاسخ کوتاه</span>
              <p className="mt-1.5 text-base font-medium leading-8 text-ink/90">{article.quick}</p>
            </div>

            <ReadingMeta minutes={article.minutes} updated={article.updated} />

            <div className="prose-fa">
              {article.body.map((block, i) => (
                <section key={i} className="mb-6">
                  {block.heading && <h2>{block.heading}</h2>}
                  {block.paragraphs?.map((p, j) => (
                    <p key={j}>{p}</p>
                  ))}
                  {block.list && (
                    <ul>
                      {block.list.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>

            {article.faq.length > 0 && (
              <section>
                <h2 className="mb-4 text-xl font-extrabold text-navy">پرسش‌های متداول</h2>
                <FaqList items={article.faq} />
              </section>
            )}

            {related.length > 0 && (
              <section className="card p-5">
                <h2 className="text-base font-extrabold text-navy">مقاله‌های مرتبط</h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {related.map((r) => (
                    <Link
                      key={r.slug}
                      href={`/superstitions/${cat.slug}/${r.slug}`}
                      className="rounded-full border border-navy/10 bg-white px-3.5 py-1.5 text-sm text-ink/75 hover:border-gold hover:text-navy transition"
                    >
                      {r.title}
                    </Link>
                  ))}
                </div>
              </section>
            )}

            <div className="grid gap-4">
              <SourceList sources={cat.sources} />
              <Disclaimer />
            </div>
          </article>

          <aside className="space-y-4 lg:sticky lg:top-24 h-fit">
            <nav className="card p-5" aria-label="مقالات این دسته">
              <h2 className="text-sm font-extrabold text-navy">{cat.title}</h2>
              <ul className="mt-3 space-y-1.5">
                {cat.articles.map((a) => (
                  <li key={a.slug}>
                    <Link
                      href={`/superstitions/${cat.slug}/${a.slug}`}
                      className={`block rounded-lg px-2.5 py-1.5 text-sm leading-6 transition ${
                        a.slug === article.slug ? "bg-gold/15 text-navy font-bold" : "text-ink/70 hover:bg-cream hover:text-navy"
                      }`}
                    >
                      {a.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="rounded-2xl border border-gold/30 bg-gold/8 p-4 text-[11px] leading-6 text-ink/75">
              <strong className="text-navy">خواندن بیشتر:</strong> در بخش{" "}
              <Link href="/countries" className="text-gold hover:underline">باورهای کشورها</Link> ببین فرهنگ‌های دیگر
              چگونه این باور را روایت می‌کنند.
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
