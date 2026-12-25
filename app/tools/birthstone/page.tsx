import { PageHero, Disclaimer } from "@/components/ui";
import { BirthstoneTool } from "@/components/tools/simple-widgets";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "سنگ ماه تولد — فیروزه، یاقوت، زمرد و…",
  description:
    "سنگ ماه تولدت را بر اساس تقویم شمسی پیدا کن: از آکوامارین فروردین تا آمیتیست اسفند. معنا و رنگ نمادین هر سنگ را در فالگیر ببین.",
  path: "/tools/birthstone",
});

export default function BirthstonePage() {
  return (
    <>
      <PageHero
        eyebrow="ابزار تعاملی • سنگ ماه تولد"
        title="سنگ ماه تولد"
        description="ماه تولدت را انتخاب کن تا سنگ منسوب به آن، رنگ و معنای نمادینش را ببینی. سنگ‌های ماه تولد امروز در جواهرات، هدیه‌ها و آیین‌های فرهنگی جایگاه محبوبی دارند."
        crumbs={[{ label: "ابزارها", href: "/tools" }, { label: "سنگ ماه تولد" }]}
      />
      <div className="container-x py-8 md:py-12">
        <BirthstoneTool />
      </div>
      <section className="container-x pb-16">
        <div className="card p-6 md:p-8">
          <h2 className="text-xl font-extrabold text-navy">فیروزه و سنگ‌های ماه تولد</h2>
          <p className="mt-2 max-w-3xl text-sm leading-8 text-ink/75">
            فیروزه در فرهنگ ایرانی جایگاه ویژه‌ای دارد؛ معادن نیشابور قرن‌ها منبع فیروزه‌ی باکیفیت بوده‌اند و این
            سنگ نماد خوش‌شانسی، آرامش و دفع چشم‌زخم دانسته می‌شود. فهرست امروزی سنگ‌های ماه تولد در اوایل قرن
            بیستم در آمریکا رایج شد و امروز در سراسر جهان به کار می‌رود.
          </p>
          <div className="mt-6">
            <Disclaimer>
              <strong className="text-navy">زیبایی و نماد:</strong> خواص درمانی یا جادویی سنگ‌ها از نظر علمی تأیید
              نشده است. سنگ‌ها را به‌عنوان نماد، یادگار یا زیور دوست داشته باش و برای مشکلات سلامت به پزشک مراجعه کن.
            </Disclaimer>
          </div>
        </div>
      </section>
    </>
  );
}
