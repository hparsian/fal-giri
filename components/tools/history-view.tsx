"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Clock, History, ShieldCheck, Trash2 } from "lucide-react";
import {
  clearHistory,
  loadHistory,
  onHistoryChange,
  removeHistoryItem,
  type HistoryItem,
  type HistoryKind,
} from "@/lib/history";
import { faDate, toFa } from "@/lib/utils";

const KIND_LABEL: Record<HistoryKind, string> = {
  tarot: "فال تاروت",
  coffee: "فال قهوه",
  hafez: "فال حافظ",
  dream: "تعبیر خواب",
  daily: "فال روزانه",
  love: "فال عشق",
  choice: "انتخاب نمادین",
  numerology: "عددشناسی",
  abjad: "ابجد",
  quiz: "آزمون",
};

const QUICK_LINKS = [
  { href: "/fortune/tarot", label: "فال تاروت" },
  { href: "/fortune/hafez", label: "فال حافظ" },
  { href: "/fortune/coffee", label: "فال قهوه" },
  { href: "/fortune/daily", label: "فال روزانه" },
];

export function HistoryView() {
  const [items, setItems] = useState<HistoryItem[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [filter, setFilter] = useState<"all" | HistoryKind>("all");
  const [confirming, setConfirming] = useState(false);

  useEffect(() => {
    const sync = () => setItems(loadHistory());
    sync();
    setLoaded(true);
    return onHistoryChange(sync);
  }, []);

  const kinds = useMemo(() => {
    const set = new Set<HistoryKind>();
    items.forEach((i) => set.add(i.kind));
    return Array.from(set);
  }, [items]);

  const visible = filter === "all" ? items : items.filter((i) => i.kind === filter);

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 rounded-2xl border border-gold/30 bg-gold/8 p-4 text-xs leading-6 text-ink/75 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-2.5">
          <ShieldCheck size={18} className="shrink-0 text-gold mt-0.5" aria-hidden="true" />
          <p>
            <strong className="text-navy">حریم خصوصی:</strong> تاریخچه‌ی فال‌های تو فقط در حافظه‌ی همین مرورگر ذخیره
            می‌شود و به سرور ارسال نمی‌شود. با پاک کردن داده‌های مرورگر یا زدن دکمه‌ی زیر، همه حذف می‌شوند.
          </p>
        </div>
        {items.length > 0 && (
          <div className="flex shrink-0 gap-2">
            {!confirming ? (
              <button type="button" onClick={() => setConfirming(true)} className="btn-outline !py-2 !px-3 text-xs">
                <Trash2 size={14} /> پاک کردن همه
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => {
                    clearHistory();
                    setConfirming(false);
                    setFilter("all");
                  }}
                  className="rounded-xl bg-rose-600 px-3 py-2 text-xs font-semibold text-white"
                >
                  بله، پاک کن
                </button>
                <button type="button" onClick={() => setConfirming(false)} className="btn-outline !py-2 !px-3 text-xs">
                  انصراف
                </button>
              </>
            )}
          </div>
        )}
      </div>

      {!loaded ? (
        <div className="card p-8 text-center text-sm text-muted">در حال خواندن تاریخچه…</div>
      ) : items.length === 0 ? (
        <div className="card p-8 md:p-12 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gold/10 text-gold">
            <History size={28} />
          </div>
          <h2 className="mt-4 text-xl font-extrabold text-navy">هنوز فال ذخیره‌شده‌ای نداری</h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-muted">
            وقتی یکی از ابزارهای فال را استفاده کنی، نتیجه به‌صورت خودکار در همین مرورگر ذخیره می‌شود تا بعداً
            بتوانی دوباره ببینی‌اش.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {QUICK_LINKS.map((l) => (
              <Link key={l.href} href={l.href} className="btn-outline !py-2 !px-4 text-sm">
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      ) : (
        <>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setFilter("all")}
              className={`rounded-full border px-3.5 py-1.5 text-xs transition ${
                filter === "all" ? "border-gold bg-gold text-navy font-bold" : "border-navy/12 bg-white text-ink/70 hover:border-gold/60"
              }`}
            >
              همه ({toFa(items.length)})
            </button>
            {kinds.map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setFilter(k)}
                className={`rounded-full border px-3.5 py-1.5 text-xs transition ${
                  filter === k ? "border-gold bg-gold text-navy font-bold" : "border-navy/12 bg-white text-ink/70 hover:border-gold/60"
                }`}
              >
                {KIND_LABEL[k]} ({toFa(items.filter((i) => i.kind === k).length)})
              </button>
            ))}
          </div>

          <ul className="space-y-3">
            {visible.map((item) => (
              <li key={item.id} className="card p-4 md:p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="chip">{KIND_LABEL[item.kind]}</span>
                      <span className="inline-flex items-center gap-1 text-[11px] text-muted">
                        <Clock size={12} />
                        {faDate(item.date)}
                      </span>
                    </div>
                    <h2 className="mt-2 text-base font-extrabold text-navy">{item.title}</h2>
                    <p className="mt-1 text-sm leading-7 text-ink/70 break-words">{item.summary}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeHistoryItem(item.id)}
                    aria-label={`حذف ${item.title}`}
                    className="shrink-0 rounded-lg border border-navy/10 p-2 text-muted hover:text-rose-600 hover:border-rose-200 transition"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
