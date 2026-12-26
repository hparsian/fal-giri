import { PageHero, Disclaimer } from "@/components/ui";
import { pageMeta } from "@/lib/seo";
import { totalSuperstitionCount, superstitionCategories } from "@/lib/data/superstitions";
import { dreamSymbols } from "@/lib/data/dreams";
import { symbols } from "@/lib/data/symbols";
import { countries } from "@/lib/data/countries";
import { stories } from "@/lib/data/stories";
import { quizzes } from "@/lib/data/quizzes";
import { zodiacSigns } from "@/lib/data/astrology";
import { tools } from "@/lib/data/tools";
import { toFa } from "@/lib/utils";

export const metadata = pageMeta({
  title: "درباره فالگیر",
  description:
    "فالگیر (FALGIR) پلتفرمی فارسی برای فال، تعبیر خواب، طالع‌بینی و دانشنامه‌ی خرافات، نمادها و باورهای عامیانه‌ی ایران و جهان است. با شعار «دنیای رازها، نمادها و سرنوشت».",
  path: "/about",
});

export default function AboutPage() {
  const stats = [
    { label: "ابزار تعاملی", value: tools.length },
    { label: "مقاله‌ی خرافات و باورها", value: totalSuperstitionCount },
    { label: "دسته‌بندی دانشنامه", value: superstitionCategories.length },
    { label: "نماد خواب", value: dreamSymbols.length },
    { label: "نماد فرهنگی", value: symbols.length },
    { label: "کشور و فرهنگ", value: countries.length },
    { label: "داستان و افسانه", value: stories.length },
    { label: "آزمون سرگرمی", value: quizzes.length },
    { label: "برج زودیاک", value: zodiacSigns.length },
  ];

  return (
    <>
      <PageHero
        eyebrow="درباره فالگیر FALGIR"
        title="دنیای رازها، نمادها و سرنوشت"
        description="فالگیر یک پلتفرم فارسی برای آشنایی با فال‌های سنتی، تعبیر خواب، طالع‌بینی، نمادها و دانشنامه‌ی خرافات و باورهای عامیانه‌ی ایران و جهان است. هدف ما تجربه‌ای سریع، زیبا، صادقانه و بدون ثبت‌نام اجباری است."
        crumbs={[{ label: "درباره ما" }]}
      />
      <div className="container-x py-10 md:py-14 space-y-10">
        <div className="grid gap-3 grid-cols-2 md:grid-cols-3">
          {stats.map((s) => (
            <div key={s.label} className="card p-4 text-center">
              <p className="text-2xl font-extrabold text-navy">{toFa(s.value)}</p>
              <p className="mt-1 text-xs text-muted">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <section className="card p-6">
            <h2 className="text-xl font-extrabold text-navy">فالگیر چه چیزی ارائه می‌دهد؟</h2>
            <ul className="mt-3 list-disc pr-5 space-y-2 text-sm leading-8 text-ink/80">
              <li>ابزارهای تعاملی فال تاروت، فال قهوه، فال حافظ، فال روزانه، فال عشق و انتخاب بین دو گزینه</li>
              <li>تعبیر خواب با جست‌وجوی متنی، دسته‌بندی نمادها و مقایسه‌ی روایت‌های فرهنگی</li>
              <li>طالع‌بینی روزانه، هفتگی و ماهانه‌ی دوازده برج، طالع چینی و سازگاری نمادین برج‌ها</li>
              <li>عددشناسی نام و تاریخ تولد، حساب ابجد، رنگ‌ها، سنگ ماه تولد و کف‌بینی</li>
              <li>دانشنامه‌ی خرافات و باورهای عامیانه، نمادها، باورهای کشورها، افسانه‌ها و آزمون‌های سرگرمی</li>
              <li>تاریخچه‌ی محلی فال‌ها با ذخیره‌سازی در مرورگر و لینک‌های اشتراک‌گذاری</li>
            </ul>
          </section>
          <section className="card p-6">
            <h2 className="text-xl font-extrabold text-navy">اصول ما</h2>
            <ul className="mt-3 list-disc pr-5 space-y-2 text-sm leading-8 text-ink/80">
              <li><strong className="text-navy">سرعت:</strong> ابزارها بدون ثبت‌نام و در دو یا سه گام به نتیجه می‌رسند.</li>
              <li><strong className="text-navy">صداقت:</strong> هیچ پیش‌بینی قطعی، آمار ساختگی، نظر جعلی یا وعده‌ی غیرواقعی ارائه نمی‌کنیم.</li>
              <li><strong className="text-navy">احترام فرهنگی:</strong> باورها را به‌عنوان بخشی از فرهنگ انسانی روایت می‌کنیم و از تعمیم و تمسخر پرهیز می‌کنیم.</li>
              <li><strong className="text-navy">حریم خصوصی:</strong> نیت‌ها، نام‌ها و تاریخچه‌ی فال‌ها در این نسخه فقط در مرورگر خودت ذخیره می‌شوند.</li>
              <li><strong className="text-navy">ایمنی روانی:</strong> از ترساندن کاربران، وعده‌ی رفع قطعی طلسم یا هدایت به خرید خدمات غیرواقعی پرهیز می‌کنیم.</li>
            </ul>
          </section>
        </div>

        <section className="card p-6 md:p-8">
          <h2 className="text-xl font-extrabold text-navy">وضعیت این نسخه</h2>
          <p className="mt-2 max-w-3xl text-sm leading-8 text-ink/75">
            این نسخه، نسخه‌ی اولیه‌ی محصول فالگیر است. بخش‌های اصلی تجربه‌ی کاربری، ابزارهای تعاملی و دانشنامه کامل
            آماده‌اند. بخش‌هایی مانند حساب کاربری، پنل مدیریت، پرداخت آنلاین، دستیار هوشمند و تحلیل تصویری هنوز پیاده
            نشده‌اند و به‌عنوان مراحل بعدی توسعه در نقشه‌ی راه قرار دارند. تا آن زمان، محتوای این سایت باید سرگرمی و
            فرهنگی در نظر گرفته شود.
          </p>
          <div className="mt-5">
            <Disclaimer />
          </div>
        </section>
      </div>
    </>
  );
}
