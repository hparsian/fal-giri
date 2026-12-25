import { PageHero, Disclaimer } from "@/components/ui";
import { ChoiceTool } from "@/components/tools/choice-tool";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "انتخاب بین دو گزینه — تصمیم نمادین و تصادفی",
  description:
    "بین دو گزینه مردد هستی؟ گزینه‌ها را بنویس و یک انتخاب تصادفی و نمادین همراه با نکته‌های فکرکردن ببین. ابزار سرگرم‌کننده و رایگان فالگیر.",
  path: "/fortune/choice",
});

export default function ChoicePage() {
  return (
    <>
      <PageHero
        eyebrow="ابزار تعاملی • انتخاب نمادین"
        title="انتخاب بین دو گزینه"
        description="وقتی بین دو تصمیم مردد هستی، گزینه‌هایت را بنویس تا یک انتخاب تصادفی و نمادین با چند نکته برای فکر کردن ببینی. این ابزار تو را از حالت تردید بیرون می‌آورد؛ تصمیم نهایی همیشه از آن خودت است."
        crumbs={[{ label: "انتخاب بین دو گزینه" }]}
      />
      <div className="container-x py-8 md:py-12">
        <ChoiceTool />
      </div>
      <section className="container-x pb-16">
        <div className="card p-6 md:p-8">
          <h2 className="text-xl font-extrabold text-navy">چرا انتخاب تصادفی می‌تواند کمک کند؟</h2>
          <p className="mt-2 max-w-3xl text-sm leading-8 text-ink/75">
            گاهی وقتی بین دو گزینه گیر کرده‌ایم، از خودِ انتخاب می‌ترسیم. یک انتخاب تصادفی و نمادین می‌تواند واکنش
            واقعی ما را آشکار کند: وقتی می‌بینیم تاس نمادین کدام گزینه را انتخاب کرد، ممکن است ناگهان بفهمیم از آن
            خوشحال شدیم یا ناراحت. همین احساس، سرنخ خوبی برای تصمیم واقعی است.
          </p>
          <div className="mt-6">
            <Disclaimer>
              <strong className="text-navy">تصمیم نهایی با توست:</strong> انتخاب این ابزار کاملاً تصادفی است و
              نباید مبنای تصمیم‌های مهم زندگی، شغلی، مالی یا عاطفی شود. برای تصمیم‌های بزرگ، معیارها و پیامدها را
              با دقت بررسی کن و با افراد آگاه مشورت کن.
            </Disclaimer>
          </div>
        </div>
      </section>
    </>
  );
}
