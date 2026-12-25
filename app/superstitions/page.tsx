import Link from "next/link";
import { PageHero, SectionHeading, Disclaimer } from "@/components/ui";
import { superstitionCategories, totalSuperstitionCount, allSuperstitionArticles } from "@/lib/data/superstitions";
import { Icon } from "@/lib/icons";
import { pageMeta } from "@/lib/seo";
import { toFa } from "@/lib/utils";

export const metadata = pageMeta({
  title: "دانشنامه خرافات و باورهای عامیانه",
  description:
    "دانشنامه جامع خرافات و باورهای عامیانه: چشم زخم، خوش‌شانسی و بدشانسی، جادو و طلسم، حیوانات و نشانه‌ها، باورهای خانه، عشق و بخت، اعداد و نمادها. با نگاه فرهنگی و تاریخی.",
  path: "/superstitions",
});

export default function SuperstitionsPage() {
  const featured = allSuperstitionArticles.slice(0, 6);

  return (
    <>
      <PageHero
        eyebrow={`دانشنامه • ${toFa(totalSuperstitionCount)} مقاله در ${toFa(superstitionCategories.length)} دسته`}
        title="دانشنامه خرافات و باورهای عامیانه"
        description="از چشم زخم و مهره‌ی آبی تا آینه‌ی شکسته، نعل اسب، باورهای خانه و جادو در تمدن‌های باستانی: در این دانشنامه ریشه‌ی باورها، تفاوت روایت‌های فرهنگی و نکته‌های تاریخی را می‌خوانی. این بخش کاملاً فرهنگی و آموزشی است."
        crumbs={[{ label: "دانشنامه خرافات" }]}
      />

      <div className="container-x py-10 md:py-14 space-y-12">
        <section>
          <SectionHeading
            eyebrow="دسته‌بندی موضوعی"
            title="خرافات را از کدام دریچه ببینیم؟"
            description="هر دسته شامل مقاله‌های مستقل با نگاه مردم‌شناختی و تاریخی است."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {superstitionCategories.map((cat) => (
              <Link key={cat.slug} href={`/superstitions/${cat.slug}`} className="card card-hover p-5 block">
                <div className="flex items-start justify-between gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy text-gold-light">
                    <Icon name={cat.icon} size={22} />
                  </span>
                  <span className="chip">{toFa(cat.articles.length)} مقاله</span>
                </div>
                <h2 className="mt-4 text-lg font-extrabold text-navy">{cat.title}</h2>
                <p className="mt-2 text-sm leading-7 text-ink/70 line-clamp-3">{cat.description}</p>
                <span className="mt-3 inline-block text-sm font-semibold text-gold">ورود به دسته ←</span>
              </Link>
            ))}
          </div>
        </section>

        <section>
          <SectionHeading eyebrow="تازه‌ها و پربازدیدها" title="مقاله‌های پیشنهادی" href="/superstitions/evil-eye" hrefLabel="شروع از چشم‌زخم" />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {featured.map(({ category, article }) => (
              <Link
                key={`${category.slug}-${article.slug}`}
                href={`/superstitions/${category.slug}/${article.slug}`}
                className="card card-hover p-5 block"
              >
                <span className="chip">{category.short}</span>
                <h3 className="mt-3 text-base font-extrabold leading-relaxed text-navy">{article.title}</h3>
                <p className="mt-2 text-sm leading-7 text-ink/70">{article.summary}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="card p-6 md:p-8">
          <h2 className="text-xl font-extrabold text-navy">چطور این دانشنامه را خواندیم؟</h2>
          <p className="mt-2 max-w-3xl text-sm leading-8 text-ink/75">
            در فالگیر، خرافات را نه به‌عنوان واقعیت علمی و نه با لحن تمسخر، بلکه به‌عنوان بخشی از فرهنگ انسانی بررسی
            می‌کنیم. هر مقاله ابتدا پاسخ کوتاه را می‌گوید، سپس ریشه‌ی تاریخی و روایت‌های فرهنگی مختلف را توضیح می‌دهد و
            در پایان به منابع معتبر برای مطالعه‌ی بیشتر اشاره می‌کند. جاهایی که باورها با هم متفاوت‌اند، این تفاوت را
            صریح بیان می‌کنیم و از تعمیم یک باور محلی به یک ملت پرهیز می‌کنیم.
          </p>
          <div className="mt-6">
            <Disclaimer>
              <strong className="text-navy">اعتماد و شفافیت:</strong> هیچ‌کدام از باورهای این بخش اثر جادویی اثبات‌شده
              ندارند. فالگیر نه خدمات «رفع طلسم» ارائه می‌کند و نه با ترساندن کاربران، به فروش تعویذ و طلسم روی می‌آورد.
            </Disclaimer>
          </div>
        </section>
      </div>
    </>
  );
}
