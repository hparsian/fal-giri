import { PageHero, Disclaimer } from "@/components/ui";
import { AbjadTool } from "@/components/tools/numerology-tool";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "حساب ابجد آنلاین",
  description:
    "حساب ابجد آنلاین: ارزش عددی حروف نام یا عبارت فارسی را بر پایه‌ی ابجد کبیر و صغیر محاسبه کن. ابزار فرهنگی و سرگرم‌کننده‌ی فالگیر.",
  path: "/tools/abjad",
});

export default function AbjadPage() {
  return (
    <>
      <PageHero
        eyebrow="ابزار تعاملی • حساب ابجد"
        title="حساب ابجد"
        description="نام یا عبارت فارسی‌ات را بنویس تا ارزش عددی حروف آن بر پایه‌ی ابجد کبیر و ابجد صغیر محاسبه شود. در سنت ادبی، ابجد برای تاریخ‌نگاری در شعر هم به کار می‌رفته است."
        crumbs={[{ label: "ابزارها", href: "/tools" }, { label: "حساب ابجد" }]}
      />
      <div className="container-x py-8 md:py-12">
        <AbjadTool />
      </div>
      <section className="container-x pb-16">
        <div className="card p-6 md:p-8">
          <h2 className="text-xl font-extrabold text-navy">ابجد چگونه محاسبه می‌شود؟</h2>
          <p className="mt-2 max-w-3xl text-sm leading-8 text-ink/75">
            در ابجد کبیر، هر حرف عربی ارزشی دارد: الف=۱، ب=۲، ج=۳ … و حروف انتهایی مثل غ=۱۰۰۰. حروف ویژه‌ی فارسی
            (پ، چ، ژ، گ) با حروف هم‌خانواده‌ی خود (ب، ج، ز، ک) برابر گرفته می‌شوند. در ابجد صغیر، ارقام مجموع با هم
            جمع می‌شوند تا عدد کوچک‌تری به دست آید.
          </p>
          <div className="mt-6">
            <Disclaimer>
              <strong className="text-navy">کاربرد فرهنگی:</strong> ابجد یک نظام تاریخی ارزش‌گذاری حروف است و در
              تاریخ‌نگاری شعر، رمزنگاری و مطالعات فرهنگ عامه کاربرد دارد. از آن پیش‌بینی قطعی نتیجه نمی‌شود.
            </Disclaimer>
          </div>
        </div>
      </section>
    </>
  );
}
