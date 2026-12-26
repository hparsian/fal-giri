import Link from "next/link";
import { PageHero, Disclaimer } from "@/components/ui";
import { Icon } from "@/lib/icons";
import { quizzes } from "@/lib/data/quizzes";
import { pageMeta } from "@/lib/seo";
import { toFa } from "@/lib/utils";

export const metadata = pageMeta({
  title: "آزمون‌های سرگرمی و خودشناسی",
  description:
    "آزمون‌های کوتاه سرگرمی در فالگیر: سبک تصمیم‌گیری، نقاط قوت پنهان، عادت‌های روزانه و زبان عاطفی. نتایج برای سرگرمی و تأمل است و تشخیص روان‌شناختی نیست.",
  path: "/quizzes",
});

export default function QuizzesPage() {
  return (
    <>
      <PageHero
        eyebrow={`آزمون‌ها • ${toFa(quizzes.length)} آزمون کوتاه`}
        title="آزمون‌های سرگرمی و خودشناسی"
        description="هر آزمون چند پرسش کوتاه دارد و در چند دقیقه نتیجه‌اش را می‌بینی. این آزمون‌ها برای سرگرمی و لحظه‌ای تأمل درباره‌ی خودت طراحی شده‌اند؛ ابزار تشخیص روان‌شناختی نیستند."
        crumbs={[{ label: "آزمون‌ها" }]}
      />
      <div className="container-x py-10 md:py-14 space-y-10">
        <div className="grid gap-4 sm:grid-cols-2">
          {quizzes.map((q) => (
            <Link key={q.slug} href={`/quizzes/${q.slug}`} className="card card-hover p-5 flex gap-4 items-start">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-navy text-gold-light">
                <Icon name={q.icon} size={22} />
              </span>
              <span>
                <span className="block text-base font-extrabold text-navy">{q.title}</span>
                <span className="mt-1 block text-sm leading-7 text-ink/70">{q.summary}</span>
                <span className="mt-2 inline-block text-xs font-semibold text-gold">
                  شروع آزمون • حدود {toFa(q.minutes)} دقیقه
                </span>
              </span>
            </Link>
          ))}
        </div>

        <div className="card p-6 md:p-8">
          <h2 className="text-xl font-extrabold text-navy">درباره‌ی این آزمون‌ها</h2>
          <p className="mt-2 max-w-3xl text-sm leading-8 text-ink/75">
            آزمون‌های شخصیت معتبر در روان‌شناسی معمولاً پرسش‌نامه‌های بلند، اعتبارسنجی علمی و اجرای تخصصی دارند. آزمون‌های
            این بخش چنین ادعایی ندارند: آن‌ها سرگرمی‌های کوتاه و تأملی‌اند که با پرسش‌هایی درباره‌ی انتخاب‌ها و عادت‌های
            روزمره، یکی از چند الگوی نمادین را به تو نشان می‌دهند. نتیجه را جدی و مطلق نگیر و برای شناخت دقیق‌تر خودت،
            به تجربه‌های واقعی و گفت‌وگو با افراد آگاه تکیه کن.
          </p>
          <div className="mt-6">
            <Disclaimer>
              <strong className="text-navy">سرگرمی، نه تشخیص:</strong> نتیجه‌ی این آزمون‌ها تشخیص روان‌شناختی یا
              پزشکی نیست و نباید مبنای تصمیم‌های مهم زندگی شود.
            </Disclaimer>
          </div>
        </div>
      </div>
    </>
  );
}
