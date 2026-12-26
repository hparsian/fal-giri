"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, ChevronLeft, RotateCcw } from "lucide-react";
import type { QuizEntry } from "@/lib/data/types";
import { saveHistoryItem } from "@/lib/history";
import { toFa } from "@/lib/utils";
import { ResultActions } from "@/components/tools/result-actions";

export function QuizRunner({ quiz }: { quiz: QuizEntry }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [done, setDone] = useState(false);
  const [saved, setSaved] = useState(false);

  const resultKey = useMemo(() => {
    if (!done) return null;
    const totals: Record<string, number> = {};
    quiz.questions.forEach((q, qi) => {
      const optIndex = answers[qi];
      if (optIndex === undefined) return;
      const scores = q.options[optIndex].score;
      for (const [k, v] of Object.entries(scores)) {
        totals[k] = (totals[k] ?? 0) + v;
      }
    });
    const sorted = Object.entries(totals).sort((a, b) => b[1] - a[1]);
    return sorted[0]?.[0] ?? quiz.results[0].key;
  }, [done, answers, quiz]);

  const result = resultKey ? quiz.results.find((r) => r.key === resultKey) ?? quiz.results[0] : null;

  function choose(optionIndex: number) {
    const next = { ...answers, [step]: optionIndex };
    setAnswers(next);
    if (step + 1 >= quiz.questions.length) {
      // compute result now to save history before showing it
      const totals: Record<string, number> = {};
      quiz.questions.forEach((q, qi) => {
        const idx = next[qi];
        if (idx === undefined) return;
        for (const [k, v] of Object.entries(q.options[idx].score)) totals[k] = (totals[k] ?? 0) + v;
      });
      const key = Object.entries(totals).sort((a, b) => b[1] - a[1])[0]?.[0] ?? quiz.results[0].key;
      const res = quiz.results.find((r) => r.key === key) ?? quiz.results[0];
      saveHistoryItem({
        kind: "quiz",
        title: `آزمون ${quiz.title}`,
        summary: `نتیجه‌ی سرگرمی: ${res.title}`,
      });
      setSaved(true);
      setDone(true);
    } else {
      setStep(step + 1);
    }
  }

  function restart() {
    setStep(0);
    setAnswers({});
    setDone(false);
    setSaved(false);
  }

  const progress = Math.round(((done ? quiz.questions.length : step) / quiz.questions.length) * 100);
  const current = quiz.questions[step];
  const chosenIndex = answers[step];

  return (
    <div className="card p-5 md:p-8">
      <div className="flex items-center justify-between gap-3 text-xs text-muted">
        <span>
          {done ? "نتیجه" : `پرسش ${toFa(step + 1)} از ${toFa(quiz.questions.length)}`}
        </span>
        <span>{toFa(progress)}٪</span>
      </div>
      <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-navy/8" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
        <div className="h-full rounded-full bg-gradient-to-l from-gold-light to-gold transition-all duration-300" style={{ width: `${progress}%` }} />
      </div>

      {!done && current && (
        <div key={step} className="mt-6 animate-fade-up">
          <h2 className="text-lg md:text-xl font-extrabold leading-relaxed text-navy">{current.q}</h2>
          <div className="mt-5 space-y-3">
            {current.options.map((opt, i) => {
              const active = chosenIndex === i;
              return (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => choose(i)}
                  className={`flex w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 text-right text-sm leading-7 transition ${
                    active
                      ? "border-gold bg-gold/10 text-navy font-semibold"
                      : "border-navy/10 bg-white text-ink/80 hover:border-gold/60 hover:bg-gold/5"
                  }`}
                >
                  <span>{opt.label}</span>
                  <ChevronLeft size={16} className="text-gold shrink-0" aria-hidden="true" />
                </button>
              );
            })}
          </div>
          {step > 0 && (
            <button
              type="button"
              onClick={() => setStep(step - 1)}
              className="mt-4 text-xs text-muted hover:text-navy transition"
            >
              بازگشت به پرسش قبل
            </button>
          )}
          <p className="mt-4 text-[11px] leading-6 text-muted">{quiz.note}</p>
        </div>
      )}

      {done && result && (
        <div className="mt-6 animate-fade-up" aria-live="polite">
          <div className="flex items-center gap-2 text-gold">
            <CheckCircle2 size={20} />
            <span className="text-xs font-bold">نتیجه‌ی سرگرمی تو</span>
          </div>
          <h2 className="mt-3 text-2xl font-extrabold text-navy">{result.title}</h2>
          <p className="mt-3 text-sm leading-8 text-ink/80">{result.text}</p>
          <div className="mt-4 rounded-2xl border border-gold/30 bg-gold/8 p-4 text-xs leading-6 text-ink/75">
            <strong className="text-navy">یادآوری:</strong> {quiz.note} اگر می‌خواهی درباره‌ی خودت بیشتر بدانی،
            گفت‌وگو با فرد مورد اعتماد یا مشاور متخصص راه مطمئن‌تری است.
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button type="button" onClick={restart} className="btn-dark !py-2.5 !px-4 text-sm">
              <RotateCcw size={15} />
              انجام دوباره
            </button>
            <ResultActions
              text={`آزمون «${quiz.title}» در فالگیر: نتیجه‌ی سرگرمی من «${result.title}» بود — ${result.text}`}
              saved={saved}
            />
          </div>
        </div>
      )}
    </div>
  );
}
