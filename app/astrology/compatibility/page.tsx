import { PageHero, Disclaimer, FaqList } from "@/components/ui";
import { CompatibilityTool } from "@/components/tools/astrology-widgets";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "سازگاری برج‌ها — هماهنگی نمادین دو ماه تولد",
  description:
    "سازگاری برج‌ها را رایگان ببین: دو برج از دوازده برج زودیاک را انتخاب کن و امتیاز هماهنگی نمادین آن‌ها را بر پایه‌ی عناصر آتش، خاک، باد و آب ببین.",
  path: "/astrology/compatibility",
});

const faq = [
  {
    q: "سازگاری برج‌ها چگونه محاسبه می‌شود؟",
    a: "این ابزار بر پایه‌ی عنصر هر برج (آتش، خاک، باد، آب) و یک الگوی ثابت نمادین، امتیازی از ۱۰۰ نمایش می‌دهد. هم‌عنصرها و عناصر مکمل امتیاز بالاتری می‌گیرند.",
  },
  {
    q: "آیا سازگاری برج‌ها درستی رابطه را تعیین می‌کند؟",
    a: "خیر. کیفیت یک رابطه به رفتار، گفت‌وگو، احترام و تجربه‌های مشترک افراد بستگی دارد، نه به ماه تولد. این ابزار فقط برای سرگرمی است.",
  },
];

export default function CompatibilityPage() {
  return (
    <>
      <PageHero
        eyebrow="ابزار تعاملی • سازگاری برج‌ها"
        title="سازگاری برج‌ها"
        description="دو برج را انتخاب کن تا امتیاز هماهنگی نمادین آن‌ها را بر پایه‌ی عناصر چهارگانه ببینی. این ابزار برای گفت‌وگو، خنده و آشنایی با طالع‌بینی است؛ نه داوری درباره‌ی رابطه‌ی واقعی."
        crumbs={[{ label: "طالع‌بینی", href: "/astrology" }, { label: "سازگاری برج‌ها" }]}
      />
      <div className="container-x py-8 md:py-12">
        <CompatibilityTool />
      </div>
      <div className="container-x pb-16 space-y-8">
        <section>
          <h2 className="mb-4 text-xl font-extrabold text-navy">پرسش‌های متداول</h2>
          <FaqList items={faq} />
        </section>
        <Disclaimer />
      </div>
    </>
  );
}
