import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/ui";
import { QuizRunner } from "@/components/tools/quiz-runner";
import { getQuiz, quizzes } from "@/lib/data/quizzes";
import { pageMeta } from "@/lib/seo";
import { toFa } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const quiz = getQuiz(slug);
  if (!quiz) return {};
  return pageMeta({
    title: quiz.title,
    description: quiz.summary,
    path: `/quizzes/${quiz.slug}`,
  });
}

export default async function QuizPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const quiz = getQuiz(slug);
  if (!quiz) notFound();
  const others = quizzes.filter((q) => q.slug !== quiz.slug);

  return (
    <>
      <PageHero
        eyebrow={`آزمون سرگرمی • حدود ${toFa(quiz.minutes)} دقیقه`}
        title={quiz.title}
        description={quiz.summary}
        crumbs={[{ label: "آزمون‌ها", href: "/quizzes" }, { label: quiz.title }]}
      />
      <div className="container-x py-8 md:py-12">
        <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
          <div className="min-w-0">
            <QuizRunner quiz={quiz} />
          </div>
          <aside className="space-y-4 h-fit">
            <div className="card p-5">
              <h2 className="text-sm font-extrabold text-navy">آزمون‌های دیگر</h2>
              <ul className="mt-3 space-y-1.5">
                {others.map((q) => (
                  <li key={q.slug}>
                    <Link href={`/quizzes/${q.slug}`} className="block rounded-lg px-2.5 py-1.5 text-sm leading-6 text-ink/70 hover:bg-cream hover:text-navy transition">
                      {q.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-gold/30 bg-gold/8 p-4 text-[11px] leading-6 text-ink/75">
              <strong className="text-navy">یادآوری:</strong> این آزمون سرگرمی است و تشخیص روان‌شناختی نیست. نتیجه‌ی
              تو به‌صورت محلی در تاریخچه‌ی مرورگر ذخیره می‌شود.
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
