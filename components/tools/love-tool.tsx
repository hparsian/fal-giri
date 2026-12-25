"use client";

import { useState } from "react";
import { Heart, Sparkles } from "lucide-react";
import { nameNumerology } from "@/lib/numerology";
import { saveHistoryItem } from "@/lib/history";
import { hashString, mulberry32, normalizeFa, toFa } from "@/lib/utils";
import { ResultActions } from "@/components/tools/result-actions";

const STRENGTHS = [
  "شما دو نفر مکمل یکدیگرید: جایی که یکی محتاط است، دیگری جسورتر می‌شود.",
  "زبان مشترکی از مهربانی و شوخی دارید که فضای رابطه را گرم نگه می‌دارد.",
  "احترام به تفاوت‌ها در این رابطه نقش مهمی دارد و می‌تواند آن را عمیق‌تر کند.",
  "توانایی گوش دادن و همدلی، امتیاز مهم این پیوند نمادین است.",
  "شما یکدیگر را به رشد و تجربه‌های تازه تشویق می‌کنید.",
  "وفاداری و پشتکار دو طرف، پایه‌ی خوبی برای رابطه‌ای سالم است.",
];

const CARES = [
  "گاهی سوءتفاهم‌ها کوچک‌اند؛ قبل از قضاوت، مستقیم و آرام بپرس.",
  "برای تصمیم‌های مشترک، هر دو طرف باید فرصت صحبت داشته باشند.",
  "خواسته‌ها را به‌جای اشاره، با جمله‌های روشن و محترمانه بیان کنید.",
  "فضای شخصی یکدیگر را محترم بشمارید؛ نزدیکی با احترام به استقلال، عمیق‌تر می‌شود.",
  "در روزهای دشوار، به‌جای سرزنش، دنبال راه‌حل مشترک باشید.",
  "از دلخوری‌هایی که گذشتند، درس بگیرید و آن‌ها را به پرونده‌ی داوری تبدیل نکنید.",
];

const ADVICES = [
  "یک گفت‌وگوی بی‌تلفن و بی‌عجله درباره‌ی آرزوهایتان ترتیب بدهید.",
  "یک قرار کوچک و ساده بگذارید و از لحظه‌ی هم بودن لذت ببرید.",
  "سه چیزی را که در طرف مقابل قدردانش هستید، برایش بگویید.",
  "به یک تصمیم مشترک فکر کنید و اولویت‌هایتان را با هم بنویسید.",
  "برای این هفته یک کارت کوچک یا یادداشت محبت‌آمیز در نظر بگیرید.",
];

function band(score: number): { label: string; text: string } {
  if (score >= 88) {
    return {
      label: "بسیار هماهنگ",
      text: "در این خوانش نمادین، نام‌ها شبیه هم‌آهنگ‌اند و پیوندی پر از همدلی و همراهی تصویر می‌شود. با این حال، کیفیت واقعی رابطه به گفت‌وگو و رفتار روزمره‌ی شما بستگی دارد.",
    };
  }
  if (score >= 75) {
    return {
      label: "هماهنگ",
      text: "نشانه‌هایی از همراهی و درک متقابل در این خوانش دیده می‌شود. تفاوت‌های کوچک را می‌توان با گفت‌وگوی صادقانه به نقطه‌ی قوت تبدیل کرد.",
    };
  }
  if (score >= 60) {
    return {
      label: "در حال رشد",
      text: "این ترکیب نمادین از رابطه‌ای می‌گوید که ظرفیت رشد دارد، اما به صبر و گفت‌وگو نیازمند است. شناخت بیشتر یکدیگر می‌تواند این پیوند را استوارتر کند.",
    };
  }
  return {
    label: "نیازمند گفت‌وگو",
    text: "در این خوانش، تفاوت‌ها پررنگ‌تر دیده می‌شوند. این به معنی رابطه‌ی ناممکن نیست؛ فقط یادآوری می‌کند که صبر، شفافیت و احترام به تفاوت‌ها اهمیت بیشتری دارد.",
  };
}

export function LoveTool() {
  const [nameA, setNameA] = useState("");
  const [nameB, setNameB] = useState("");
  const [error, setError] = useState("");
  const [result, setResult] = useState<{
    a: string;
    b: string;
    score: number;
    band: { label: string; text: string };
    strength: string;
    care: string;
    advice: string;
    numA: number;
    numB: number;
  } | null>(null);
  const [saved, setSaved] = useState(false);

  function generate() {
    const a = nameA.trim();
    const b = nameB.trim();
    if (a.length < 2 || b.length < 2) {
      setError("نام هر دو نفر را کامل وارد کن (حداقل دو حرف).");
      return;
    }
    setError("");
    const na = nameNumerology(a);
    const nb = nameNumerology(b);
    const seed = hashString(`${normalizeFa(a)}|${normalizeFa(b)}`);
    const rng = mulberry32(seed);
    const base = 52 + (rng() * 42);
    const bonus = (na.reduced === nb.reduced ? 5 : 0) + (na.reduced + nb.reduced) % 3;
    const score = Math.max(45, Math.min(96, Math.round(base + bonus)));
    const pick = (pool: string[]) => pool[Math.floor(rng() * pool.length)];
    const next = {
      a,
      b,
      score,
      band: band(score),
      strength: pick(STRENGTHS),
      care: pick(CARES),
      advice: pick(ADVICES),
      numA: na.reduced,
      numB: nb.reduced,
    };
    setResult(next);
    setSaved(true);
    saveHistoryItem({
      kind: "love",
      title: `فال عشق — ${a} و ${b}`,
      summary: `نتیجه‌ی نمادین: ${toFa(score)} از ۱۰۰ — ${next.band.label}`,
    });
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[340px_1fr]">
      <aside className="card p-5 h-fit">
        <h2 className="text-base font-extrabold text-navy flex items-center gap-2">
          <Heart size={17} className="text-gold" />
          دو نام را وارد کن
        </h2>
        <label htmlFor="love-a" className="mt-4 block text-sm font-bold text-navy">
          نام تو
        </label>
        <input
          id="love-a"
          value={nameA}
          onChange={(e) => setNameA(e.target.value.slice(0, 40))}
          placeholder="مثلاً: سارا"
          className="field mt-2"
        />
        <label htmlFor="love-b" className="mt-4 block text-sm font-bold text-navy">
          نام طرف مقابل
        </label>
        <input
          id="love-b"
          value={nameB}
          onChange={(e) => setNameB(e.target.value.slice(0, 40))}
          placeholder="مثلاً: امیر"
          className="field mt-2"
        />
        {error && (
          <p role="alert" className="mt-3 rounded-xl bg-rose-50 px-3 py-2 text-xs text-rose-700 border border-rose-200">
            {error}
          </p>
        )}
        <button type="button" onClick={generate} className="btn-gold w-full mt-4 !py-3">
          <Sparkles size={17} />
          دیدن سازگاری نمادین
        </button>
        <p className="mt-3 text-[11px] leading-6 text-muted">
          این ابزار فقط از حروف نام‌ها برای ساختن یک نتیجه‌ی سرگرم‌کننده استفاده می‌کند. هیچ اطلاعات واقعی
          درباره‌ی احساسات یا زندگی خصوصی افراد در اختیار آن نیست.
        </p>
      </aside>

      <section aria-live="polite" className="min-w-0">
        {!result ? (
          <div className="card-dark p-8 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gold/15 text-3xl">💞</div>
            <h2 className="mt-4 text-xl font-extrabold text-gold-light">یک بازی سرگرم‌کننده برای دو نام</h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-cream/65">
              فال عشق فالگیر، سازگاری نمادین دو نام را بر پایه‌ی عددشناسی حروف و یک الگوی ثابت محاسبه می‌کند.
              نتیجه فقط برای خنده، گفت‌وگو و لحظه‌ای تأمل است و نمی‌تواند احساسات واقعی کسی را پیش‌بینی کند.
            </p>
          </div>
        ) : (
          <div className="card p-6 md:p-8 animate-fade-up">
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <div
                className="relative flex h-36 w-36 shrink-0 items-center justify-center rounded-full"
                style={{
                  background: `conic-gradient(#d6b36a ${result.score * 3.6}deg, rgba(16,24,43,0.08) 0deg)`,
                }}
                role="img"
                aria-label={`امتیاز نمادین ${toFa(result.score)} از ۱۰۰`}
              >
                <div className="flex h-[118px] w-[118px] flex-col items-center justify-center rounded-full bg-white">
                  <span className="text-3xl font-extrabold text-navy">{toFa(result.score)}</span>
                  <span className="text-[11px] text-muted">از ۱۰۰</span>
                </div>
              </div>
              <div className="text-center sm:text-right">
                <span className="chip">خوانش نمادین</span>
                <h2 className="mt-2 text-2xl font-extrabold text-navy">
                  {result.a} <span className="text-gold">و</span> {result.b}
                </h2>
                <p className="mt-1 text-sm font-bold text-gold">{result.band.label}</p>
                <p className="mt-2 text-xs text-muted">
                  عدد نام {result.a}: {toFa(result.numA)} • عدد نام {result.b}: {toFa(result.numB)}
                </p>
              </div>
            </div>

            <p className="mt-6 text-sm leading-8 text-ink/80">{result.band.text}</p>

            <div className="mt-5 grid gap-4 md:grid-cols-3">
              <div className="rounded-2xl border border-gold/30 bg-gold/8 p-4">
                <h3 className="text-xs font-extrabold text-navy">نقطه‌ی قوت نمادین</h3>
                <p className="mt-1.5 text-sm leading-7 text-ink/80">{result.strength}</p>
              </div>
              <div className="rounded-2xl border border-navy/10 bg-cream/70 p-4">
                <h3 className="text-xs font-extrabold text-navy">نکته‌ی توجه</h3>
                <p className="mt-1.5 text-sm leading-7 text-ink/80">{result.care}</p>
              </div>
              <div className="rounded-2xl border border-navy/10 bg-cream/70 p-4">
                <h3 className="text-xs font-extrabold text-navy">یک پیشنهاد</h3>
                <p className="mt-1.5 text-sm leading-7 text-ink/80">{result.advice}</p>
              </div>
            </div>

            <div className="mt-6">
              <ResultActions
                text={`فال عشق ${result.a} و ${result.b}: امتیاز نمادین ${toFa(result.score)} از ۱۰۰ (${result.band.label}) — فالگیر FALGIR`}
                saved={saved}
              />
            </div>
            <p className="mt-3 text-[11px] leading-6 text-muted">
              یادآوری: این نتیجه سرگرمی است و هیچ فالی نمی‌تواند احساسات واقعی افراد را بخواند یا آینده‌ی رابطه را
              تعیین کند. برای رابطه‌ی سالم، گفت‌وگوی صادقانه و احترام متقابل مهم‌ترین است.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
