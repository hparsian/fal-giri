"use client";

import { useEffect, useState } from "react";
import { CalendarDays, Star } from "lucide-react";
import { buildFortune, formatStars, type FortuneReading } from "@/lib/astrology";
import type { ZodiacSign } from "@/lib/data/astrology";
import { faDate, tehranDate, toFa } from "@/lib/utils";

type Period = "daily" | "weekly" | "monthly";

const PERIODS: { key: Period; label: string }[] = [
  { key: "daily", label: "امروز" },
  { key: "weekly", label: "این هفته" },
  { key: "monthly", label: "این ماه" },
];

export function SignFortune({ sign }: { sign: ZodiacSign }) {
  const [period, setPeriod] = useState<Period>("daily");
  const [reading, setReading] = useState<FortuneReading | null>(null);
  const [dateLabel, setDateLabel] = useState("");

  useEffect(() => {
    const date = new Date();
    const key = tehranDate(date);
    setDateLabel(faDate(date));
    setReading(buildFortune(sign, period, key, faDate(date)));
  }, [sign, period]);

  return (
    <div className="card p-5 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-base font-extrabold text-navy flex items-center gap-2">
          <Star size={18} className="text-gold" />
          طالع‌بینی {sign.name}
        </h2>
        <div className="flex gap-1 rounded-xl bg-cream p-1" role="tablist" aria-label="دوره‌ی طالع">
          {PERIODS.map((p) => (
            <button
              key={p.key}
              type="button"
              role="tab"
              aria-selected={period === p.key}
              onClick={() => setPeriod(p.key)}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                period === p.key ? "bg-navy text-gold-light shadow" : "text-ink/70 hover:text-navy"
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {!reading ? (
        <div className="mt-5 space-y-3" aria-hidden="true">
          <div className="h-5 w-2/3 rounded bg-navy/8 animate-pulse-soft" />
          <div className="grid gap-3 sm:grid-cols-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-20 rounded-xl bg-navy/5 animate-pulse-soft" />
            ))}
          </div>
          <span className="sr-only">در حال محاسبه‌ی طالع…</span>
        </div>
      ) : (
        <div className="mt-5 animate-fade-up" aria-live="polite">
          <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
            <span className="chip">
              <CalendarDays size={13} />
              {period === "daily" ? dateLabel : period === "weekly" ? "هفت روز پیش رو" : "ماه پیش رو"}
            </span>
            <span className="chip">
              امتیاز کلی: {toFa(reading.overall)} از ۵ ({formatStars(reading.overall)})
            </span>
          </div>
          <h3 className="mt-3 text-lg font-extrabold leading-relaxed text-navy">{reading.headline}</h3>
          <p className="mt-1.5 text-xs leading-6 text-muted">
            این طالع بر پایه‌ی الگوریتم نمادین فالگیر و برای هر برج در هر روز به‌صورت ثابت تولید می‌شود. برای
            سرگرمی و تأمل است و پیش‌بینی واقعی نیست.
          </p>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {reading.aspects.map((a) => (
              <div key={a.label} className="rounded-2xl border border-navy/8 bg-cream/60 p-4">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-sm font-extrabold text-navy">{a.label}</h4>
                  <span className="text-gold text-xs tracking-tight" aria-label={`${toFa(a.score)} از ۵`}>
                    {formatStars(a.score)}
                  </span>
                </div>
                <p className="mt-1.5 text-sm leading-7 text-ink/75">{a.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-gold/30 bg-gold/8 p-3 text-center">
              <p className="text-[11px] text-muted">عدد خوش‌یمن</p>
              <p className="mt-0.5 text-xl font-extrabold text-navy">{toFa(reading.luckyNumber)}</p>
            </div>
            <div className="rounded-xl border border-gold/30 bg-gold/8 p-3 text-center">
              <p className="text-[11px] text-muted">رنگ پیشنهادی</p>
              <p className="mt-0.5 text-base font-extrabold text-navy">{reading.luckyColor}</p>
            </div>
            <div className="rounded-xl border border-gold/30 bg-gold/8 p-3 text-center">
              <p className="text-[11px] text-muted">روز خوش‌یمن برج</p>
              <p className="mt-0.5 text-base font-extrabold text-navy">{sign.luckyDay}</p>
            </div>
          </div>

          <div className="mt-4 rounded-2xl border border-navy/10 bg-white p-4">
            <h4 className="text-sm font-extrabold text-navy">پیشنهاد فالگیر</h4>
            <p className="mt-1 text-sm leading-8 text-ink/80">{reading.advice}</p>
          </div>
        </div>
      )}
    </div>
  );
}
