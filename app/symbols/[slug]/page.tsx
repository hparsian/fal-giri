import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero, FaqList, FaqJsonLd, Disclaimer, JsonLd } from "@/components/ui";
import { Icon } from "@/lib/icons";
import { getSymbol, symbols } from "@/lib/data/symbols";
import { pageMeta } from "@/lib/seo";
import { absoluteUrl } from "@/lib/utils";

export function generateStaticParams() {
  return symbols.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const sym = getSymbol(slug);
  if (!sym) return {};
  return pageMeta({
    title: `نماد ${sym.name} — معنی و ریشه‌های فرهنگی`,
    description: sym.quick.slice(0, 158),
    path: `/symbols/${sym.slug}`,
    type: "article",
  });
}

export default async function SymbolDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const sym = getSymbol(slug);
  if (!sym) notFound();
  const others = symbols.filter((s) => s.slug !== sym.slug).slice(0, 8);

  return (
    <>
      <FaqJsonLd items={sym.faq} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: `نماد ${sym.name}`,
          description: sym.summary,
          inLanguage: "fa-IR",
          mainEntityOfPage: absoluteUrl(`/symbols/${sym.slug}`),
          author: { "@type": "Organization", name: "فالگیر FALGIR" },
          publisher: { "@type": "Organization", name: "فالگیر FALGIR" },
        }}
      />
      <PageHero
        eyebrow="نمادشناسی"
        title={`نماد ${sym.name}`}
        description={sym.summary}
        crumbs={[{ label: "نمادشناسی", href: "/symbols" }, { label: sym.name }]}
      />
      <div className="container-x py-8 md:py-12">
        <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
          <article className="min-w-0 space-y-6">
            <div className="rounded-2xl border border-gold/40 bg-gold/10 p-5">
              <span className="text-xs font-extrabold text-gold">پاسخ کوتاه</span>
              <p className="mt-1.5 text-base font-medium leading-8 text-ink/90">{sym.quick}</p>
            </div>

            <section>
              <h2 className="text-xl font-extrabold text-navy">معنای {sym.name} در فرهنگ‌ها</h2>
              <div className="mt-4 space-y-4">
                {sym.cultures.map((c) => (
                  <div key={c.label} className="card p-5">
                    <h3 className="text-base font-extrabold text-navy">{c.label}</h3>
                    <p className="mt-2 text-sm leading-8 text-ink/80">{c.text}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="card p-5">
              <h2 className="text-base font-extrabold text-navy">کلیدواژه‌های نمادین</h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {sym.meanings.map((m) => (
                  <span key={m} className="chip">
                    {m}
                  </span>
                ))}
              </div>
              <p className="mt-4 rounded-xl border border-navy/8 bg-cream/70 p-4 text-sm leading-8 text-ink/80">
                <strong className="text-navy">آیا می‌دانستید؟</strong> {sym.didYouKnow}
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-xl font-extrabold text-navy">پرسش‌های متداول</h2>
              <FaqList items={sym.faq} />
            </section>

            <Disclaimer />
          </article>

          <aside className="space-y-4 lg:sticky lg:top-24 h-fit">
            <div className="card p-5">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-navy text-gold-light">
                <Icon name={sym.icon} size={26} />
              </span>
              <h2 className="mt-3 text-lg font-extrabold text-navy">{sym.name}</h2>
              <p className="mt-1 text-sm leading-7 text-ink/70">{sym.summary}</p>
              <Link href="/symbols" className="mt-3 inline-block text-sm font-semibold text-gold hover:text-navy">
                همه‌ی نمادها ←
              </Link>
            </div>
            <div className="card p-5">
              <h2 className="text-sm font-extrabold text-navy">نمادهای دیگر</h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {others.map((s) => (
                  <Link key={s.slug} href={`/symbols/${s.slug}`} className="chip hover:bg-gold/20 transition">
                    {s.name}
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
