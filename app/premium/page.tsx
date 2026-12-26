import Link from "next/link";
import { Check, Sparkles, Info } from "lucide-react";
import { PageHero } from "@/components/ui";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "اشتراک پریمیوم فالگیر",
  description:
    "پلن‌های رایگان، پریمیوم و حرفه‌ای فالگیر. در این نسخه تمام ابزارها رایگان‌اند و پرداخت آنلاین هنوز فعال نشده است؛ جزئیات پلن‌های آینده را ببینید.",
  path: "/premium",
});

const PLANS = [
  {
    name: "رایگان",
    price: "۰ تومان",
    note: "همین حالا فعال است",
    highlight: false,
    features: [
      "تمام ابزارهای فال: تاروت، قهوه، حافظ، روزانه، عشق و انتخاب",
      "تعبیر خواب و جست‌وجوی نمادها",
      "طالع‌بینی روزانه، هفتگی و ماهانه دوازده برج",
      "دانشنامه‌ی خرافات، نمادها، کشورها، داستان‌ها و آزمون‌ها",
      "تاریخچه‌ی محلی ۱۰۰ فال در مرورگر خودت",
      "بدون ثبت‌نام اجباری",
    ],
  },
  {
    name: "پریمیوم",
    price: "به‌زودی",
    note: "پرداخت آنلاین هنوز فعال نیست",
    highlight: true,
    features: [
      "تاریخچه‌ی نامحدود و همگام‌سازی میان دستگاه‌ها با حساب کاربری",
      "تحلیل‌های گسترده‌تر و چیدمان‌های بیشتر تاروت",
      "دسترسی بیشتر به دستیار هوشمند فالگیر (در مرحله‌ی توسعه)",
      "تجربه‌ی بدون تبلیغات و بدون محدودیت‌های نسخه‌ی رایگان",
      "محتوای ویژه و گزارش‌های ماهانه",
    ],
  },
  {
    name: "حرفه‌ای",
    price: "به‌زودی",
    note: "ویژه‌ی علاقه‌مندان حرفه‌ای",
    highlight: false,
    features: [
      "همه‌ی امکانات پریمیوم",
      "سقف استفاده‌ی بالاتر از دستیار هوشمند",
      "تاریخچه‌ی کامل با جست‌وجو و برچسب‌گذاری",
      "گزارش‌های اختصاصی محتوا و مطالعه",
      "دسترسی زودهنگام به ابزارهای تازه",
    ],
  },
];

export default function PremiumPage() {
  return (
    <>
      <PageHero
        eyebrow="فالگیر پریمیوم"
        title="اشتراک پریمیوم فالگیر"
        description="فالگیر در این نسخه تمام ابزارهای اصلی خود را رایگان و بدون ثبت‌نام در اختیار تو می‌گذارد. پلن‌های پریمیوم و حرفه‌ای برای امکانات آینده طراحی شده‌اند و پرداخت آنلاین آن‌ها هنوز فعال نیست."
        crumbs={[{ label: "اشتراک پریمیوم" }]}
      />
      <div className="container-x py-10 md:py-14 space-y-10">
        <div className="flex gap-3 rounded-2xl border border-gold/40 bg-gold/10 p-4 text-sm leading-7 text-ink/80">
          <Info size={20} className="shrink-0 text-gold mt-1" aria-hidden="true" />
          <p>
            <strong className="text-navy">شفافیت درباره‌ی پرداخت:</strong> در این نسخه هیچ درگاه پرداختی متصل نیست و
            هیچ اشتراک پولی قابل خریداری یا فعال‌سازی نیست. نام پلن‌های زیر و امکاناتشان تنها نقشه‌ی راه توسعه‌ی
            آینده است. تا آن زمان، همه‌ی ابزارهای فعلی رایگان‌اند.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-3xl p-6 flex flex-col ${
                plan.highlight ? "card-dark border-gold/50" : "card"
              }`}
            >
              {plan.highlight && (
                <span className="absolute -top-3 right-6 rounded-full bg-gradient-to-l from-gold-light to-gold px-3 py-1 text-[11px] font-extrabold text-navy">
                  پیشنهاد آینده
                </span>
              )}
              <h2 className={`text-xl font-extrabold ${plan.highlight ? "text-gold-light" : "text-navy"}`}>
                {plan.name}
              </h2>
              <p className={`mt-2 text-2xl font-extrabold ${plan.highlight ? "text-cream" : "text-navy"}`}>{plan.price}</p>
              <p className={`mt-1 text-xs ${plan.highlight ? "text-cream/55" : "text-muted"}`}>{plan.note}</p>
              <ul className="mt-5 space-y-3 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className={`flex gap-2.5 text-sm leading-7 ${plan.highlight ? "text-cream/80" : "text-ink/80"}`}>
                    <Check size={16} className="mt-1.5 shrink-0 text-gold" aria-hidden="true" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                {plan.highlight ? (
                  <span className="btn-outline w-full opacity-60 cursor-default select-none">به‌زودی</span>
                ) : (
                  <Link href="/tools" className="btn-dark w-full">
                    استفاده از ابزارهای رایگان
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="card p-6 md:p-8">
          <h2 className="text-xl font-extrabold text-navy flex items-center gap-2">
            <Sparkles size={20} className="text-gold" />
            پرسش‌های متداول درباره‌ی اشتراک
          </h2>
          <dl className="mt-4 space-y-4 text-sm leading-8">
            <div>
              <dt className="font-extrabold text-navy">آیا برای استفاده از فال‌ها باید پول بدهم؟</dt>
              <dd className="mt-1 text-ink/75">خیر. در این نسخه تمام ابزارهای فال، تعبیر خواب، طالع‌بینی و دانشنامه رایگان‌اند.</dd>
            </div>
            <div>
              <dt className="font-extrabold text-navy">چطور می‌توانم پریمیوم بخرم؟</dt>
              <dd className="mt-1 text-ink/75">
                فعلاً امکان خرید وجود ندارد. وقتی درگاه پرداخت قانونی و پلن‌ها نهایی شوند، از همین صفحه اطلاع‌رسانی
                می‌شود.
              </dd>
            </div>
            <div>
              <dt className="font-extrabold text-navy">تبلیغات در فالگیر چگونه خواهد بود؟</dt>
              <dd className="mt-1 text-ink/75">
                در این نسخه هیچ تبلیغی نمایش داده نمی‌شود. در صورت افزوده شدن تبلیغات در آینده، هرگز مانع استفاده از
                ابزارها یا خواندن نتیجه نخواهد شد.
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </>
  );
}
