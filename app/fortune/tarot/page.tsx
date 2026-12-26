import { PageHero, Disclaimer } from "@/components/ui";
import { TarotTool } from "@/components/tools/tarot-tool";
import { pageMeta } from "@/lib/seo";
import { toFa } from "@/lib/utils";

export const metadata = pageMeta({
  title: "فال تاروت آنلاین — تک‌کارتی، سه‌کارتی، عشق و شغل",
  description:
    "فال تاروت آنلاین رایگان و بدون ثبت‌نام: کارت تصادفی بکش و پیام کارت‌ها را در چیدمان تک‌کارتی، سه‌کارتی، گذشته و حال و آینده، عشق، شغل و مال بخوان.",
  path: "/fortune/tarot",
});

const STEPS = [
  { n: 1, title: "چیدمان را انتخاب کن", text: "تک‌کارتی برای پیام امروز، یا سه‌کارتی برای نگاه دقیق‌تر به یک موقعیت." },
  { n: 2, title: "نیتت را در دل بگیر", text: "اگر دوست داشتی نیتت را بنویس؛ این متن فقط روی دستگاه خودت می‌ماند." },
  { n: 3, title: "کارت‌ها را بکش و بخوان", text: "کارت‌ها تصادفی از میان ۲۲ کارت بزرگ انتخاب می‌شوند و هر کدام معنا، عشق، شغل و مال خود را دارند." },
];

export default function TarotPage() {
  return (
    <>
      <PageHero
        eyebrow="ابزار تعاملی • فال تاروت"
        title="فال تاروت آنلاین"
        description="یک چیدمان انتخاب کن، نیتت را در دل بگیر و کارت‌ها را بکش. هر کارت با تصویر نمادین، معنای روبه‌رو و معکوس و تفسیر برای عشق، شغل و مال نمایش داده می‌شود. فال تاروت در فالگیر رایگان است و بدون ثبت‌نام کار می‌کند."
        crumbs={[{ label: "فال تاروت" }]}
      />
      <div className="container-x py-8 md:py-12">
        <TarotTool />
      </div>
      <section className="container-x pb-16">
        <div className="card p-6 md:p-8">
          <h2 className="text-xl font-extrabold text-navy">فال تاروت در فالگیر چگونه کار می‌کند؟</h2>
          <p className="mt-2 max-w-3xl text-sm leading-8 text-ink/75">
            این نسخه از {toFa(22)} کارت بزرگ تاروت (Major Arcana) استفاده می‌کند؛ کارت‌هایی مانند احمق، عاشقان،
            ارابه، چرخ بخت، برج، ستاره، ماه و خورشید. هر کارت یک معنای کلی برای حالت روبه‌رو و یک معنای مکمل برای
            حالت معکوس دارد. کارت‌ها با تصادف‌ساز امن مرورگر (Web Crypto) بُر زده و انتخاب می‌شوند.
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {STEPS.map((s) => (
              <div key={s.n} className="rounded-2xl border border-navy/8 bg-cream/60 p-4">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-navy text-sm font-extrabold text-gold-light">
                  {toFa(s.n)}
                </span>
                <h3 className="mt-3 text-sm font-extrabold text-navy">{s.title}</h3>
                <p className="mt-1 text-sm leading-7 text-ink/75">{s.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-6">
            <Disclaimer>
              <strong className="text-navy">سرگرمی و تأمل:</strong> فال تاروت یک سنت نمادین برای خودشناسی و گفت‌وگو
              درباره‌ی زندگی است. نتایج این ابزار پیش‌بینی قطعی آینده، تشخیص روان‌شناختی یا توصیه‌ی تخصصی نیست.
              کارت‌ها به‌صورت محلی در تاریخچه‌ی مرورگر ذخیره می‌شوند و لینک اشتراک‌گذاری فقط شامل چیدمان و کارت‌هاست.
            </Disclaimer>
          </div>
        </div>
      </section>
    </>
  );
}
