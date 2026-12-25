import Link from "next/link";
import { PageHero, Disclaimer } from "@/components/ui";
import { stories } from "@/lib/data/stories";
import { pageMeta } from "@/lib/seo";
import { toFa } from "@/lib/utils";

export const metadata = pageMeta({
  title: "افسانه‌ها و داستان‌های رازآلود",
  description:
    "کتابخانه‌ای از افسانه‌ها و داستان‌های رازآلود: سیمرغ، جن و پری، قصه‌های ارواح، قلعه‌های مرموز، گیلگمش، اوزیریس و موجودات افسانه‌ای جهان. تفکیک افسانه از تاریخ.",
  path: "/stories",
});

export default function StoriesPage() {
  return (
    <>
      <PageHero
        eyebrow={`کتابخانه • ${toFa(stories.length)} داستان`}
        title="افسانه‌ها و داستان‌های رازآلود"
        description="قصه‌ها از قدیمی‌ترین راه‌های انسان برای گفتن درباره‌ی ترس، عشق، مرگ و امید بوده‌اند. در این کتابخانه، افسانه‌های ایرانی و اسطوره‌های جهان را می‌خوانی و در پایان هر داستان، مرز میان افسانه و گزارش تاریخی را می‌بینی."
        crumbs={[{ label: "داستان‌ها و افسانه‌ها" }]}
      />
      <div className="container-x py-10 md:py-14 space-y-10">
        <div className="grid gap-4 md:grid-cols-2">
          {stories.map((s) => (
            <Link key={s.slug} href={`/stories/${s.slug}`} className="card card-hover p-5 block">
              <div className="flex flex-wrap items-center gap-2">
                <span className="chip">{s.kind}</span>
                <span className="text-[11px] text-muted">{s.ageOrRegion}</span>
              </div>
              <h2 className="mt-3 text-lg font-extrabold leading-relaxed text-navy">{s.title}</h2>
              <p className="mt-2 text-sm leading-7 text-ink/70">{s.summary}</p>
              <span className="mt-3 inline-block text-sm font-semibold text-gold">خواندن داستان ←</span>
            </Link>
          ))}
        </div>

        <div className="card p-6 md:p-8">
          <h2 className="text-xl font-extrabold text-navy">افسانه و تاریخ، دو زبان متفاوت</h2>
          <p className="mt-2 max-w-3xl text-sm leading-8 text-ink/75">
            افسانه‌ها و اسطوره‌ها بخشی از هویت فرهنگی هر ملت‌اند، اما سند تاریخی محسوب نمی‌شوند. در پایان هر داستان
            در فالگیر یادآوری کرده‌ایم که آن روایت ادبی، اسطوره‌ای یا فولکلور است تا خواننده بتواند آن را از گزارش
            تاریخی و علمی تفکیک کند.
          </p>
          <div className="mt-6">
            <Disclaimer>
              <strong className="text-navy">ادبیات و فرهنگ:</strong> این داستان‌ها برای آشنایی با میراث روایی و
              فرهنگی جهان گرد آمده‌اند و سند تاریخی یا علمی نیستند.
            </Disclaimer>
          </div>
        </div>
      </div>
    </>
  );
}
