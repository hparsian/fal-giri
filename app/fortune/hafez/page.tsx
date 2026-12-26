import { PageHero, Disclaimer } from "@/components/ui";
import { HafezTool } from "@/components/tools/hafez-tool";
import { pageMeta } from "@/lib/seo";
import { hafezGhazals } from "@/lib/data/hafez";
import { toFa } from "@/lib/utils";

export const metadata = pageMeta({
  title: "فال حافظ آنلاین — نیت کن و غزل بگیر",
  description:
    "فال حافظ آنلاین رایگان و بدون ثبت‌نام: نیت کن، غزل بگیر و متن کامل غزل را همراه با معنی ساده، شرح ادبی و تفسیر فال بخوان. غزل‌های حافظ در مالکیت عمومی‌اند.",
  path: "/fortune/hafez",
});

export default function HafezPage() {
  return (
    <>
      <PageHero
        eyebrow="ابزار تعاملی • فال حافظ"
        title="فال حافظ"
        description="دیوان حافظ از دیرباز در فرهنگ ایرانی پناهگاه دل‌های پرسشگر بوده است. نیتت را در دل بگیر، دکمه‌ی گرفتن فال را بزن و غزل را با معنی ساده، شرح ادبی و تفسیر فال بخوان."
        crumbs={[{ label: "فال حافظ" }]}
      />
      <div className="container-x py-8 md:py-12">
        <HafezTool />
      </div>
      <section className="container-x pb-16">
        <div className="card p-6 md:p-8">
          <h2 className="text-xl font-extrabold text-navy">درباره‌ی این نسخه از فال حافظ</h2>
          <p className="mt-2 max-w-3xl text-sm leading-8 text-ink/75">
            در این نسخه {toFa(hafezGhazals.length)} غزل مشهور حافظ آماده شده است. متن کامل هر غزل از دیوان حافظ
            (سده‌ی هشتم هجری) آورده شده که در مالکیت عمومی قرار دارد. معنی ساده، شرح ادبی و تفسیر فال کنار هر غزل
            نوشته‌ی تیم فالگیر است و برای کمک به درک و گفت‌وگو درباره‌ی شعر نوشته شده‌اند.
          </p>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-navy/8 bg-cream/60 p-4">
              <h3 className="text-sm font-extrabold text-navy">موضوع‌بندی</h3>
              <p className="mt-1 text-sm leading-7 text-ink/75">
                غزل‌ها در چهار موضوع عشق، امید، پند و معنوی دسته‌بندی شده‌اند تا بتوانی بسته به حال و نیتت فال بگیری.
              </p>
            </div>
            <div className="rounded-2xl border border-navy/8 bg-cream/60 p-4">
              <h3 className="text-sm font-extrabold text-navy">متن کامل و امانت‌دار</h3>
              <p className="mt-1 text-sm leading-7 text-ink/75">
                تلاش شده است متن غزل‌ها مطابق نسخه‌های مشهور دیوان حافظ باشد. اگر نسخه‌ی چاپی متفاوتی داری،
                اختلاف‌های جزئی در برخی ابیات طبیعی است.
              </p>
            </div>
            <div className="rounded-2xl border border-navy/8 bg-cream/60 p-4">
              <h3 className="text-sm font-extrabold text-navy">ذخیره و اشتراک‌گذاری</h3>
              <p className="mt-1 text-sm leading-7 text-ink/75">
                هر فال در تاریخچه‌ی مرورگر ذخیره می‌شود و با لینک قابل اشتراک‌گذاری است؛ لینک فقط شماره‌ی غزل را
                در خود دارد.
              </p>
            </div>
          </div>
          <div className="mt-6">
            <Disclaimer>
              <strong className="text-navy">سنت فرهنگی:</strong> فال حافظ در فالگیر خوانشی نمادین و ادبی از غزل است.
              این تفسیرها پیش‌بینی قطعی آینده نیستند و جای تصمیم‌گیری آگاهانه را نمی‌گیرند.
            </Disclaimer>
          </div>
        </div>
      </section>
    </>
  );
}
