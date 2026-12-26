import { PageHero, Disclaimer, FaqList } from "@/components/ui";
import { ChineseTool } from "@/components/tools/astrology-widgets";
import { chineseZodiac } from "@/lib/data/astrology";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "طالع‌بینی چینی — حیوان سال تولد",
  description:
    "طالع‌بینی چینی: سال تولد میلادی‌ات را وارد کن و حیوان سالت را در چرخه‌ی دوازده‌ساله (موش، گاو، ببر، اژدها و…) با ویژگی‌های نمادین آن ببین.",
  path: "/astrology/chinese",
});

const faq = [
  {
    q: "طالع‌بینی چینی چگونه کار می‌کند؟",
    a: "در تقویم چینی، هر سال با یکی از دوازده حیوان شناخته می‌شود و چرخه هر دوازده سال تکرار می‌شود. ابزار فالگیر سال تولد میلادی را به حیوان همان سال تبدیل می‌کند.",
  },
  {
    q: "اگر در ژانویه یا فوریه به دنیا آمده باشم چه؟",
    a: "سال نو چینی معمولاً در بهمن یا اسفند آغاز می‌شود. اگر تولد تو در ژانویه یا اوایل فوریه است، ممکن است حیوان سال قبل به تو تعلق داشته باشد؛ این ابزار تقریبی است.",
  },
  {
    q: "آیا طالع‌بینی چینی علمی است؟",
    a: "طالع‌بینی چینی یک سنت فرهنگی و کهن است و برای سرگرمی و آشنایی با فرهنگ ارائه می‌شود؛ پایه‌ی علمی برای پیش‌بینی آینده ندارد.",
  },
];

export default function ChinesePage() {
  return (
    <>
      <PageHero
        eyebrow="ابزار تعاملی • طالع‌بینی چینی"
        title="طالع‌بینی چینی"
        description="در تقویم سنتی چین، هر سال با یکی از دوازده حیوان شناخته می‌شود: موش، گاو، ببر، خرگوش، اژدها، مار، اسب، بز، میمون، خروس، سگ و خوک. سال تولدت را وارد کن تا حیوان سالت و ویژگی‌های نمادین آن را ببینی."
        crumbs={[{ label: "طالع‌بینی", href: "/astrology" }, { label: "طالع چینی" }]}
      />
      <div className="container-x py-8 md:py-12">
        <ChineseTool />
      </div>
      <div className="container-x pb-16 space-y-8">
        <section className="card p-6 md:p-8">
          <h2 className="text-xl font-extrabold text-navy">دوازده حیوان تقویم چینی</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {chineseZodiac.map((z) => (
              <div key={z.name} className="rounded-2xl border border-navy/8 bg-cream/60 p-4">
                <h3 className="text-sm font-extrabold text-navy">
                  {z.name} <span className="text-[11px] font-normal text-muted">({z.nameEn})</span>
                </h3>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {z.traits.map((t) => (
                    <span key={t} className="chip !text-[10px] !px-2 !py-0.5">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
        <section>
          <h2 className="mb-4 text-xl font-extrabold text-navy">پرسش‌های متداول</h2>
          <FaqList items={faq} />
        </section>
        <Disclaimer />
      </div>
    </>
  );
}
