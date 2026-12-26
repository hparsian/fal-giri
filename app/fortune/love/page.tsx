import { PageHero, Disclaimer } from "@/components/ui";
import { LoveTool } from "@/components/tools/love-tool";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "فال عشق و سازگاری دو نام",
  description:
    "فال عشق فالگیر: سازگاری نمادین دو نام را بر پایه‌ی عددشناسی حروف ببین. یک بازی سرگرم‌کننده و رایگان برای گفت‌وگو درباره‌ی رابطه، بدون ثبت‌نام.",
  path: "/fortune/love",
});

export default function LovePage() {
  return (
    <>
      <PageHero
        eyebrow="ابزار تعاملی • فال عشق"
        title="فال عشق"
        description="دو نام را وارد کن و سازگاری نمادین آن‌ها را ببین. این ابزار بر پایه‌ی عددشناسی حروف و یک الگوی ثابت کار می‌کند و برای سرگرمی، خنده و لحظه‌ای تأمل درباره‌ی رابطه است."
        crumbs={[{ label: "فال عشق" }]}
      />
      <div className="container-x py-8 md:py-12">
        <LoveTool />
      </div>
      <section className="container-x pb-16">
        <div className="card p-6 md:p-8">
          <h2 className="text-xl font-extrabold text-navy">فال عشق چه می‌گوید و چه نمی‌گوید؟</h2>
          <p className="mt-2 max-w-3xl text-sm leading-8 text-ink/75">
            فال عشق در فرهنگ عامه صورت‌های گوناگونی دارد: از فال حافظ و تاروت تا سازگاری نام‌ها و برج‌ها. کارکرد
            اصلی آن ایجاد لحظه‌ای برای فکر کردن به نیازها، امیدها و دغدغه‌های عاطفی است. ابزار فال عشق فالگیر فقط
            از حروف نام‌ها استفاده می‌کند و هیچ اطلاعاتی درباره‌ی احساسات واقعی افراد ندارد.
          </p>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-navy/8 bg-cream/60 p-4">
              <h3 className="text-sm font-extrabold text-navy">این ابزار چه می‌کند؟</h3>
              <p className="mt-1 text-sm leading-7 text-ink/75">
                عدد نام هر دو نفر را محاسبه می‌کند و با یک الگوی ثابت، امتیازی نمادین از ۱۰۰، یک نقطه‌ی قوت، یک
                نکته‌ی توجه و یک پیشنهاد نمایش می‌دهد.
              </p>
            </div>
            <div className="rounded-2xl border border-navy/8 bg-cream/60 p-4">
              <h3 className="text-sm font-extrabold text-navy">این ابزار چه نمی‌تواند بکند؟</h3>
              <p className="mt-1 text-sm leading-7 text-ink/75">
                نمی‌تواند احساسات طرف مقابل را بخواند، آینده‌ی رابطه را پیش‌بینی کند یا جای گفت‌وگوی صادقانه را بگیرد.
              </p>
            </div>
            <div className="rounded-2xl border border-navy/8 bg-cream/60 p-4">
              <h3 className="text-sm font-extrabold text-navy">چه چیزی واقعاً کمک می‌کند؟</h3>
              <p className="mt-1 text-sm leading-7 text-ink/75">
                گفت‌وگوی مستقیم و محترمانه، شناخت متقابل، احترام به مرزها و در صورت نیاز مشورت با مشاور رابطه.
              </p>
            </div>
          </div>
          <div className="mt-6">
            <Disclaimer>
              <strong className="text-navy">یادآوری مهم:</strong> فال عشق برای سرگرمی است و هیچ فالی نمی‌تواند
              آینده‌ی رابطه یا احساسات واقعی افراد را به‌طور قطعی تعیین کند. از وعده‌های «بازگرداندن قطعی معشوق»
              یا «گشایش فوری بخت» به هیچ عنوان استقبال نکنید.
            </Disclaimer>
          </div>
        </div>
      </section>
    </>
  );
}
