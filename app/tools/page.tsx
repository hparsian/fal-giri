import Link from "next/link";
import { PageHero, SectionHeading, Disclaimer } from "@/components/ui";
import { Icon } from "@/lib/icons";
import { tools } from "@/lib/data/tools";
import { pageMeta } from "@/lib/seo";
import { toFa } from "@/lib/utils";

export const metadata = pageMeta({
  title: "همه ابزارهای فال و خودشناسی",
  description:
    "فهرست کامل ابزارهای رایگان فالگیر: فال تاروت، فال قهوه، فال حافظ، تعبیر خواب، فال عشق، طالع‌بینی، عددشناسی، ابجد، سنگ ماه تولد، کف‌بینی و آزمون‌های سرگرمی.",
  path: "/tools",
});

const GROUPS = ["فال", "طالع‌بینی", "خودشناسی"] as const;

export default function ToolsPage() {
  return (
    <>
      <PageHero
        eyebrow={`${toFa(tools.length)} ابزار رایگان`}
        title="ابزارهای فالگیر"
        description="تمام ابزارهای تعاملی فالگیر در یک نگاه. همه‌ی ابزارها بدون ثبت‌نام کار می‌کنند، نتیجه را فوراً نشان می‌دهند و در تاریخچه‌ی مرورگر تو ذخیره می‌شوند."
        crumbs={[{ label: "ابزارها" }]}
      />
      <div className="container-x py-10 md:py-14 space-y-12">
        {GROUPS.map((group) => {
          const list = tools.filter((t) => t.group === group);
          return (
            <section key={group}>
              <SectionHeading eyebrow={`دسته‌ی ${group}`} title={`ابزارهای ${group}`} />
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {list.map((t) => (
                  <Link key={t.href} href={t.href} className="card card-hover p-5 flex gap-4 items-start">
                    <span
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white"
                      style={{ background: t.accent ?? "#10182B" }}
                    >
                      <Icon name={t.icon} size={20} />
                    </span>
                    <span>
                      <span className="block text-base font-extrabold text-navy">{t.title}</span>
                      <span className="mt-1 block text-sm leading-7 text-ink/70">{t.description}</span>
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}

        <section>
          <SectionHeading
            eyebrow="دانشنامه"
            title="جست‌وجو در دانشنامه‌ی فالگیر"
            description="اگر به دنبال معنی نماد، تعبیر خواب، باور یک کشور یا یک داستان هستی، از دانشنامه شروع کن."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { href: "/superstitions", title: "دانشنامه‌ی خرافات", icon: "eye", text: "چشم‌زخم، خوش‌شانسی، جادو، حیوانات، خانه، عشق و اعداد." },
              { href: "/dream-meaning", title: "تعبیر خواب", icon: "moon", text: "جست‌وجو در نمادهای خواب و مقایسه‌ی روایت‌های فرهنگی." },
              { href: "/astrology", title: "طالع‌بینی", icon: "star", text: "دوازده برج، طالع روزانه، هفتگی و ماهانه." },
              { href: "/symbols", title: "نمادشناسی", icon: "key", text: "معنی نمادها در فرهنگ‌های جهان." },
              { href: "/countries", title: "باورهای کشورها", icon: "compass", text: "از ایران و ترکیه تا ژاپن، مصر و آمریکای لاتین." },
              { href: "/stories", title: "داستان‌ها و افسانه‌ها", icon: "feather", text: "سیمرغ، جن و پری، قلعه‌های مرموز و افسانه‌های باستانی." },
            ].map((c) => (
              <Link key={c.href} href={c.href} className="card card-hover p-5 flex gap-4 items-start">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy text-gold-light">
                  <Icon name={c.icon} size={20} />
                </span>
                <span>
                  <span className="block text-base font-extrabold text-navy">{c.title}</span>
                  <span className="mt-1 block text-sm leading-7 text-ink/70">{c.text}</span>
                </span>
              </Link>
            ))}
          </div>
        </section>

        <Disclaimer />
      </div>
    </>
  );
}
