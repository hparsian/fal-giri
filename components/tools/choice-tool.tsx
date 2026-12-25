"use client";

import { useState } from "react";
import { Scale, Sparkles } from "lucide-react";
import { saveHistoryItem } from "@/lib/history";
import { randomSeed, toFa } from "@/lib/utils";
import { ResultActions } from "@/components/tools/result-actions";

const NOTES = [
  "این انتخاب نمادین است؛ اگر به دلایل واقعی‌ات فکر کنی، شاید پاسخ واقعی را خودت از قبل می‌دانی.",
  "گاهی سؤال درست‌تر از جواب است: از خودت بپرس کدام گزینه را با آرامش بیشتری تصور می‌کنی؟",
  "انتخاب تصادفی فقط یک بهانه برای فکر کردن است؛ معیارهای واقعی زندگی‌ات را روی کاغذ بیاور.",
  "اگر هر دو گزینه خوب‌اند، کدام‌یک به ارزش‌ها و اولویت‌های بلندمدت تو نزدیک‌تر است؟",
];

const STEPS = [
  "پیامدهای هر گزینه را در یک سال آینده تصور کن.",
  "با دو نفر که تجربه‌ی مشابه دارند گفت‌وگو کن.",
  "مهم‌ترین ارزشت در این تصمیم چیست؟",
  "اگر دوستت جای تو بود، به او چه پیشنهادی می‌دادی؟",
];

export function ChoiceTool() {
  const [optionA, setOptionA] = useState("");
  const [optionB, setOptionB] = useState("");
  const [context, setContext] = useState("");
  const [error, setError] = useState("");
  const [result, setResult] = useState<{ chosen: "a" | "b"; a: string; b: string; note: string } | null>(null);
  const [saved, setSaved] = useState(false);
  const [flipping, setFlipping] = useState(false);

  function generate() {
    const a = optionA.trim();
    const b = optionB.trim();
    if (!a || !b) {
      setError("هر دو گزینه را بنویس تا بتوانیم انتخاب کنیم.");
      return;
    }
    setError("");
    setFlipping(true);
    setSaved(false);
    const chosen: "a" | "b" = randomSeed() % 2 === 0 ? "a" : "b";
    const note = NOTES[randomSeed() % NOTES.length];
    window.setTimeout(() => {
      setResult({ chosen, a, b, note });
      setFlipping(false);
      setSaved(true);
      saveHistoryItem({
        kind: "choice",
        title: "انتخاب بین دو گزینه",
        summary: `«${a}» یا «${b}» ← انتخاب نمادین: ${chosen === "a" ? a : b}`,
      });
    }, 600);
  }

  const chosenText = result ? (result.chosen === "a" ? result.a : result.b) : "";

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
      <div className="card p-5 md:p-6">
        <h2 className="text-base font-extrabold text-navy flex items-center gap-2">
          <Scale size={18} className="text-gold" />
          گزینه‌هایت را بنویس
        </h2>
        <p className="mt-2 text-xs leading-6 text-muted">
          این ابزار یک انتخاب تصادفی و نمادین انجام می‌دهد تا تو را از حالت مردد بیرون بیاورد. تصمیم نهایی
          همیشه از آن خودت است.
        </p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="choice-a" className="text-sm font-bold text-navy">
              گزینه‌ی اول
            </label>
            <input
              id="choice-a"
              value={optionA}
              onChange={(e) => setOptionA(e.target.value.slice(0, 80))}
              placeholder="مثلاً: ماندن در شهر خودم"
              className="field mt-2"
            />
          </div>
          <div>
            <label htmlFor="choice-b" className="text-sm font-bold text-navy">
              گزینه‌ی دوم
            </label>
            <input
              id="choice-b"
              value={optionB}
              onChange={(e) => setOptionB(e.target.value.slice(0, 80))}
              placeholder="مثلاً: رفتن به شهر دیگر"
              className="field mt-2"
            />
          </div>
        </div>
        <label htmlFor="choice-context" className="mt-4 block text-sm font-bold text-navy">
          چه چیزی برایت بیشترین اهمیت را دارد؟ <span className="font-normal text-muted">(اختیاری)</span>
        </label>
        <textarea
          id="choice-context"
          value={context}
          onChange={(e) => setContext(e.target.value.slice(0, 200))}
          rows={2}
          placeholder="مثلاً: آرامش، رشد شغلی، نزدیکی به خانواده…"
          className="field mt-2 resize-none text-sm"
        />
        {error && (
          <p role="alert" className="mt-3 rounded-xl bg-rose-50 px-3 py-2 text-xs text-rose-700 border border-rose-200">
            {error}
          </p>
        )}
        <button type="button" onClick={generate} disabled={flipping} className="btn-gold w-full mt-4 !py-3 sm:w-auto sm:px-10">
          {flipping ? (
            <>
              <Sparkles size={17} className="animate-spin" /> در حال انتخاب…
            </>
          ) : (
            <>
              <Scale size={17} /> انتخاب نمادین
            </>
          )}
        </button>

        <div className="mt-6 rounded-2xl border border-navy/8 bg-cream/70 p-4">
          <h3 className="text-xs font-extrabold text-navy">وقتی خودت می‌خواهی تصمیم بگیری</h3>
          <ul className="mt-2 space-y-1.5 text-sm leading-7 text-ink/75">
            {STEPS.map((s, i) => (
              <li key={s} className="flex gap-2">
                <span className="text-gold font-bold">{toFa(i + 1)}.</span>
                {s}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <aside aria-live="polite" className="min-w-0 h-fit">
        {!result && !flipping && (
          <div className="card-dark p-6 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gold/15 text-3xl">⚖️</div>
            <h2 className="mt-4 text-lg font-extrabold text-gold-light">در دوراهی مانده‌ای؟</h2>
            <p className="mt-2 text-sm leading-7 text-cream/65">
              گزینه‌ها را بنویس. ما یک انتخاب تصادفی و یک نکته برای فکر کردن به تو پیشنهاد می‌دهیم.
            </p>
          </div>
        )}
        {flipping && (
          <div className="card p-8 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gold/15 text-3xl animate-pulse-soft">🎲</div>
            <p className="mt-4 text-sm text-ink/70">در حال انداختن تاس نمادین…</p>
          </div>
        )}
        {result && !flipping && (
          <div className="card p-5 animate-fade-up">
            <span className="chip">انتخاب نمادین</span>
            <h2 className="mt-3 text-xl font-extrabold text-navy leading-relaxed">{chosenText}</h2>
            {context.trim() && (
              <p className="mt-3 rounded-xl bg-gold/8 border border-gold/25 px-3 py-2 text-xs leading-6 text-ink/75">
                <strong className="text-navy">معیار تو:</strong> {context.trim()}
              </p>
            )}
            <p className="mt-3 text-sm leading-8 text-ink/75">{result.note}</p>
            <div className="mt-4 rounded-xl border border-navy/8 bg-cream/70 p-3 text-xs leading-6 text-muted">
              گزینه‌ی دیگر: <span className="text-ink/75 font-semibold">{result.chosen === "a" ? result.b : result.a}</span>
            </div>
            <div className="mt-4">
              <ResultActions
                text={`انتخاب بین «${result.a}» و «${result.b}»: انتخاب نمادین فالگیر «${chosenText}» بود. این انتخاب تصادفی و سرگرم‌کننده است.`}
                saved={saved}
              />
            </div>
            <p className="mt-3 text-[11px] leading-6 text-muted">
              این انتخاب تصادفی است و نباید مبنای تصمیم‌های مهم زندگی باشد؛ تصمیم نهایی را با آگاهی خودت بگیر.
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}
