"use client";

import { useCallback, useEffect, useState } from "react";
import { BookOpen, Feather, RotateCcw, Sparkles } from "lucide-react";
import { HAFEZ_THEMES, hafezGhazals, type HafezGhazal, type HafezTheme } from "@/lib/data/hafez";
import { saveHistoryItem } from "@/lib/history";
import { randomSeed, toFa } from "@/lib/utils";
import { ResultActions } from "@/components/tools/result-actions";

type Filter = "همه" | HafezTheme;

export function HafezTool() {
  const [intent, setIntent] = useState("");
  const [filter, setFilter] = useState<Filter>("همه");
  const [ghazal, setGhazal] = useState<HafezGhazal | null>(null);
  const [drawing, setDrawing] = useState(false);
  const [saved, setSaved] = useState(false);

  const show = useCallback((g: HafezGhazal, save: boolean, nextIntent = "") => {
    setDrawing(true);
    setSaved(false);
    window.setTimeout(() => {
      setGhazal(g);
      setDrawing(false);
      window.history.replaceState(null, "", `?ghazal=${g.id}`);
      if (save) {
        saveHistoryItem({
          kind: "hafez",
          title: `فال حافظ — ${g.title}`,
          summary: (nextIntent.trim() ? `نیت: ${nextIntent.trim()} — ` : "") + g.fortune.slice(0, 140),
        });
        setSaved(true);
      }
    }, 800);
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const id = Number(params.get("ghazal"));
    if (id) {
      const g = hafezGhazals.find((x) => x.id === id);
      if (g) {
        setGhazal(g);
      }
    }
  }, []);

  function draw() {
    if (drawing) return;
    const pool = filter === "همه" ? hafezGhazals : hafezGhazals.filter((g) => g.theme === filter);
    if (pool.length === 0) return;
    const g = pool[randomSeed() % pool.length];
    show(g, true, intent);
  }

  function reset() {
    setGhazal(null);
    setSaved(false);
    setIntent("");
    window.history.replaceState(null, "", window.location.pathname);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[340px_1fr]">
      <aside className="card p-5 h-fit lg:sticky lg:top-24">
        <h2 className="text-base font-extrabold text-navy flex items-center gap-2">
          <Feather size={17} className="text-gold" />
          نیت کن و غزل بگیر
        </h2>
        <label htmlFor="hafez-intent" className="mt-4 block text-sm font-bold text-navy">
          نیتت را بنویس <span className="font-normal text-muted">(اختیاری)</span>
        </label>
        <textarea
          id="hafez-intent"
          value={intent}
          onChange={(e) => setIntent(e.target.value.slice(0, 200))}
          rows={2}
          placeholder="مثلاً: برای دل‌بستگی‌ام…"
          className="field mt-2 resize-none text-sm"
        />
        <p className="mt-1.5 text-[11px] text-muted leading-5">
          نیت فقط روی دستگاه خودت می‌ماند. یک نفس عمیق بکش، نیتت را در دل نگه دار و دکمه را بزن.
        </p>

        <div className="mt-4">
          <span className="block text-sm font-bold text-navy">موضوع غزل</span>
          <div className="mt-2 flex flex-wrap gap-2">
            {(["همه", ...HAFEZ_THEMES] as Filter[]).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setFilter(t)}
                aria-pressed={filter === t}
                className={`rounded-full border px-3 py-1.5 text-xs transition ${
                  filter === t
                    ? "border-gold bg-gold text-navy font-bold"
                    : "border-navy/12 bg-white text-ink/70 hover:border-gold/60"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <button type="button" onClick={draw} disabled={drawing} className="btn-gold w-full mt-5 !py-3">
          {drawing ? (
            <>
              <Sparkles size={17} className="animate-spin" />
              در حال گشودن دیوان…
            </>
          ) : (
            <>
              <BookOpen size={17} />
              {ghazal ? "فال دوباره" : "گرفتن فال"}
            </>
          )}
        </button>
        {ghazal && !drawing && (
          <button type="button" onClick={reset} className="btn-outline w-full mt-2 !py-2.5 text-sm">
            <RotateCcw size={15} />
            پاک کردن نتیجه
          </button>
        )}

        <div className="mt-5 rounded-xl border border-navy/8 bg-cream/70 p-3.5 text-[11px] leading-6 text-muted">
          <strong className="text-ink/75">درباره‌ی متن‌ها:</strong> غزل‌های این بخش از دیوان حافظ (سده‌ی هشتم هجری)
          و در مالکیت عمومی‌اند. معنی و تفسیرهای کنار هر غزل، نوشته‌ی تیم فالگیر است.
        </div>
      </aside>

      <section className="min-w-0" aria-live="polite">
        {!ghazal && !drawing && (
          <div className="card-dark p-8 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gold/15 text-3xl">📜</div>
            <h2 className="mt-4 text-xl font-extrabold text-gold-light">دیوان حافظ منتظر نیت توست</h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-cream/65">
              فال حافظ در فرهنگ ایرانی، سنتی برای آرام کردن دل و یافتن نگاهی تازه به یک دغدغه است.
              غزل‌های این نسخه از ۷ غزل مشهور انتخاب شده‌اند و هر کدام معنی ساده، شرح ادبی و تفسیر فال دارند.
            </p>
          </div>
        )}

        {drawing && (
          <div className="card p-10 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gold/15 text-3xl animate-pulse-soft">📖</div>
            <p className="mt-4 text-sm text-ink/70">دیوان را می‌گشاییم…</p>
          </div>
        )}

        {ghazal && !drawing && (
          <div className="space-y-5 animate-fade-up">
            {intent.trim() && (
              <div className="rounded-2xl border border-gold/30 bg-gold/8 px-4 py-3 text-sm text-ink/80">
                <span className="font-bold text-navy">نیت تو:</span> {intent.trim()}
              </div>
            )}

            <article className="card relative overflow-hidden p-5 md:p-8">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-l from-transparent via-gold to-transparent" aria-hidden="true" />
              <div className="flex items-center justify-between gap-3">
                <span className="chip">غزل {toFa(ghazal.id)}</span>
                <span className="chip">موضوع: {ghazal.theme}</span>
              </div>
              <h2 className="mt-5 text-center text-xl md:text-2xl font-extrabold text-navy">{ghazal.title}</h2>
              <p className="mt-1 text-center text-xs text-muted">حافظ شیرازی</p>

              <div className="mt-7 space-y-5 text-center">
                {ghazal.couplets.map((c) => {
                  const [first, second] = c.split("|");
                  return (
                    <div key={c} className="space-y-1">
                      <p className="text-base md:text-lg leading-9 text-navy font-semibold">{first}</p>
                      <p className="text-base md:text-lg leading-9 text-navy/85">{second}</p>
                    </div>
                  );
                })}
              </div>
              <div className="divider-gold mt-7" />
            </article>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="card p-5">
                <h3 className="text-sm font-extrabold text-navy">معنی ساده</h3>
                <p className="mt-2 text-sm leading-8 text-ink/80">{ghazal.meaning}</p>
              </div>
              <div className="card p-5">
                <h3 className="text-sm font-extrabold text-navy">شرح ادبی</h3>
                <p className="mt-2 text-sm leading-8 text-ink/80">{ghazal.literary}</p>
              </div>
            </div>

            <div className="card p-5 border-gold/40 bg-gradient-to-br from-white to-gold/8">
              <h3 className="text-base font-extrabold text-navy flex items-center gap-2">
                <Sparkles size={17} className="text-gold" />
                تفسیر فال تو
              </h3>
              <p className="mt-2 text-sm leading-8 text-ink/80">{ghazal.fortune}</p>
              <div className="mt-4">
                <ResultActions
                  text={`فال حافظ: ${ghazal.title} — ${ghazal.fortune} (فالگیر FALGIR)`}
                  path={`/fortune/hafez?ghazal=${ghazal.id}`}
                  saved={saved}
                />
              </div>
              <p className="mt-3 text-[11px] leading-6 text-muted">
                تفسیر فال، خوانشی نمادین و فرهنگی از غزل است؛ نه پیش‌بینی قطعی آینده.
              </p>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
