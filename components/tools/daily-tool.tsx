"use client";

import { useState } from "react";
import { CalendarDays, Sparkles, Star } from "lucide-react";
import { saveHistoryItem } from "@/lib/history";
import { faDate, hashString, mulberry32, tehranDate, toFa } from "@/lib/utils";
import { ResultActions } from "@/components/tools/result-actions";

const MESSAGES = [
  "امروز روز خوبی برای شروع یک کار کوچک اما مهم است؛ نگذار فکرهای بزرگ تو را از قدم اول دور کنند.",
  "انرژی امروزت بیشتر از آن است که فکر می‌کنی؛ فقط آن را میان کارهای پراکنده تقسیم نکن.",
  "یک گفت‌وگوی صادقانه امروز می‌تواند گره‌ای را که مدت‌ها بسته مانده باز کند.",
  "به جای عجله، یک نفس عمیق بکش و اولویت‌های واقعی امروزت را روی کاغذ بیاور.",
  "به نشانه‌های کوچک اطرافت توجه کن؛ گاهی بهترین ایده‌ها در ساده‌ترین لحظه‌ها پیدا می‌شوند.",
  "امروز لحظه‌ای برای قدردانی از چیزی که داری کنار بگذار؛ همین قدردانی حال دلت را عوض می‌کند.",
  "به خودت مهربان‌تر باش؛ تو در حال تلاشی و پیشرفت‌های کوچک هم ارزش دیدن دارند.",
  "روزی مناسب برای مرتب کردن فضای اطرافت است؛ ذهن با نظم بیرونی آرام‌تر می‌شود.",
  "اگر تردیدی داری، با کسی که تجربه‌اش را داری مشورت کن؛ تنهایی تصمیم گرفتن لازم نیست.",
  "لبخند امروز تو می‌تواند حال یک نفر دیگر را هم بهتر کند.",
  "امروز یک عادت کوچک را که به تو انرژی می‌دهد انتخاب کن و فقط یک بار انجامش بده.",
  "پیشرفت امروز لازم نیست بزرگ باشد؛ فقط باید واقعی باشد.",
];

const ACTIONS = [
  "سه دقیقه پیاده‌روی کوتاه در هوای آزاد",
  "نوشتن سه چیزی که بابتشان سپاسگزار هستی",
  "تماس کوتاه با کسی که مدتی است ندیده‌ای",
  "مرتب کردن یک گوشه‌ی کوچک از میز کارت",
  "انجام دادن یک کار دو دقیقه‌ای که عقب انداخته‌ای",
  "نوشتن یک جمله درباره‌ی هدف امروزت و چسباندن آن جایی که می‌بینی",
  "خوردن یک لیوان آب و کشیدن چند نفس عمیق",
  "گوش دادن به یک آهنگ آرام بدون گوشی در دست",
];

const CARES = [
  "امروز کمتر قضاوت کن؛ هم درباره‌ی دیگران و هم درباره‌ی خودت.",
  "قبل از پاسخ دادن به پیامی که حالت را بد می‌کند، کمی صبر کن.",
  "اگر خسته‌ای، استراحت را به تأخیر نینداز؛ خستگی تصمیم‌ها را سخت‌تر می‌کند.",
  "قولی که به خودت داده‌ای را جدی بگیر، حتی اگر کوچک باشد.",
  "از مقایسه‌ی روزت با دیگران در شبکه‌های اجتماعی دست بردار.",
  "امروز به یک عادت خرج‌کردن کوچک نه بگو و آن مبلغ را کنار بگذار.",
];

const COLORS = ["فیروزه‌ای", "طلایی", "سبز", "آبی", "بنفش", "نارنجی", "صورتی", "سفید", "قرمز", "نقره‌ای"];
const TONES = ["آرام", "امیدوار", "پرانرژی", "درون‌نگر", "خلاق", "صمیمی"];

export function DailyTool() {
  const [name, setName] = useState("");
  const [result, setResult] = useState<{
    date: string;
    dateLabel: string;
    message: string;
    action: string;
    care: string;
    tone: string;
    color: string;
    number: number;
    energy: number;
    key: string;
  } | null>(null);
  const [saved, setSaved] = useState(false);

  function generate() {
    const date = tehranDate();
    const key = `${date}|${name.trim()}`;
    const rng = mulberry32(hashString(key));
    const pick = (pool: string[]) => pool[Math.floor(rng() * pool.length)];
    const next = {
      date,
      dateLabel: faDate(),
      message: pick(MESSAGES),
      action: pick(ACTIONS),
      care: pick(CARES),
      tone: pick(TONES),
      color: pick(COLORS),
      number: 1 + Math.floor(rng() * 9),
      energy: 2 + Math.floor(rng() * 4),
      key,
    };
    setResult(next);
    setSaved(true);
    saveHistoryItem({
      kind: "daily",
      title: `فال روزانه${name.trim() ? ` — ${name.trim()}` : ""}`,
      summary: next.message,
    });
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[340px_1fr]">
      <aside className="card p-5 h-fit">
        <h2 className="text-base font-extrabold text-navy flex items-center gap-2">
          <CalendarDays size={17} className="text-gold" />
          فال امروزت را بگیر
        </h2>
        <p className="mt-2 text-xs leading-6 text-muted">
          فال روزانه‌ی فالگیر برای هر روز و هر نام، پیامی یکتا و تکرارناپذیر می‌سازد. نامت را بنویس تا پیام
          امروزت را ببینی؛ بدون نام هم کار می‌کند.
        </p>
        <label htmlFor="daily-name" className="mt-4 block text-sm font-bold text-navy">
          نام یا نام مستعار <span className="font-normal text-muted">(اختیاری)</span>
        </label>
        <input
          id="daily-name"
          value={name}
          onChange={(e) => setName(e.target.value.slice(0, 40))}
          placeholder="مثلاً: سارا"
          className="field mt-2"
        />
        <button type="button" onClick={generate} className="btn-gold w-full mt-4 !py-3">
          <Sparkles size={17} />
          {result ? "دیدن پیام دوباره" : "گرفتن پیام امروز"}
        </button>
        <p className="mt-3 text-[11px] leading-6 text-muted">
          امروز به وقت تهران: {toFa(tehranDate())}
        </p>
      </aside>

      <section aria-live="polite" className="min-w-0">
        {!result ? (
          <div className="card-dark p-8 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gold/15 text-3xl">🌤️</div>
            <h2 className="mt-4 text-xl font-extrabold text-gold-light">امروز چه روزی است؟</h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-cream/65">
              هر روز یک پیام، یک اقدام کوچک و یک نکته‌ی مراقبت برایت آماده می‌شود. فال روزانه یک سرگرمی برای
              شروع آگاهانه‌ی روز است، نه پیش‌بینی قطعی رویدادها.
            </p>
          </div>
        ) : (
          <div className="card p-6 md:p-8 animate-fade-up">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="chip">
                <CalendarDays size={13} />
                {result.dateLabel}
              </span>
              <span className="chip">حال‌وهوای نمادین: {result.tone}</span>
            </div>

            <div className="mt-5 flex items-center gap-1 text-gold" aria-label={`انرژی امروز ${toFa(result.energy)} از ۵`}>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={18} fill={i < result.energy ? "currentColor" : "none"} strokeWidth={1.4} />
              ))}
              <span className="text-xs text-muted mr-2">انرژی نمادین امروز: {toFa(result.energy)} از ۵</span>
            </div>

            <h2 className="mt-4 text-xl md:text-2xl font-extrabold leading-relaxed text-navy">
              {name.trim() ? `${name.trim()} عزیز، ` : ""}
              {result.message}
            </h2>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <div className="rounded-2xl border border-gold/30 bg-gold/8 p-4">
                <h3 className="text-xs font-extrabold text-navy">اقدام کوچک امروز</h3>
                <p className="mt-1.5 text-sm leading-7 text-ink/80">{result.action}</p>
              </div>
              <div className="rounded-2xl border border-navy/10 bg-cream/70 p-4">
                <h3 className="text-xs font-extrabold text-navy">یک نکته‌ی مراقبت</h3>
                <p className="mt-1.5 text-sm leading-7 text-ink/80">{result.care}</p>
              </div>
              <div className="rounded-2xl border border-navy/10 bg-cream/70 p-4">
                <h3 className="text-xs font-extrabold text-navy">نمادهای امروز</h3>
                <p className="mt-1.5 text-sm leading-7 text-ink/80">
                  عدد نمادین: <strong className="text-navy">{toFa(result.number)}</strong>
                  <br />
                  رنگ پیشنهادی: <strong className="text-navy">{result.color}</strong>
                </p>
              </div>
            </div>

            <div className="mt-6">
              <ResultActions
                text={`فال روزانه: ${result.message} — فالگیر FALGIR`}
                saved={saved}
              />
            </div>
            <p className="mt-3 text-[11px] leading-6 text-muted">
              فال روزانه برای سرگرمی و شروع آگاهانه‌ی روز است و پیش‌بینی قطعی آینده نیست.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
