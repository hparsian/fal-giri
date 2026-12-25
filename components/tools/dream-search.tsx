"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Moon, Search, Sparkles } from "lucide-react";
import { DREAM_CATEGORIES, dreamSymbols, matchDreams } from "@/lib/data/dreams";
import type { DreamSymbol } from "@/lib/data/types";
import { normalizeFa } from "@/lib/utils";

const POPULAR_SLUGS = ["snake", "teeth", "water", "dead", "falling", "hair", "flying", "chase"];

export function DreamSearch({ initialQuery = "" }: { initialQuery?: string }) {
  const [text, setText] = useState(initialQuery);
  const [query, setQuery] = useState(initialQuery);
  const [hasSearched, setHasSearched] = useState(Boolean(initialQuery));

  const matches = useMemo(() => {
    if (!hasSearched || !query.trim()) return null;
    return matchDreams(query, 6);
  }, [query, hasSearched]);

  const suggestions = useMemo(() => {
    if (matches && matches.length > 0) return [];
    const q = normalizeFa(query);
    return dreamSymbols.filter((d) => {
      const hay = normalizeFa(`${d.name} ${d.keywords.join(" ")} ${d.summary}`);
      return hay.includes(q) || q.includes(normalizeFa(d.name));
    });
  }, [matches, query]);

  useEffect(() => {
    if (initialQuery) {
      setText(initialQuery);
      setQuery(initialQuery);
      setHasSearched(true);
    }
  }, [initialQuery]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const value = text.trim();
    if (!value) return;
    setQuery(value);
    setHasSearched(true);
    const url = new URL(window.location.href);
    url.searchParams.set("q", value);
    window.history.replaceState(null, "", url.toString());
  }

  function quick(name: string) {
    setText(name);
    setQuery(name);
    setHasSearched(true);
    const url = new URL(window.location.href);
    url.searchParams.set("q", name);
    window.history.replaceState(null, "", url.toString());
  }

  const popular = POPULAR_SLUGS.map((s) => dreamSymbols.find((d) => d.slug === s)).filter(Boolean) as DreamSymbol[];

  return (
    <div className="space-y-5">
      <form onSubmit={submit} className="card p-4 md:p-5">
        <label htmlFor="dream-text" className="text-sm font-extrabold text-navy flex items-center gap-2">
          <Moon size={17} className="text-gold" />
          خوابت را بنویس
        </label>
        <textarea
          id="dream-text"
          value={text}
          onChange={(e) => setText(e.target.value.slice(0, 600))}
          rows={3}
          placeholder="مثلاً: خواب دیدم در دریا شنا می‌کنم و یک مار بزرگ از دور می‌آید…"
          className="field mt-3 resize-none"
        />
        <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] text-muted">جست‌وجوی سریع:</span>
            {["مار", "دندان", "آب", "پرواز", "مرده", "سقوط", "مو", "خانه"].map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => quick(k)}
                className="rounded-full border border-navy/10 bg-white px-2.5 py-1 text-xs text-ink/70 hover:border-gold hover:text-navy transition"
              >
                {k}
              </button>
            ))}
          </div>
          <button type="submit" className="btn-gold !py-2.5 !px-5 text-sm shrink-0">
            <Search size={16} />
            تعبیر خوابم را ببین
          </button>
        </div>
      </form>

      {hasSearched && (
        <div aria-live="polite" className="space-y-4">
          {matches && matches.length > 0 ? (
            <>
              <div className="flex items-center gap-2 text-sm text-ink/75">
                <Sparkles size={16} className="text-gold" />
                نمادهای شناسایی‌شده در خواب تو ({matches.length} نماد). برای دیدن تعبیر کامل روی هر نماد بزن:
              </div>
              <ul className="grid gap-3 md:grid-cols-2">
                {matches.map(({ symbol, hits }) => (
                  <li key={symbol.slug}>
                    <Link
                      href={`/dream-meaning/${symbol.slug}`}
                      className="card card-hover block p-4 h-full"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-base font-extrabold text-navy">
                          {symbol.name}
                          {hits > 1 && <span className="text-[11px] font-normal text-gold mr-1">({hits} اشاره)</span>}
                        </h3>
                        <span className="chip !text-[10px]">
                          {DREAM_CATEGORIES.find((c) => c.key === symbol.category)?.label}
                        </span>
                      </div>
                      <p className="mt-2 text-sm leading-7 text-ink/75">{symbol.quick}</p>
                      <span className="mt-2 inline-block text-xs font-semibold text-gold">تعبیر کامل ←</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="text-[11px] leading-6 text-muted">
                نمادهای شناسایی‌شده بر پایه‌ی واژه‌های موجود در متن خواب تو انتخاب شده‌اند؛ ممکن است خواب تو نماد
                دیگری هم داشته باشد که در متن به آن اشاره نشده است.
              </p>
            </>
          ) : (
            <div className="card p-5">
              <h3 className="text-base font-extrabold text-navy">برای «{query}» نمادی در فهرست پیدا نشد</h3>
              <p className="mt-1.5 text-sm leading-7 text-ink/70">
                می‌توانی نام نماد اصلی خوابت را ساده‌تر بنویسی (مثلاً «مار» یا «دندان») یا از فهرست نمادهای پرجست‌وجو
                یکی را انتخاب کنی.
              </p>
              {suggestions.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {suggestions.slice(0, 8).map((s) => (
                    <Link key={s.slug} href={`/dream-meaning/${s.slug}`} className="chip hover:bg-gold/20 transition">
                      {s.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {!hasSearched && (
        <div className="card p-5">
          <h3 className="text-sm font-extrabold text-navy">نمادهای پرجست‌وجو</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {popular.map((d) => (
              <button
                key={d.slug}
                type="button"
                onClick={() => quick(d.name)}
                className="rounded-full border border-navy/10 bg-white px-3.5 py-1.5 text-sm text-ink/75 hover:border-gold hover:text-navy transition"
              >
                تعبیر خواب {d.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
