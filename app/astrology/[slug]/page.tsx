import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero, FaqList, FaqJsonLd, Disclaimer, JsonLd } from "@/components/ui";
import { SignFortune } from "@/components/tools/sign-fortune";
import { getZodiac, zodiacSigns } from "@/lib/data/astrology";
import { pageMeta } from "@/lib/seo";
import { faDate, toFa, absoluteUrl } from "@/lib/utils";

export function generateStaticParams() {
  return zodiacSigns.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const sign = getZodiac(slug);
  if (!sign) return {};
  return pageMeta({
    title: `طالع ${sign.name} (${sign.nameEn}) — طالع‌بینی امروز، هفتگی و ماهانه`,
    description: `طالع‌بینی ${sign.name} (${sign.nameEn}) در فالگیر: ویژگی‌های شخصیتی، نقاط قوت، چالش‌ها، سازگاری نمادین، عدد و رنگ خوش‌یمن و طالع روزانه، هفتگی و ماهانه.`,
    path: `/astrology/${sign.slug}`,
  });
}

export default async function SignPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const sign = getZodiac(slug);
  if (!sign) notFound();

  const compatible = sign.compatible
    .map((s) => zodiacSigns.find((z) => z.slug === s))
    .filter(Boolean) as typeof zodiacSigns;

  const faq = [
    {
      q: `برج ${sign.name} چه ویژگی‌هایی دارد؟`,
      a: `در طالع‌بینی سنتی، ${sign.name} با عنصر ${sign.element} و سیاره‌ی ${sign.planet} پیوند دارد و ویژگی‌هایی مانند ${sign.traits.join("، ")} به آن نسبت داده می‌شود.`,
    },
    {
      q: `طالع ${sign.name} امروز چگونه محاسبه می‌شود؟`,
      a: "طالع روزانه، هفتگی و ماهانه‌ی این صفحه با یک الگوریتم نمادین ثابت بر پایه‌ی برج و تاریخ به وقت تهران ساخته می‌شود. این طالع برای سرگرمی است و پیش‌بینی واقعی نیست.",
    },
    {
      q: `${sign.name} با کدام برج‌ها سازگارتر است؟`,
      a: `در طالع‌بینی سنتی، ${sign.name} با برج‌های ${compatible.map((c) => c.name).join("، ")} سازگاری بیشتری دارد؛ این سازگاری نمادین است و رابطه‌ی واقعی به افراد و رفتار آن‌ها بستگی دارد.`,
    },
  ];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: `طالع ${sign.name}`,
          url: absoluteUrl(`/astrology/${sign.slug}`),
          inLanguage: "fa-IR",
          isPartOf: { "@type": "WebSite", name: "فالگیر FALGIR", url: absoluteUrl("/") },
        }}
      />
      <FaqJsonLd items={faq} />
      <PageHero
        eyebrow={`برج ${sign.name} • ${sign.dates}`}
        title={`طالع ${sign.name} (${sign.nameEn})`}
        description={sign.description}
        crumbs={[{ label: "طالع‌بینی", href: "/astrology" }, { label: `برج ${sign.name}` }]}
      >
        <div className="flex flex-wrap items-center gap-2">
          <span className="chip chip-dark !text-base">
            {sign.glyph} {sign.name}
          </span>
          <span className="chip chip-dark">عنصر: {sign.element}</span>
          <span className="chip chip-dark">کیفیت: {sign.quality}</span>
          <span className="chip chip-dark">سیاره‌ی حاکم: {sign.planet}</span>
          <span className="text-xs text-cream/55">امروز: {faDate()}</span>
        </div>
      </PageHero>

      <div className="container-x py-8 md:py-12 space-y-8">
        <SignFortune sign={sign} />

        <div className="grid gap-5 lg:grid-cols-3">
          <div className="card p-6 lg:col-span-2">
            <h2 className="text-xl font-extrabold text-navy">شخصیت نمادین {sign.name}</h2>
            <p className="mt-2 text-sm leading-8 text-ink/80">{sign.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {sign.traits.map((t) => (
                <span key={t} className="chip">
                  {t}
                </span>
              ))}
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-gold/30 bg-gold/8 p-4">
                <h3 className="text-sm font-extrabold text-navy">نقاط قوت نمادین</h3>
                <ul className="mt-2 list-disc pr-5 text-sm leading-8 text-ink/80">
                  {sign.strengths.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-navy/8 bg-cream/60 p-4">
                <h3 className="text-sm font-extrabold text-navy">چالش پیشنهادی برای رشد</h3>
                <p className="mt-2 text-sm leading-8 text-ink/80">{sign.challenge}</p>
              </div>
            </div>
          </div>

          <div className="space-y-5">
            <div className="card p-6">
              <h2 className="text-base font-extrabold text-navy">نمادهای خوش‌یمن نمادین</h2>
              <dl className="mt-3 space-y-2.5 text-sm">
                <div className="flex justify-between gap-3">
                  <dt className="text-muted">عدد</dt>
                  <dd className="font-extrabold text-navy">{toFa(sign.luckyNumber)}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-muted">روز</dt>
                  <dd className="font-extrabold text-navy">{sign.luckyDay}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-muted">رنگ</dt>
                  <dd className="font-extrabold text-navy">{sign.luckyColor}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-muted">سیاره</dt>
                  <dd className="font-extrabold text-navy">{sign.planet}</dd>
                </div>
              </dl>
              <p className="mt-3 text-[11px] leading-6 text-muted">
                این نمادها قراردادی و سرگرم‌کننده‌اند و اثر واقعی ندارند.
              </p>
            </div>
            <div className="card p-6">
              <h2 className="text-base font-extrabold text-navy">سازگاری نمادین</h2>
              <p className="mt-1.5 text-xs leading-6 text-muted">برج‌هایی که در طالع‌بینی سنتی با {sign.name} هماهنگ‌تر دانسته می‌شوند:</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {compatible.map((c) => (
                  <Link key={c.slug} href={`/astrology/${c.slug}`} className="chip hover:bg-gold/20 transition">
                    {c.glyph} {c.name}
                  </Link>
                ))}
              </div>
              <Link href="/astrology/compatibility" className="mt-4 inline-block text-sm font-semibold text-gold hover:text-navy">
                ابزار سازگاری دو برج ←
              </Link>
            </div>
          </div>
        </div>

        <section>
          <h2 className="mb-4 text-xl font-extrabold text-navy">پرسش‌های متداول درباره‌ی برج {sign.name}</h2>
          <FaqList items={faq} />
        </section>

        <Disclaimer />

        <nav className="card p-5" aria-label="سایر برج‌ها">
          <h2 className="text-sm font-extrabold text-navy">سایر برج‌ها</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {zodiacSigns
              .filter((s) => s.slug !== sign.slug)
              .map((s) => (
                <Link key={s.slug} href={`/astrology/${s.slug}`} className="rounded-full border border-navy/10 bg-white px-3 py-1.5 text-xs text-ink/75 hover:border-gold hover:text-navy transition">
                  {s.glyph} {s.name}
                </Link>
              ))}
          </div>
        </nav>
      </div>
    </>
  );
}
