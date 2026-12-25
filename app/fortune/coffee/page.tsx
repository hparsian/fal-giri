import { PageHero, Disclaimer } from "@/components/ui";
import { CoffeeTool } from "@/components/tools/coffee-tool";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "فال قهوه آنلاین — تعبیر نمادهای فنجان",
  description:
    "فال قهوه رایگان و بدون ثبت‌نام: نمادهایی را که در فنجان می‌بینی انتخاب کن و تعبیر سنتی آن‌ها و ترکیبشان را ببین. امکان بارگذاری عکس فنجان برای نگه‌داری شخصی.",
  path: "/fortune/coffee",
});

export default function CoffeePage() {
  return (
    <>
      <PageHero
        eyebrow="ابزار تعاملی • فال قهوه"
        title="فال قهوه"
        description="ته‌نشست فنجان قهوه در فرهنگ‌های ایران، ترکیه و شام، بهانه‌ای برای گفت‌وگو و تأمل بوده است. نمادهایی را که در فنجانت می‌بینی انتخاب کن تا تعبیر سنتی آن‌ها و پیام ترکیبی‌شان را ببینی."
        crumbs={[{ label: "فال قهوه" }]}
      />
      <div className="container-x py-8 md:py-12">
        <CoffeeTool />
      </div>
      <section className="container-x pb-16">
        <div className="card p-6 md:p-8">
          <h2 className="text-xl font-extrabold text-navy">درباره‌ی فال قهوه در فالگیر</h2>
          <p className="mt-2 max-w-3xl text-sm leading-8 text-ink/75">
            در فال قهوه‌ی سنتی، فنجان را برمی‌گردانند و پس از کمی صبر، نقش‌های ته‌فنجان را با کمی تخیل و تجربه
            تفسیر می‌کنند. در این نسخه، فهرستی از ۳۲ نماد رایج در شش دسته‌ی انسان و بدن، حیوانات، اشیا، طبیعت،
            خوراکی‌ها و نشانه‌ها آماده کرده‌ایم. دو یا سه نماد اصلی فنجان برای دیدن تعبیر کافی است.
          </p>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-navy/8 bg-cream/60 p-4">
              <h3 className="text-sm font-extrabold text-navy">عکس فنجان</h3>
              <p className="mt-1 text-sm leading-7 text-ink/75">
                می‌توانی از فنجانت عکس بگیری تا کنار نتیجه ببینی. عکس فقط در مرورگر خودت نمایش داده می‌شود و
                آپلود نمی‌شود. تشخیص خودکار نمادها از روی تصویر (هوش مصنوعی تصویری) در این نسخه فعال نیست.
              </p>
            </div>
            <div className="rounded-2xl border border-navy/8 bg-cream/60 p-4">
              <h3 className="text-sm font-extrabold text-navy">ذخیره و اشتراک‌گذاری</h3>
              <p className="mt-1 text-sm leading-7 text-ink/75">
                نتیجه به‌صورت خودکار در تاریخچه‌ی مرورگر ذخیره می‌شود. با دکمه‌ی اشتراک‌گذاری می‌توانی متن تعبیر را
                برای دوستانت بفرستی یا لینک نتیجه را کپی کنی.
              </p>
            </div>
          </div>
          <div className="mt-6">
            <Disclaimer>
              <strong className="text-navy">سرگرمی و سنت فرهنگی:</strong> فال قهوه یک باور عامیانه و سرگرم‌کننده است
              و تعبیرهای آن پیش‌بینی قطعی آینده نیست. برای مشکلات واقعی زندگی، تصمیم‌های آگاهانه و مشورت با
              متخصص راهگشاست.
            </Disclaimer>
          </div>
        </div>
      </section>
    </>
  );
}
