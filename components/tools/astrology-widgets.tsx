"use client";

import { useState } from "react";
import Link from "next/link";
import { Sparkles } from "lucide-react";
import { chineseZodiac, zodiacSigns } from "@/lib/data/astrology";
import { elementRelation } from "@/lib/astrology";
import { normalizeDigits } from "@/lib/numerology";
import { saveHistoryItem } from "@/lib/history";
import { toFa } from "@/lib/utils";
import { ResultActions } from "@/components/tools/result-actions";

export function ChineseTool() {
  const [year, setYear] = useState("");
  const [error, setError] = useState("");
  const [result, setResult] = useState<{ year: number; animal: (typeof chineseZodiac)[number] } | null>(null);

  function compute() {
    const y = Number(normalizeDigits(year));
    if (!Number.isInteger(y) || y < 1900 || y > 2100) {
      setError("سال تولد میلادی را بین ۱۹۰۰ تا ۲۱۰۰ وارد کن.");
      return;
    }
    setError("");
    const index = (((y - 4) % 12) + 12) % 12;
    const animal = chineseZodiac[index];
    setResult({ year: y, animal });
    saveHistoryItem({
      kind: "daily",
      title: `طالع چینی — سال ${toFa(y)}`,
      summary: `حیوان سال: ${animal.name} (${animal.nameEn})`,
    });
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[340px_1fr]">
      <aside className="card p-5 h-fit">
        <h2 className="text-base font-extrabold text-navy">سال تولدت را وارد کن</h2>
        <label htmlFor="chinese-year" className="mt-4 block text-sm font-bold text-navy">
          سال تولد (میلادی)
        </label>
        <input
          id="chinese-year"
          inputMode="numeric"
          value={year}
          onChange={(e) => setYear(e.target.value.slice(0, 4))}
          placeholder="مثلاً: 1995"
          className="field mt-2"
        />
        <p className="mt-2 text-[11px] leading-6 text-muted">
          سال نو چینی معمولاً در بهمن یا اسفند آغاز می‌شود؛ اگر در ژانویه یا اوایل فوریه به دنیا آمده‌ای، سال چینی
          تو ممکن است سال قبل باشد.
        </p>
        {error && (
          <p role="alert" className="mt-3 rounded-xl bg-rose-50 px-3 py-2 text-xs text-rose-700 border border-rose-200">
            {error}
          </p>
        )}
        <button type="button" onClick={compute} className="btn-gold w-full mt-4 !py-3">
          <Sparkles size={17} />
          پیدا کردن حیوان سال
        </button>
      </aside>

      <section aria-live="polite" className="min-w-0">
        {!result ? (
          <div className="card-dark p-8 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gold/15 text-3xl">🐉</div>
            <h2 className="mt-4 text-xl font-extrabold text-gold-light">چرخه‌ی دوازده‌ساله‌ی چین</h2>
            <p className="mx-auto mt-2 max-w-lg text-sm leading-7 text-cream/65">
              در طالع‌بینی چینی، هر سال با یکی از دوازده حیوان شناخته می‌شود: موش، گاو، ببر، خرگوش، اژدها، مار، اسب،
              بز، میمون، خروس، سگ و خوک. سال تولدت را وارد کن تا حیوان سالت را ببینی.
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-2 text-xs text-cream/70">
              {chineseZodiac.map((z) => (
                <span key={z.name} className="rounded-full border border-gold/25 px-2.5 py-1">
                  {z.name}
                </span>
              ))}
            </div>
          </div>
        ) : (
          <div className="card p-6 md:p-8 animate-fade-up">
            <span className="chip">سال {toFa(result.year)} میلادی</span>
            <h2 className="mt-3 text-3xl font-extrabold text-navy">{result.animal.name}</h2>
            <p className="text-sm text-muted mt-1 tracking-wide">{result.animal.nameEn}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {result.animal.traits.map((t) => (
                <span key={t} className="chip">
                  {t}
                </span>
              ))}
            </div>
            <p className="mt-4 text-sm leading-8 text-ink/80">{result.animal.text}</p>
            <div className="mt-4 rounded-xl border border-navy/8 bg-cream/70 p-4 text-xs leading-6 text-muted">
              <strong className="text-ink/75">سال‌های همین حیوان:</strong> {result.animal.years}
            </div>
            <div className="mt-5">
              <ResultActions
                text={`طالع چینی سال ${toFa(result.year)}: ${result.animal.name} — فالگیر FALGIR`}
                saved
              />
            </div>
            <p className="mt-3 text-[11px] leading-6 text-muted">
              طالع‌بینی چینی یک سنت فرهنگی کهن است و برای سرگرمی و آشنایی با فرهنگ ارائه می‌شود.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}

export function CompatibilityTool() {
  const [slugA, setSlugA] = useState("aries");
  const [slugB, setSlugB] = useState("libra");
  const [result, setResult] = useState<ReturnType<typeof elementRelation> | null>(null);
  const [pair, setPair] = useState<{ a: string; b: string } | null>(null);

  function compute() {
    const a = zodiacSigns.find((s) => s.slug === slugA)!;
    const b = zodiacSigns.find((s) => s.slug === slugB)!;
    setResult(elementRelation(a, b));
    setPair({ a: slugA, b: slugB });
    saveHistoryItem({
      kind: "love",
      title: `سازگاری نمادین ${a.name} و ${b.name}`,
      summary: `هماهنگی نمادین: ${toFa(elementRelation(a, b).score)} از ۱۰۰`,
    });
  }

  const a = pair ? zodiacSigns.find((s) => s.slug === pair.a)! : null;
  const b = pair ? zodiacSigns.find((s) => s.slug === pair.b)! : null;

  return (
    <div className="grid gap-6 lg:grid-cols-[340px_1fr]">
      <aside className="card p-5 h-fit">
        <h2 className="text-base font-extrabold text-navy">دو برج را انتخاب کن</h2>
        <label htmlFor="compat-a" className="mt-4 block text-sm font-bold text-navy">
          برج اول
        </label>
        <select id="compat-a" value={slugA} onChange={(e) => setSlugA(e.target.value)} className="field mt-2">
          {zodiacSigns.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s.name} ({s.glyph}) — {s.dates}
            </option>
          ))}
        </select>
        <label htmlFor="compat-b" className="mt-4 block text-sm font-bold text-navy">
          برج دوم
        </label>
        <select id="compat-b" value={slugB} onChange={(e) => setSlugB(e.target.value)} className="field mt-2">
          {zodiacSigns.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s.name} ({s.glyph}) — {s.dates}
            </option>
          ))}
        </select>
        <button type="button" onClick={compute} className="btn-gold w-full mt-4 !py-3">
          <Sparkles size={17} />
          دیدن سازگاری نمادین
        </button>
        <p className="mt-3 text-[11px] leading-6 text-muted">
          سازگاری بر پایه‌ی عناصر چهارگانه (آتش، خاک، باد، آب) و یک الگوی ثابت محاسبه می‌شود. این نتیجه سرگرم‌کننده
          است و برای شناخت واقعی افراد، گفت‌وگو و تجربه‌ی مشترک مهم‌تر است.
        </p>
      </aside>

      <section aria-live="polite" className="min-w-0">
        {!result || !a || !b ? (
          <div className="card-dark p-8 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gold/15 text-3xl">✨</div>
            <h2 className="mt-4 text-xl font-extrabold text-gold-light">سازگاری برج‌ها</h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-cream/65">
              هر برج یکی از چهار عنصر آتش، خاک، باد و آب را دارد. هم‌عنصری‌ها زبان مشترک بیشتری دارند و عناصر مکمل
              یکدیگر را کامل می‌کنند. نتیجه را برای گفت‌وگو و شناخت بهتر ببین.
            </p>
          </div>
        ) : (
          <div className="card p-6 md:p-8 animate-fade-up">
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <div
                className="relative flex h-36 w-36 shrink-0 items-center justify-center rounded-full"
                style={{ background: `conic-gradient(#d6b36a ${result.score * 3.6}deg, rgba(16,24,43,0.08) 0deg)` }}
                role="img"
                aria-label={`امتیاز هماهنگی نمادین ${toFa(result.score)} از ۱۰۰`}
              >
                <div className="flex h-[118px] w-[118px] flex-col items-center justify-center rounded-full bg-white">
                  <span className="text-3xl font-extrabold text-navy">{toFa(result.score)}</span>
                  <span className="text-[11px] text-muted">از ۱۰۰</span>
                </div>
              </div>
              <div className="text-center sm:text-right">
                <span className="chip">هماهنگی نمادین • {result.label}</span>
                <h2 className="mt-2 text-2xl font-extrabold text-navy">
                  {a.glyph} {a.name} <span className="text-gold">و</span> {b.glyph} {b.name}
                </h2>
                <div className="mt-2 flex flex-wrap justify-center sm:justify-start gap-2 text-xs">
                  <span className="chip">عنصر {a.name}: {a.element}</span>
                  <span className="chip">عنصر {b.name}: {b.element}</span>
                </div>
              </div>
            </div>
            <p className="mt-5 text-sm leading-8 text-ink/80">{result.text}</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {[a, b].map((s) => (
                <div key={s.slug} className="rounded-2xl border border-navy/8 bg-cream/60 p-4">
                  <h3 className="text-sm font-extrabold text-navy">
                    {s.symbol} {s.name} — {s.element} • {s.quality}
                  </h3>
                  <p className="mt-1.5 text-xs leading-7 text-ink/75">{s.description}</p>
                  <Link href={`/astrology/${s.slug}`} className="mt-2 inline-block text-xs font-semibold text-gold hover:text-navy">
                    طالع کامل {s.name} ←
                  </Link>
                </div>
              ))}
            </div>
            <div className="mt-5">
              <ResultActions
                text={`سازگاری نمادین ${a.name} و ${b.name}: ${toFa(result.score)} از ۱۰۰ (${result.label}) — فالگیر FALGIR`}
                saved
              />
            </div>
            <p className="mt-3 text-[11px] leading-6 text-muted">
              این امتیاز یک سرگرمی نمادین است و رابطه‌ی واقعی را تعیین نمی‌کند.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
