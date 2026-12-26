import { PageHero, Disclaimer } from "@/components/ui";
import { DailyTool } from "@/components/tools/daily-tool";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "فال روزانه — پیام امروز تو",
  description:
    "فال روزانه رایگان فالگیر: پیام امروز، اقدام کوچک، نکته‌ی مراقبت، عدد و رنگ نمادین روز را ببین. بدون ثبت‌نام و در یک کلیک.",
  path: "/fortune/daily",
});

export default function DailyPage() {
  return (
    <>
      <PageHero
        eyebrow="ابزار تعاملی • فال روزانه"
        title="فال روزانه"
        description="هر روز یک پیام تازه، یک اقدام کوچک و یک نکته‌ی مراقبت برایت آماده می‌شود. فال روزانه‌ی فالگیر بر پایه‌ی تاریخ تهران و نام تو ساخته می‌شود و تا پایان روز ثابت می‌ماند."
        crumbs={[{ label: "فال روزانه" }]}
      />
      <div className="container-x py-8 md:py-12">
        <DailyTool />
      </div>
      <section className="container-x pb-16">
        <div className="card p-6 md:p-8">
          <h2 className="text-xl font-extrabold text-navy">فال روزانه چگونه ساخته می‌شود؟</h2>
          <p className="mt-2 max-w-3xl text-sm leading-8 text-ink/75">
            این ابزار از تاریخ امروز به وقت تهران و نام اختیاری تو یک کد یکتا می‌سازد و با آن، پیام، اقدام، نکته‌ی
            مراقبت، عدد و رنگ نمادین روز را از میان مجموعه‌ای از جمله‌های نوشته‌شده انتخاب می‌کند. به همین دلیل پیام
            تو در طول روز ثابت است و فردا عوض می‌شود. این پیام‌ها برای شروع آگاهانه‌ی روز نوشته شده‌اند و پیش‌بینی
            رویدادهای واقعی نیستند.
          </p>
          <div className="mt-6">
            <Disclaimer>
              <strong className="text-navy">شروع آگاهانه‌ی روز:</strong> فال روزانه برای سرگرمی و ایجاد لحظه‌ای
              تأمل است. تصمیم‌های مهم زندگی را با فکر، اطلاعات واقعی و مشورت با افراد آگاه بگیر.
            </Disclaimer>
          </div>
        </div>
      </section>
    </>
  );
}
