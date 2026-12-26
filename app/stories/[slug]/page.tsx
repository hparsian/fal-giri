import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero, Disclaimer } from "@/components/ui";
import { getStory, stories } from "@/lib/data/stories";
import { pageMeta } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const story = getStory(slug);
  if (!story) return {};
  return pageMeta({
    title: story.title,
    description: story.summary.slice(0, 158),
    path: `/stories/${story.slug}`,
    type: "article",
  });
}

export default async function StoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const story = getStory(slug);
  if (!story) notFound();
  const others = stories.filter((s) => s.slug !== story.slug);

  return (
    <>
      <PageHero
        eyebrow={`${story.kind} • ${story.ageOrRegion}`}
        title={story.title}
        description={story.summary}
        crumbs={[{ label: "داستان‌ها و افسانه‌ها", href: "/stories" }, { label: story.title }]}
      />
      <div className="container-x py-8 md:py-12">
        <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
          <article className="min-w-0 space-y-6">
            <div className="card p-6 md:p-8 prose-fa">
              {story.body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <div className="rounded-2xl border border-gold/35 bg-gold/8 p-5 text-sm leading-8 text-ink/80">
              <strong className="text-navy">تفکیک افسانه از تاریخ:</strong> {story.note}
            </div>
            <Disclaimer>
              <strong className="text-navy">داستان و سرگرمی:</strong> این روایت برای آشنایی با ادبیات و فرهنگ عامه
              آمده است و باور به رویدادهای خارق‌العاده را تأیید نمی‌کند.
            </Disclaimer>
          </article>
          <aside className="space-y-4 lg:sticky lg:top-24 h-fit">
            <div className="card p-5">
              <h2 className="text-sm font-extrabold text-navy">داستان‌های دیگر</h2>
              <ul className="mt-3 space-y-1.5">
                {others.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/stories/${s.slug}`} className="block rounded-lg px-2.5 py-1.5 text-sm leading-6 text-ink/70 hover:bg-cream hover:text-navy transition">
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
