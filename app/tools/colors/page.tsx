import { PageHero, Disclaimer } from "@/components/ui";
import { ColorTool } from "@/components/tools/simple-widgets";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "نمادشناسی رنگ‌ها در فرهنگ‌ها",
  description:
    "معنی رنگ‌ها در فرهنگ‌های مختلف: آبی، قرمز، زرد، سبز، سفید، سیاه، بنفش و نارنجی. رنگ مورد علاقه‌ات را انتخاب کن و معنای نمادین آن را ببین.",
  path: "/tools/colors",
});

export default function ColorsPage() {
  return (
    <>
      <PageHero
        eyebrow="ابزار تعاملی • نمادشناسی رنگ‌ها"
        title="نمادشناسی رنگ‌ها"
        description="رنگ‌ها در هر فرهنگ معنایی متفاوت دارند: سفید در ایران نماد پاکی و در بخش‌هایی از شرق آسیا نماد سوگواری است. رنگ مورد علاقه‌ات را انتخاب کن تا معنای نمادین و نکته‌های فرهنگی آن را ببینی."
        crumbs={[{ label: "ابزارها", href: "/tools" }, { label: "رنگ‌ها" }]}
      />
      <div className="container-x py-8 md:py-12">
        <ColorTool />
      </div>
      <section className="container-x pb-16">
        <div className="card p-6 md:p-8">
          <h2 className="text-xl font-extrabold text-navy">رنگ، زبان فرهنگ است</h2>
          <p className="mt-2 max-w-3xl text-sm leading-8 text-ink/75">
            معنای رنگ‌ها ثابت نیست و در طول تاریخ تغییر می‌کند. برای نمونه، سیاه در ایران و بسیاری فرهنگ‌ها نماد
            وقار و سوگ است، اما در برخی آیین‌های باستانی با خاک و باروری پیوند داشته است. روان‌شناسی رنگ‌ها هم
            اثر رنگ‌ها بر خلق‌وخو را بررسی می‌کند، اما این پژوهش‌ها وابسته به فرهنگ، فرد و موقعیت‌اند.
          </p>
          <div className="mt-6">
            <Disclaimer>
              <strong className="text-navy">راهنمای فرهنگی:</strong> معنای رنگ‌ها در فرهنگ‌ها و باورهای شخصی متفاوت
              است؛ این بخش یک راهنمای نمادین و سرگرم‌کننده است، نه توصیه‌ی درمانی یا روان‌شناختی.
            </Disclaimer>
          </div>
        </div>
      </section>
    </>
  );
}
