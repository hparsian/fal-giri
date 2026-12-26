import { PageHero, Disclaimer } from "@/components/ui";
import { superstitionCategories } from "@/lib/data/superstitions";
import { packageInfo } from "@/lib/data/sources";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "منابع و کتاب‌شناسی",
  description:
    "منابع و مطالعه‌ی بیشتر برای دانشنامه‌ی فالگیر: کتاب‌هایی درباره‌ی چشم زخم، خرافات، نمادها، افسانه‌ها، عددشناسی و تاریخ جادو. همراه با توضیح درباره‌ی روش ارجاع.",
  path: "/sources",
});

export default function SourcesPage() {
  return (
    <>
      <PageHero
        eyebrow="کتاب‌شناسی"
        title="منابع و مطالعه‌ی بیشتر"
        description="محتوای دانشنامه‌ی فالگیر بر پایه‌ی مطالعه‌ی آثار مردم‌شناختی، تاریخی و فرهنگ‌نامه‌ها نوشته شده است. این صفحه فهرست منابعی است که برای مطالعه‌ی بیشتر به آن‌ها ارجاع می‌دهیم."
        crumbs={[{ label: "منابع" }]}
      />
      <div className="container-x py-10 md:py-14 space-y-8">
        <div className="card p-6 md:p-8">
          <h2 className="text-xl font-extrabold text-navy">روش ارجاع ما</h2>
          <p className="mt-2 text-sm leading-8 text-ink/75 max-w-3xl">
            در پایان هر دسته‌ی دانشنامه فهرست کوتاهی از منابع آمده است. این منابع برای مطالعه‌ی بیشتر معرفی شده‌اند و
            متن مقالات ترجمه یا نقل مستقیم از آن‌ها نیست. در مورد باورهای عامیانه، خود متن‌ها معمولاً گردآمده از
            روایت‌های شفاهی و پژوهش‌های میدانی‌اند و در هر منطقه تفاوت دارند؛ بنابراین از ارائه‌ی آمار یا نقل‌قول
            ساختگی پرهیز کرده‌ایم.
          </p>
        </div>

        <div className="space-y-4">
          {superstitionCategories.map((cat) => (
            <section key={cat.slug} className="card p-5">
              <h2 className="text-base font-extrabold text-navy">{cat.title}</h2>
              <ul className="mt-2 list-disc pr-5 space-y-1.5 text-sm leading-8 text-ink/80">
                {cat.sources.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <section className="card p-6 md:p-8">
          <h2 className="text-xl font-extrabold text-navy">درباره‌ی متون ادبی و دینی</h2>
          <p className="mt-2 text-sm leading-8 text-ink/75 max-w-3xl">
            غزل‌های بخش فال حافظ از دیوان حافظ شاعر سده‌ی هشتم هجری نقل شده که در مالکیت عمومی است. داستان‌ها و
            افسانه‌ها بازنویسی روایت‌های اسطوره‌ای و فولکلور است. این صفحه هیچ متن دینی یا ترجمه‌ی قرآن را به‌عنوان
            ابزار فال ارائه نمی‌کند؛ بخش مذهبی و استخاره به‌صورت جداگانه و با بررسی متخصصان دینی در مراحل بعدی توسعه
            خواهد آمد.
          </p>
        </section>

        <section className="card p-6 md:p-8">
          <h2 className="text-xl font-extrabold text-navy">مراجع عمومی</h2>
          <ul className="mt-2 list-disc pr-5 space-y-1.5 text-sm leading-8 text-ink/80">
            {packageInfo.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </section>

        <Disclaimer />
      </div>
    </>
  );
}
