"use client";

import { useState } from "react";
import { Calculator, Sparkles } from "lucide-react";
import { abjadNumerology, birthDateNumerology, nameNumerology, numberMeaning } from "@/lib/numerology";
import { saveHistoryItem } from "@/lib/history";
import { toFa } from "@/lib/utils";
import { ResultActions } from "@/components/tools/result-actions";

type Mode = "name" | "date";

export function NumerologyTool() {
  const [mode, setMode] = useState<Mode>("name");
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [error, setError] = useState("");
  const [result, setResult] = useState<{
    title: string;
    total: number;
    reduced: number;
    letters?: { letter: string; value: number }[];
    digits?: number[];
    label: string;
  } | null>(null);
  const [saved, setSaved] = useState(false);

  function compute() {
    if (mode === "name") {
      const value = name.trim();
      if (value.length < 2) {
        setError("نام را کامل‌تر وارد کن (حداقل دو حرف فارسی).");
        return;
      }
      const res = nameNumerology(value);
      if (res.letters.length === 0) {
        setError("لطفاً نام را با حروف فارسی وارد کن.");
        return;
      }
      setError("");
      setResult({
        title: `عدد نام «${value}»`,
        total: res.total,
        reduced: res.reduced,
        letters: res.letters,
        label: "روش ترتیبی الفبای فارسی (۳۲ حرف)",
      });
      setSaved(true);
      saveHistoryItem({
        kind: "numerology",
        title: `عددشناسی نام — ${value}`,
        summary: `عدد نام: ${toFa(res.reduced)} — ${numberMeaning(res.reduced).title}`,
      });
    } else {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
        setError("لطفاً تاریخ تولد را کامل انتخاب کن.");
        return;
      }
      const res = birthDateNumerology(date);
      if (res.total === 0) {
        setError("تاریخ واردشده معتبر نیست.");
        return;
      }
      setError("");
      setResult({
        title: "عدد زندگی از تاریخ تولد",
        total: res.total,
        reduced: res.reduced,
        digits: res.digits,
        label: "جمع ارقام تاریخ میلادی تا رسیدن به یک رقم",
      });
      setSaved(true);
      saveHistoryItem({
        kind: "numerology",
        title: `عددشناسی تاریخ تولد — ${date}`,
        summary: `عدد زندگی: ${toFa(res.reduced)} — ${numberMeaning(res.reduced).title}`,
      });
    }
  }

  const meaning = result ? numberMeaning(result.reduced) : null;

  return (
    <div className="grid gap-6 lg:grid-cols-[340px_1fr]">
      <aside className="card p-5 h-fit">
        <h2 className="text-base font-extrabold text-navy flex items-center gap-2">
          <Calculator size={17} className="text-gold" />
          محاسبه‌گر عددشناسی
        </h2>
        <div className="mt-4 grid grid-cols-2 gap-2 rounded-xl bg-cream p-1">
          {(
            [
              { key: "name", label: "عدد نام" },
              { key: "date", label: "تاریخ تولد" },
            ] as { key: Mode; label: string }[]
          ).map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => {
                setMode(t.key);
                setResult(null);
                setError("");
                setSaved(false);
              }}
              aria-pressed={mode === t.key}
              className={`rounded-lg px-3 py-2 text-sm font-bold transition ${
                mode === t.key ? "bg-navy text-gold-light shadow" : "text-ink/70 hover:text-navy"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {mode === "name" ? (
          <>
            <label htmlFor="num-name" className="mt-4 block text-sm font-bold text-navy">
              نامت را به فارسی بنویس
            </label>
            <input
              id="num-name"
              value={name}
              onChange={(e) => setName(e.target.value.slice(0, 60))}
              placeholder="مثلاً: سارا محمدی"
              className="field mt-2"
            />
            <p className="mt-2 text-[11px] leading-6 text-muted">
              هر حرف بر اساس جایگاهش در الفبای ۳۲ حرفی فارسی عددی می‌گیرد (ا=۱، ب=۲، پ=۳ … ی=۳۲) و مجموع آن تا
              یک رقم کاهش می‌یابد.
            </p>
          </>
        ) : (
          <>
            <label htmlFor="num-date" className="mt-4 block text-sm font-bold text-navy">
              تاریخ تولد (میلادی)
            </label>
            <input
              id="num-date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="field mt-2"
              min="1900-01-01"
              max="2100-12-31"
            />
            <p className="mt-2 text-[11px] leading-6 text-muted">
              ارقام روز، ماه و سال میلادی با هم جمع می‌شوند تا به یک رقم برسند. اگر تاریخ شمسی را می‌دانی، معادل
              میلادی آن را وارد کن.
            </p>
          </>
        )}

        {error && (
          <p role="alert" className="mt-3 rounded-xl bg-rose-50 px-3 py-2 text-xs text-rose-700 border border-rose-200">
            {error}
          </p>
        )}
        <button type="button" onClick={compute} className="btn-gold w-full mt-4 !py-3">
          <Sparkles size={17} />
          محاسبه کن
        </button>
      </aside>

      <section aria-live="polite" className="min-w-0">
        {!result || !meaning ? (
          <div className="card-dark p-8 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gold/15 text-3xl">🔢</div>
            <h2 className="mt-4 text-xl font-extrabold text-gold-light">اعداد چه می‌گویند؟</h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-cream/65">
              عددشناسی یک سنت فرهنگی و سرگرم‌کننده است. نتیجه‌ی این ابزار را به‌عنوان آینه‌ای نمادین برای تأمل ببین،
              نه سرنوشت قطعی.
            </p>
          </div>
        ) : (
          <div className="card p-6 md:p-8 animate-fade-up space-y-5">
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <div className="flex h-28 w-28 shrink-0 flex-col items-center justify-center rounded-3xl bg-gradient-to-br from-navy to-navy-2 text-cream border border-gold/40">
                <span className="text-5xl font-extrabold text-gold-light">{toFa(result.reduced)}</span>
                <span className="text-[10px] text-cream/60 mt-1">عدد نهایی</span>
              </div>
              <div className="text-center sm:text-right">
                <span className="chip">{result.label}</span>
                <h2 className="mt-2 text-2xl font-extrabold text-navy">{result.title}</h2>
                <p className="mt-1 text-sm text-ink/70">
                  مجموع عددها: <strong className="text-navy">{toFa(result.total)}</strong> ← عدد نهایی:{" "}
                  <strong className="text-gold">{toFa(result.reduced)}</strong>
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-gold/35 bg-gold/8 p-4">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-base font-extrabold text-navy">{meaning.title}</h3>
                {meaning.keywords.map((k) => (
                  <span key={k} className="chip !text-[11px]">
                    {k}
                  </span>
                ))}
              </div>
              <p className="mt-2 text-sm leading-8 text-ink/80">{meaning.text}</p>
            </div>

            {result.letters && (
              <div>
                <h3 className="text-sm font-extrabold text-navy">جزئیات حروف</h3>
                <div className="mt-2 flex flex-wrap gap-2">
                  {result.letters.map((l, i) => (
                    <span key={`${l.letter}-${i}`} className="inline-flex items-center gap-1 rounded-lg border border-navy/10 bg-cream px-2.5 py-1 text-sm text-ink/80">
                      <span className="font-bold text-navy">{l.letter}</span>
                      <span className="text-[11px] text-muted">{toFa(l.value)}</span>
                    </span>
                  ))}
                </div>
              </div>
            )}
            {result.digits && (
              <div>
                <h3 className="text-sm font-extrabold text-navy">جزئیات ارقام</h3>
                <p className="mt-2 text-sm text-ink/75 leading-8">
                  {result.digits.map(toFa).join(" + ")} = {toFa(result.total)} ← {toFa(result.reduced)}
                </p>
              </div>
            )}

            <div>
              <ResultActions
                text={`${result.title}: عدد ${toFa(result.reduced)} (${meaning.title}) — فالگیر FALGIR`}
                saved={saved}
              />
            </div>
            <p className="text-[11px] leading-6 text-muted">
              عددشناسی از نظر علمی پایه‌ی معتبری ندارد و نتیجه‌ی آن سرگرمی و نمادین است.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}

export function AbjadTool() {
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const [result, setResult] = useState<{
    input: string;
    total: number;
    reduced: number;
    letters: { letter: string; value: number }[];
  } | null>(null);
  const [saved, setSaved] = useState(false);

  function compute() {
    const value = text.trim();
    if (value.length < 1) {
      setError("یک نام یا عبارت فارسی وارد کن.");
      return;
    }
    const res = abjadNumerology(value);
    if (res.letters.length === 0) {
      setError("لطفاً عبارت را با حروف فارسی وارد کن.");
      return;
    }
    setError("");
    setResult({ input: value, total: res.total, reduced: res.reduced, letters: res.letters });
    setSaved(true);
    saveHistoryItem({
      kind: "abjad",
      title: `حساب ابجد — ${value.slice(0, 30)}`,
      summary: `جمع ابجد کبیر: ${toFa(res.total)} — ابجد صغیر: ${toFa(res.reduced)}`,
    });
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[340px_1fr]">
      <aside className="card p-5 h-fit">
        <h2 className="text-base font-extrabold text-navy">محاسبه‌گر ابجد</h2>
        <label htmlFor="abjad-text" className="mt-4 block text-sm font-bold text-navy">
          نام یا عبارت
        </label>
        <input
          id="abjad-text"
          value={text}
          onChange={(e) => setText(e.target.value.slice(0, 80))}
          placeholder="مثلاً: حافظ"
          className="field mt-2"
        />
        <p className="mt-2 text-[11px] leading-6 text-muted">
          حروف پ، چ، ژ و گ در ابجد به‌ترتیب با ب، ج، ز و ک برابر گرفته می‌شوند.
        </p>
        {error && (
          <p role="alert" className="mt-3 rounded-xl bg-rose-50 px-3 py-2 text-xs text-rose-700 border border-rose-200">
            {error}
          </p>
        )}
        <button type="button" onClick={compute} className="btn-gold w-full mt-4 !py-3">
          <Sparkles size={17} />
          محاسبه‌ی ابجد
        </button>
      </aside>

      <section aria-live="polite" className="min-w-0">
        {!result ? (
          <div className="card-dark p-8 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gold/15 text-3xl">ابجد</div>
            <h2 className="mt-4 text-xl font-extrabold text-gold-light">ارزش عددی حروف</h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-cream/65">
              ابجد از کهن‌ترین نظام‌های عددی حروف عربی و فارسی است و در تاریخ‌نگاری شعر و فرهنگ عامه کاربرد داشته
              است. نتیجه‌ی این محاسبه یک عدد فرهنگی است و معنای پیش‌گویانه‌ی قطعی ندارد.
            </p>
          </div>
        ) : (
          <div className="card p-6 md:p-8 animate-fade-up space-y-5">
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <div className="flex h-28 w-28 shrink-0 flex-col items-center justify-center rounded-3xl bg-gradient-to-br from-navy to-navy-2 text-cream border border-gold/40">
                <span className="text-3xl font-extrabold text-gold-light">{toFa(result.total)}</span>
                <span className="text-[10px] text-cream/60 mt-1">ابجد کبیر</span>
              </div>
              <div className="text-center sm:text-right">
                <span className="chip">ابجد صغیر (کاهش‌یافته): {toFa(result.reduced)}</span>
                <h2 className="mt-2 text-2xl font-extrabold text-navy">«{result.input}»</h2>
                <p className="mt-1 text-sm leading-7 text-ink/70">
                  جمع ارزش حروف: {toFa(result.total)} — با کاهش ارقام: {toFa(result.reduced)}
                </p>
              </div>
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-navy">جزئیات حروف</h3>
              <div className="mt-2 flex flex-wrap gap-2">
                {result.letters.map((l, i) => (
                  <span key={`${l.letter}-${i}`} className="inline-flex items-center gap-1 rounded-lg border border-navy/10 bg-cream px-2.5 py-1 text-sm text-ink/80">
                    <span className="font-bold text-navy">{l.letter}</span>
                    <span className="text-[11px] text-muted">{toFa(l.value)}</span>
                  </span>
                ))}
              </div>
            </div>
            <div>
              <ResultActions
                text={`حساب ابجد «${result.input}»: ابجد کبیر ${toFa(result.total)}، ابجد صغیر ${toFa(result.reduced)} — فالگیر FALGIR`}
                saved={saved}
              />
            </div>
            <p className="text-[11px] leading-6 text-muted">
              ابجد یک نظام تاریخی ارزش‌گذاری حروف است؛ برای تاریخ‌نگاری شعر و مطالعات فرهنگی کاربرد دارد و
              پیش‌گویی قطعی از آن نتیجه نمی‌شود.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
