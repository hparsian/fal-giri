"use client";

import { useState } from "react";
import { Palette, Sparkles } from "lucide-react";
import { BIRTHSTONES, COLOR_SYMBOLS } from "@/lib/data/numerology";

export function BirthstoneTool() {
  const [monthIndex, setMonthIndex] = useState(1);
  const stone = BIRTHSTONES.find((b) => b.monthIndex === monthIndex) ?? BIRTHSTONES[0];

  return (
    <div className="grid gap-6 lg:grid-cols-[340px_1fr]">
      <aside className="card p-5 h-fit">
        <h2 className="text-base font-extrabold text-navy flex items-center gap-2">
          <Sparkles size={17} className="text-gold" />
          ماه تولدت را انتخاب کن
        </h2>
        <label htmlFor="birth-month" className="mt-4 block text-sm font-bold text-navy">
          ماه تولد (تقویم شمسی)
        </label>
        <select
          id="birth-month"
          value={monthIndex}
          onChange={(e) => setMonthIndex(Number(e.target.value))}
          className="field mt-2"
        >
          {BIRTHSTONES.map((b) => (
            <option key={b.monthIndex} value={b.monthIndex}>
              {b.month}
            </option>
          ))}
        </select>
        <p className="mt-3 text-[11px] leading-6 text-muted">
          سنگ‌های ماه تولد یک سنت فرهنگی و زیبایی‌شناختی‌اند. خواص جادویی یا درمانی آن‌ها از نظر علمی تأیید نشده و
          این ابزار برای سرگرمی و آشنایی با نمادهاست.
        </p>
      </aside>

      <section aria-live="polite" className="min-w-0">
        <div className="card p-6 md:p-8 animate-fade-up">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div
              className="flex h-32 w-32 shrink-0 items-center justify-center rounded-full border-4 border-white shadow-lg"
              style={{ background: `radial-gradient(circle at 35% 30%, #ffffffaa, transparent 45%), ${stone.color}` }}
              role="img"
              aria-label={`سنگ ${stone.stone}`}
            >
              <span className="text-4xl" aria-hidden="true">💎</span>
            </div>
            <div className="text-center sm:text-right">
              <span className="chip">ماه {stone.month}</span>
              <h2 className="mt-2 text-3xl font-extrabold text-navy">{stone.stone}</h2>
              <p className="mt-2 text-sm leading-7 text-ink/75">{stone.meaning}</p>
            </div>
          </div>
          <div className="divider-gold my-6" />
          <div className="grid gap-2 sm:grid-cols-3 md:grid-cols-4">
            {BIRTHSTONES.map((b) => (
              <button
                key={b.monthIndex}
                type="button"
                onClick={() => setMonthIndex(b.monthIndex)}
                className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-right text-xs transition ${
                  b.monthIndex === monthIndex
                    ? "border-gold bg-gold/10 text-navy font-bold"
                    : "border-navy/10 bg-white text-ink/70 hover:border-gold/50"
                }`}
              >
                <span className="h-4 w-4 rounded-full shrink-0 border border-black/10" style={{ background: b.color }} aria-hidden="true" />
                <span>
                  {b.month}
                  <span className="block text-[10px] text-muted font-normal">{b.stone}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export function ColorTool() {
  const [selected, setSelected] = useState(COLOR_SYMBOLS[0].name);
  const color = COLOR_SYMBOLS.find((c) => c.name === selected) ?? COLOR_SYMBOLS[0];

  return (
    <div className="grid gap-6 lg:grid-cols-[340px_1fr]">
      <aside className="card p-5 h-fit">
        <h2 className="text-base font-extrabold text-navy flex items-center gap-2">
          <Palette size={17} className="text-gold" />
          رنگ مورد علاقه‌ات را انتخاب کن
        </h2>
        <div className="mt-4 grid grid-cols-3 gap-2">
          {COLOR_SYMBOLS.map((c) => (
            <button
              key={c.name}
              type="button"
              onClick={() => setSelected(c.name)}
              aria-pressed={selected === c.name}
              className={`flex flex-col items-center gap-1.5 rounded-xl border p-2.5 text-xs transition ${
                selected === c.name ? "border-gold bg-gold/10 font-bold text-navy" : "border-navy/10 bg-white text-ink/70 hover:border-gold/50"
              }`}
            >
              <span
                className="h-8 w-8 rounded-full border border-black/10 shadow-inner"
                style={{ background: c.hex }}
                aria-hidden="true"
              />
              {c.name}
            </button>
          ))}
        </div>
        <p className="mt-3 text-[11px] leading-6 text-muted">
          معنای رنگ‌ها در فرهنگ‌ها متفاوت است و در طول زمان تغییر می‌کند؛ این بخش یک راهنمای نمادین و فرهنگی است.
        </p>
      </aside>

      <section aria-live="polite" className="min-w-0">
        <div className="card overflow-hidden animate-fade-up">
          <div className="h-24 md:h-28" style={{ background: color.hex }} aria-hidden="true" />
          <div className="p-6 md:p-8">
            <span className="chip">رنگ {color.name}</span>
            <h2 className="mt-3 text-2xl font-extrabold text-navy">{color.meaning}</h2>
            <p className="mt-3 text-sm leading-8 text-ink/80">{color.note}</p>
            <p className="mt-4 text-xs text-muted leading-6">
              کد رنگ: <span dir="ltr" className="font-mono">{color.hex}</span>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
