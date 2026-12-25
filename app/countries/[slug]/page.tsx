import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero, Disclaimer, JsonLd } from "@/components/ui";
import { countries, getCountry } from "@/lib/data/countries";
import { pageMeta } from "@/lib/seo";
import { absoluteUrl } from "@/lib/utils";

export function generateStaticParams() {
  return countries.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const country = getCountry(slug);
  if (!country) return {};
  return pageMeta({
    title: `باورها، فال‌ها و افسانه‌های ${country.name}`,
    description: `${country.summary} نمادهای خوش‌شانسی، باورهای ناخوشایند، افسانه‌ها و آیین‌های ${country.name} را در فالگیر بخوانید.`.slice(0, 158),
    path: `/countries/${country.slug}`,
    type: "article",
  });
}

function ListCard({ title, items, icon }: { title: string; items: string[]; icon: string }) {
  return (
    <section className="card p-5">
      <h2 className="text-base font-extrabold text-navy flex items-center gap-2">
        <span aria-hidden="true">{icon}</span>
        {title}
      </h2>
      {items.length > 0 ? (
        <ul className="mt-3 space-y-2.5 text-sm leading-8 text-ink/80">
          {items.map((item) => (
            <li key={item} className="flex gap-2">
              <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-3 text-sm leading-8 text-ink/70">در این بخش موردی ثبت نشده است.</p>
      )}
    </section>
  );
}

export default async function CountryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const country = getCountry(slug);
  if (!country) notFound();
  const others = countries.filter((c) => c.slug !== country.slug).slice(0, 10);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: `باورها، فال‌ها و افسانه‌های ${country.name}`,
          description: country.summary,
          inLanguage: "fa-IR",
          mainEntityOfPage: absoluteUrl(`/countries/${country.slug}`),
          author: { "@type": "Organization", name: "فالگیر FALGIR" },
          publisher: { "@type": "Organization", name: "فالگیر FALGIR" },
        }}
      />
      <PageHero
        eyebrow={`باورهای کشورها • ${country.name}`}
        title={`باورها و افسانه‌های ${country.name}`}
        description={country.summary}
        crumbs={[{ label: "باورهای کشورها", href: "/countries" }, { label: country.name }]}
      />

      <div className="container-x py-8 md:py-12">
        <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
          <article className="min-w-0 space-y-6">
            <div className="card p-5 md:p-6 flex gap-4 items-start">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-navy text-3xl" aria-hidden="true">
                {country.flag}
              </span>
              <div>
                <h2 className="text-xl font-extrabold text-navy">{country.name}</h2>
                {country.localName && <p className="text-xs text-muted">{country.localName}</p>}
                <p className="mt-2 text-sm leading-8 text-ink/80">{country.intro}</p>
              </div>
            </div>

            <ListCard title="باورهای مشهور" items={country.beliefs} icon="🔮" />
            <ListCard title="فال‌های سنتی" items={country.fortune} icon="☕" />
            <div className="grid gap-4 md:grid-cols-2">
              <ListCard title="نمادهای خوش‌شانسی" items={country.lucky} icon="🍀" />
              <ListCard title="باورهای بدشانسی" items={country.unlucky} icon="⚠️" />
            </div>
            <ListCard title="افسانه‌ها و داستان‌های عامیانه" items={country.legends} icon="📖" />
            <ListCard title="آیین‌ها و سنت‌ها" items={country.rituals} icon="🕯️" />

            <section className="rounded-2xl border border-navy/10 bg-white p-5">
              <h2 className="text-sm font-extrabold text-navy">منابع و تاریخچه</h2>
              <ul className="mt-2 list-disc pr-5 text-sm leading-8 text-ink/75">
                {country.sources.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              <p className="mt-2 text-xs leading-6 text-muted">
                فهرست بالا برای مطالعه‌ی بیشتر است. باورهای هر کشور در مناطق و خانواده‌های مختلف صورت‌های متفاوتی دارد
                و آنچه اینجا می‌خوانی، نمونه‌هایی از روایت‌های شناخته‌شده است، نه باور همه‌ی مردم.
              </p>
            </section>

            <Disclaimer>
              <strong className="text-navy">احترام به تنوع فرهنگی:</strong> این صفحه برای آشنایی فرهنگی و سرگرمی
              نوشته شده است و هیچ باور عامیانه‌ای در آن تأیید علمی یا توصیه‌ی عملی تلقی نمی‌شود.
            </Disclaimer>
          </article>

          <aside className="space-y-4 lg:sticky lg:top-24 h-fit">
            <div className="card p-5">
              <h2 className="text-sm font-extrabold text-navy">کشورهای دیگر</h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {others.map((c) => (
                  <Link key={c.slug} href={`/countries/${c.slug}`} className="chip hover:bg-gold/20 transition">
                    <span aria-hidden="true">{c.flag}</span>
                    {c.name}
                  </Link>
                ))}
              </div>
              <Link href="/countries" className="mt-4 inline-block text-sm font-semibold text-gold hover:text-navy">
                همه‌ی کشورها ←
              </Link>
            </div>
            <div className="card p-5">
              <h2 className="text-sm font-extrabold text-navy">بیشتر بخوان</h2>
              <div className="mt-3 space-y-1.5 text-sm">
                <Link href="/superstitions/evil-eye" className="block text-ink/70 hover:text-gold transition">
                  چشم زخم و باورهای محافظتی
                </Link>
                <Link href="/symbols" className="block text-ink/70 hover:text-gold transition">
                  نمادشناسی
                </Link>
                <Link href="/stories" className="block text-ink/70 hover:text-gold transition">
                  داستان‌ها و افسانه‌ها
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
