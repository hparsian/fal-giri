"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { RotateCcw, Shuffle, Sparkles } from "lucide-react";
import { tarotCards, type TarotCard } from "@/lib/data/tarot";
import { saveHistoryItem, type HistoryKind } from "@/lib/history";
import { randomSeed, shuffled, toFa } from "@/lib/utils";
import { ResultActions } from "@/components/tools/result-actions";

type SpreadKey = "single" | "three" | "ppf" | "love" | "career" | "finance";

const SPREADS: {
  key: SpreadKey;
  title: string;
  desc: string;
  positions: string[];
  aspect?: "love" | "career" | "finance";
  intro: string;
  closing: string[];
}[] = [
  {
    key: "single",
    title: "تک‌کارتی",
    desc: "یک کارت برای پیام اصلی امروز",
    positions: ["پیام اصلی"],
    intro: "یک کارت برای روشن کردن پیام اصلی وضعیت فعلی تو کشیده شد.",
    closing: [
      "این کارت را به‌عنوان یک آینه ببین: کدام بخش از آن بیشتر به وضعیت امروزت نزدیک است؟",
      "پیام این کارت را با یک اقدام کوچک و واقعی در روزت پیوند بده.",
    ],
  },
  {
    key: "three",
    title: "سه‌کارتی",
    desc: "نگاه کلی به یک موقعیت از سه زاویه",
    positions: ["وضعیت فعلی", "مانع یا نکته‌ی کلیدی", "مسیر پیش رو"],
    intro: "سه کارت، سه زاویه از یک موقعیت را نشان می‌دهند: کجا هستی، چه چیزی مهم است و کدام مسیر پیش رویت قرار دارد.",
    closing: [
      "میان سه کارت دنبال یک خط مشترک بگرد؛ همان خط، پیام اصلی این چیدمان است.",
      "تفسیر ترکیبی را به‌عنوان پیشنهادی برای تأمل ببین، نه حکم قطعی.",
    ],
  },
  {
    key: "ppf",
    title: "گذشته، حال، آینده",
    desc: "روند یک موضوع در زمان",
    positions: ["گذشته", "حال", "آینده"],
    intro: "این چیدمان مسیر یک موضوع را از گذشته تا حال و سپس افق پیش رو نشان می‌دهد.",
    closing: [
      "گذشته توضیح می‌دهد چرا اینجا هستی؛ حال نشان می‌دهد اکنون چه در اختیاری و آینده فقط یک احتمال است، نه قطعیت.",
      "اگر کارت آینده امیدبخش است، با عمل واقعی آن را بساز؛ اگر مبهم است، با احتیاط و آگاهی پیش برو.",
    ],
  },
  {
    key: "love",
    title: "فال عشق",
    desc: "سه کارت برای نگاه به یک رابطه",
    positions: ["حس تو", "حس طرف مقابل (نمادین)", "مسیر رابطه"],
    aspect: "love",
    intro: "این چیدمان برای تأمل در یک رابطه طراحی شده است. کارت‌ها احساسات واقعی کسی را نمی‌خوانند؛ فقط روایتی نمادین برای گفت‌وگو می‌سازند.",
    closing: [
      "هیچ کارتی جای صحبت صادقانه با طرف مقابل را نمی‌گیرد؛ اگر پرسشی داری، مستقیم و محترمانه بپرس.",
      "برای رابطه‌ی سالم، به رفتار واقعی و گفت‌وگوی دوطرفه تکیه کن، نه به فال.",
    ],
  },
  {
    key: "career",
    title: "فال شغلی",
    desc: "سه کارت برای مسیر کار و تحصیل",
    positions: ["وضعیت فعلی", "نقطه‌ی قوت یا مانع", "قدم بعدی"],
    aspect: "career",
    intro: "این چیدمان برای تأمل در مسیر کار، تحصیل یا پروژه‌ی تو طراحی شده است.",
    closing: [
      "به‌جای انتظار برای اتفاق بزرگ، کوچک‌ترین کار مشخصی را که این کارت‌ها یادآور می‌شوند امروز شروع کن.",
      "مسیر شغلی با تصمیم‌های آگاهانه و یادگیری پیوسته ساخته می‌شود.",
    ],
  },
  {
    key: "finance",
    title: "فال مالی",
    desc: "سه کارت برای نگاه به امور مالی",
    positions: ["وضعیت فعلی", "نکته‌ی مهم", "مسیر پیشنهادی"],
    aspect: "finance",
    intro: "این چیدمان برای تأمل در وضعیت مالی و نگرش تو به منابع طراحی شده است.",
    closing: [
      "برای تصمیم‌های مالی مهم با فرد متخصص و آگاه مشورت کن؛ فال جایگزین مشاوره‌ی مالی نیست.",
      "بودجه‌بندی ساده و پس‌انداز پیوسته، از هر پیش‌بینی قوی‌تر است.",
    ],
  },
];

type DrawnCard = { id: number; reversed: boolean };

const HISTORY_KINDS: Record<SpreadKey, HistoryKind> = {
  single: "tarot",
  three: "tarot",
  ppf: "tarot",
  love: "love",
  career: "tarot",
  finance: "tarot",
};

function encodeCards(cards: DrawnCard[]): string {
  return cards.map((c) => `${c.id}${c.reversed ? "r" : "u"}`).join(",");
}

function decodeCards(raw: string): DrawnCard[] | null {
  if (!raw) return null;
  const parts = raw.split(",");
  const cards: DrawnCard[] = [];
  for (const p of parts) {
    const m = /^(\d+)([ru])$/.exec(p.trim());
    if (!m) return null;
    const id = Number(m[1]);
    if (id < 0 || id >= 22) return null;
    cards.push({ id, reversed: m[2] === "r" });
  }
  return cards.length > 0 ? cards.slice(0, 3) : null;
}

export function TarotTool() {
  const [spreadKey, setSpreadKey] = useState<SpreadKey>("three");
  const [intent, setIntent] = useState("");
  const [cards, setCards] = useState<DrawnCard[] | null>(null);
  const [drawing, setDrawing] = useState(false);
  const [saved, setSaved] = useState(false);

  const spread = useMemo(() => SPREADS.find((s) => s.key === spreadKey)!, [spreadKey]);

  const generate = useCallback(
    (key: SpreadKey, nextIntent: string, source: "random" | "history") => {
      const sp = SPREADS.find((s) => s.key === key)!;
      setDrawing(true);
      setSaved(false);
      const rng = seededFrom(randomSeed());
      const deck = shuffled(tarotCards, rng).slice(0, sp.positions.length);
      const drawn: DrawnCard[] = deck.map((c) => ({ id: c.id, reversed: rng() < 0.3 }));
      window.setTimeout(
        () => {
          setCards(drawn);
          setDrawing(false);
          const url = `?spread=${key}&cards=${encodeCards(drawn)}`;
          window.history.replaceState(null, "", url);
          if (source === "random") {
            const title = `فال تاروت — ${sp.title}`;
            const names = drawn
              .map((d, i) => `${sp.positions[i]}: ${cardOf(d).name}${d.reversed ? " (معکوس)" : ""}`)
              .join(" | ");
            saveHistoryItem({
              kind: HISTORY_KINDS[key],
              title,
              summary: (nextIntent ? `نیت: ${nextIntent} — ` : "") + names,
            });
            setSaved(true);
          }
        },
        key === "single" ? 700 : 1100
      );
    },
    []
  );

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const sp = params.get("spread") as SpreadKey | null;
    const raw = params.get("cards");
    if (sp && SPREADS.some((s) => s.key === sp) && raw) {
      const decoded = decodeCards(raw);
      if (decoded) {
        setSpreadKey(sp);
        setCards(decoded);
        const intentParam = params.get("intent");
        if (intentParam) setIntent(intentParam.slice(0, 200));
      }
    }
  }, []);

  function cardOf(d: DrawnCard): TarotCard {
    return tarotCards.find((c) => c.id === d.id)!;
  }

  function startDraw() {
    if (drawing) return;
    setCards(null);
    generate(spreadKey, intent.trim(), "random");
  }

  function reset() {
    setCards(null);
    setSaved(false);
    window.history.replaceState(null, "", window.location.pathname);
  }

  const sharePath = cards ? `/fortune/tarot?spread=${spreadKey}&cards=${encodeCards(cards)}` : "/fortune/tarot";

  return (
    <div className="grid gap-6 lg:grid-cols-[340px_1fr]">
      <aside className="card p-5 h-fit lg:sticky lg:top-24">
        <h2 className="text-base font-extrabold text-navy flex items-center gap-2">
          <Sparkles size={17} className="text-gold" />
          گام اول: چیدمان را انتخاب کن
        </h2>
        <div className="mt-4 grid grid-cols-2 gap-2">
          {SPREADS.map((s) => (
            <button
              key={s.key}
              type="button"
              onClick={() => {
                setSpreadKey(s.key);
                setCards(null);
                setSaved(false);
                window.history.replaceState(null, "", window.location.pathname);
              }}
              className={`rounded-xl border px-3 py-2.5 text-right transition ${
                spreadKey === s.key
                  ? "border-gold bg-gold/10 text-navy"
                  : "border-navy/10 bg-white text-ink/75 hover:border-gold/50"
              }`}
            >
              <span className="block text-sm font-bold">{s.title}</span>
              <span className="block text-[11px] text-muted mt-0.5 leading-5">{s.desc}</span>
            </button>
          ))}
        </div>

        <label className="mt-5 block text-sm font-bold text-navy" htmlFor="tarot-intent">
          گام دوم: نیتت را بنویس <span className="font-normal text-muted">(اختیاری)</span>
        </label>
        <textarea
          id="tarot-intent"
          value={intent}
          onChange={(e) => setIntent(e.target.value.slice(0, 200))}
          rows={2}
          placeholder="مثلاً: درباره‌ی مسیر شغلی‌ام…"
          className="field mt-2 resize-none text-sm"
        />
        <p className="mt-1.5 text-[11px] text-muted leading-5">
          نیت تو فقط روی همین دستگاه ذخیره می‌شود و ذخیره‌ی سرور ندارد.
        </p>

        <button type="button" onClick={startDraw} disabled={drawing} className="btn-gold w-full mt-4 !py-3">
          {drawing ? (
            <>
              <Shuffle size={17} className="animate-spin" />
              کارت‌ها در حال بُر خوردن…
            </>
          ) : (
            <>
              <Shuffle size={17} />
              {cards ? "کشیدن دوباره" : `کشیدن ${toFa(spread.positions.length)} کارت`}
            </>
          )}
        </button>
        {cards && !drawing && (
          <button type="button" onClick={reset} className="btn-outline w-full mt-2 !py-2.5 text-sm">
            <RotateCcw size={15} />
            پاک کردن نتیجه
          </button>
        )}
      </aside>

      <section aria-live="polite" className="min-w-0">
        {!cards && !drawing && (
          <div className="card-dark p-8 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gold/15 text-3xl">🔮</div>
            <h2 className="mt-4 text-xl font-extrabold text-gold-light">آماده‌ای کارت‌ها را ببینی؟</h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-cream/65">
              چیدمان «{spread.title}» را انتخاب کرده‌ای. نیتت را در دل نگه دار و دکمه‌ی کشیدن کارت را بزن.
              کارت‌ها به‌صورت تصادفی از میان ۲۲ کارت بزرگ (Major Arcana) انتخاب می‌شوند.
            </p>
          </div>
        )}

        {drawing && (
          <div className="card-dark p-10 text-center">
            <div className="flex items-center justify-center gap-3">
              {spread.positions.map((_, i) => (
                <div
                  key={i}
                  className="h-28 w-20 rounded-xl border border-gold/40 bg-gradient-to-br from-navy-3 to-navy animate-pulse-soft"
                  style={{ animationDelay: `${i * 0.15}s` }}
                />
              ))}
            </div>
            <p className="mt-5 text-sm text-cream/70">در حال بُر زدن و کشیدن کارت‌ها…</p>
          </div>
        )}

        {cards && !drawing && (
          <div className="space-y-5 animate-fade-up">
            {intent.trim() && (
              <div className="rounded-2xl border border-gold/30 bg-gold/8 px-4 py-3 text-sm text-ink/80">
                <span className="font-bold text-navy">نیت تو:</span> {intent.trim()}
              </div>
            )}

            <div className={`grid gap-4 ${cards.length === 1 ? "max-w-[280px] mx-auto" : "sm:grid-cols-3"}`}>
              {cards.map((d, i) => {
                const card = cardOf(d);
                return (
                  <article key={`${d.id}-${i}`} className="animate-flip-in" style={{ animationDelay: `${i * 0.12}s` }}>
                    <div
                      className="relative overflow-hidden rounded-2xl border border-gold/50 bg-gradient-to-br from-navy-2 via-navy to-[#0c1322] p-5 text-cream shadow-[0_18px_40px_-18px_rgba(16,24,43,0.6)]"
                      style={{ transform: d.reversed ? "none" : "none" }}
                    >
                      <div className="stars-bg absolute inset-0 opacity-60" aria-hidden="true" />
                      <div className="relative">
                        <div className="flex items-center justify-between text-[11px] text-gold/80">
                          <span>کارت {toFa(i + 1)}</span>
                          <span>{spread.positions[i]}</span>
                        </div>
                        <div
                          className={`my-5 flex h-28 items-center justify-center text-6xl ${d.reversed ? "rotate-180" : ""}`}
                          aria-hidden="true"
                        >
                          {card.glyph}
                        </div>
                        <div className="text-center">
                          <h3 className="text-lg font-extrabold text-gold-light">{card.name}</h3>
                          <p className="text-[11px] tracking-wide text-cream/50">{card.nameEn}</p>
                          <span
                            className={`mt-2 inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                              d.reversed ? "bg-rose-400/15 text-rose-200" : "bg-emerald-400/15 text-emerald-200"
                            }`}
                          >
                            {d.reversed ? "معکوس" : "روبه‌رو"}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="mt-3 rounded-2xl bg-white p-3.5 text-sm leading-7 text-ink/80 border border-navy/8">
                      <p className="font-semibold text-navy text-xs mb-1">
                        {d.reversed ? "معنای معکوس" : "معنای کارت"}
                      </p>
                      {d.reversed ? card.reversed : card.upright}.
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="card p-5 md:p-6">
              <h2 className="text-lg font-extrabold text-navy">تفسیر {spread.title}</h2>
              <p className="mt-2 text-sm leading-8 text-ink/75">{spread.intro}</p>
              <ul className="mt-4 space-y-3">
                {cards.map((d, i) => {
                  const card = cardOf(d);
                  const aspectText = spread.aspect ? card[spread.aspect] : null;
                  return (
                    <li key={`${d.id}-meaning-${i}`} className="rounded-xl bg-cream/70 border border-navy/5 p-3.5 text-sm leading-7 text-ink/80">
                      <strong className="text-navy">
                        {spread.positions[i]} — {card.name}:
                      </strong>{" "}
                      {d.reversed ? card.reversed : card.upright}.{aspectText ? ` ${aspectText}` : ""}
                    </li>
                  );
                })}
              </ul>

              <div className="mt-5 rounded-xl border border-gold/35 bg-gold/8 p-4">
                <h3 className="text-sm font-extrabold text-navy">جمع‌بندی نمادین</h3>
                {cards.length === 1 ? (
                  <p className="mt-1.5 text-sm leading-8 text-ink/80">{spread.closing[0]}</p>
                ) : (
                  <p className="mt-1.5 text-sm leading-8 text-ink/80">
                    {cards.map((d, i) => `${spread.positions[i]}: ${cardOf(d).name}${d.reversed ? " معکوس" : ""}`).join(" • ")}.
                    {" "}
                    {spread.closing[cards.length % spread.closing.length]}
                  </p>
                )}
                <p className="mt-1.5 text-sm leading-8 text-ink/70">
                  {spread.closing[(cards.length + 1) % spread.closing.length]}
                </p>
              </div>

              <div className="mt-5 space-y-3">
                <ResultActions
                  text={`فال تاروت ${spread.title}: ${cards
                    .map((d, i) => `${spread.positions[i]} = ${cardOf(d).name}${d.reversed ? " (معکوس)" : ""}`)
                    .join("، ")} — فالگیر FALGIR`}
                  path={sharePath}
                  saved={saved}
                />
                <p className="text-[11px] leading-6 text-muted">
                  فال تاروت در فالگیر برای سرگرمی و تأمل است و پیش‌بینی قطعی آینده نیست.{" "}
                  <Link href="/fortune/tarot" className="text-gold hover:underline">
                    درباره‌ی این ابزار
                  </Link>
                </p>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

function seededFrom(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
