import { PageHero, Disclaimer } from "@/components/ui";
import { PalmGuide } from "@/components/tools/palm-guide";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "کف‌بینی و نمادشناسی دست",
  description:
    "با خطوط اصلی کف دست آشنا شو: خط زندگی، خط قلب، خط سر و خط سرنوشت، به همراه فرم‌های چهارگانه‌ی دست. راهنمای نمادین و سرگرم‌کننده‌ی کف‌بینی در فالگیر.",
  path: "/tools/palmistry",
});

export default function PalmistryPage() {
  return (
    <>
      <PageHero
        eyebrow="ابزار تعاملی • کف‌بینی"
        title="کف‌بینی و نمادشناسی دست"
        description="کف‌بینی از کهن‌ترین سنت‌های نمادین جهان است. در این راهنما خطوط اصلی کف دست و فرم‌های چهارگانه‌ی دست را می‌شناسی و روایت‌های سنتی درباره‌ی آن‌ها را می‌خوانی. این نتایج جنبه‌ی سرگرمی و فرهنگی دارند."
        crumbs={[{ label: "ابزارها", href: "/tools" }, { label: "کف‌بینی" }]}
      />
      <div className="container-x py-8 md:py-12">
        <PalmGuide />
      </div>
      <section className="container-x pb-16">
        <div className="card p-6 md:p-8">
          <h2 className="text-xl font-extrabold text-navy">کف‌بینی از کجا آمده است؟</h2>
          <p className="mt-2 max-w-3xl text-sm leading-8 text-ink/75">
            کف‌بینی در تمدن‌های باستانی هند، چین، مصر و یونان نمونه‌هایی دارد. ارسطو و برخی فیلسوفان یونانی به
            خطوط دست اشاره کرده‌اند و در سده‌های میانه و دوران جدید، کتاب‌هایی درباره‌ی آن در اروپا نوشته شد. در
            ایران نیز کف‌بینی در کنار فال و رمّالی بخشی از فرهنگ عامه بوده است. امروزه این سنت بیشتر به‌عنوان
            سرگرمی و ابزار گفت‌وگو درباره‌ی شخصیت دیده می‌شود.
          </p>
          <div className="mt-6">
            <Disclaimer>
              <strong className="text-navy">سرگرمی:</strong> کف‌بینی پیش‌بینی واقعی یا تشخیص پزشکی نیست. تغییرات
              خطوط دست می‌تواند به دلایل طبیعی، سن، کار و سلامت پوست باشد؛ برای هر نگرانی سلامتی به پزشک مراجعه کن.
            </Disclaimer>
          </div>
        </div>
      </section>
    </>
  );
}
