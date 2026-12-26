import { PageHero, Disclaimer } from "@/components/ui";
import { NumerologyTool } from "@/components/tools/numerology-tool";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "عددشناسی نام و تاریخ تولد",
  description:
    "عددشناسی نام و عدد زندگی را با روش شفاف محاسبه کن. محاسبه‌گر رایگان عددشناسی فالگیر، عدد نام و عدد سرنوشت را با معنای نمادین نمایش می‌دهد.",
  path: "/tools/numerology",
});

export default function NumerologyPage() {
  return (
    <>
      <PageHero
        eyebrow="ابزار تعاملی • عددشناسی"
        title="عددشناسی نام و تاریخ تولد"
        description="نام یا تاریخ تولدت را وارد کن تا عدد نمادین آن را با روشی شفاف ببینی. همه‌ی مراحل محاسبه نمایش داده می‌شود تا بدانی عدد نهایی چگونه به دست آمده است."
        crumbs={[{ label: "ابزارها", href: "/tools" }, { label: "عددشناسی" }]}
      />
      <div className="container-x py-8 md:py-12">
        <NumerologyTool />
      </div>
      <section className="container-x pb-16">
        <div className="card p-6 md:p-8">
          <h2 className="text-xl font-extrabold text-navy">عددشناسی چیست؟</h2>
          <p className="mt-2 max-w-3xl text-sm leading-8 text-ink/75">
            عددشناسی سنتی است که در آن به اعداد معنایی نمادین نسبت داده می‌شود؛ از فیثاغورس در یونان باستان تا
            کابالا و هند باستان. در این ابزار از روش ترتیبی الفبای ۳۲ حرفی فارسی برای نام و از جمع ارقام تاریخ
            میلادی برای عدد زندگی استفاده می‌کنیم.
          </p>
          <div className="mt-6">
            <Disclaimer>
              <strong className="text-navy">سرگرمی و تأمل:</strong> عددشناسی یک سنت فرهنگی است و پایه‌ی علمی معتبری
              ندارد. معنای اعداد را به‌عنوان آینه‌ای نمادین برای فکر کردن ببین، نه سرنوشت قطعی.
            </Disclaimer>
          </div>
        </div>
      </section>
    </>
  );
}
