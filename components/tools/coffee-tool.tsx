"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Coffee, ImagePlus, RotateCcw, Sparkles, X } from "lucide-react";
import { COFFEE_CATEGORIES, coffeeSymbols, getCoffeeSymbol } from "@/lib/data/coffee";
import { saveHistoryItem } from "@/lib/history";
import { randomSeed, toFa } from "@/lib/utils";
import { ResultActions } from "@/components/tools/result-actions";

const CLOSINGS = [
  "در نگاه سنتی، ترکیب این نمادها را باید در کنار هم خواند: نشانه‌ی اصلی، همان نمادی است که بیشتر حس نزدیکی را در تو ایجاد کرده است.",
  "فنجان فقط آینه‌ی گفت‌وگوی درونی است؛ پیام روشن‌ترین نماد را به یک تصمیم یا اقدام کوچک در روزت پیوند بده.",
  "تفسیر فال قهوه در فالگیر یک روایت سنتی و سرگرم‌کننده است؛ هیچ بخشی از آن پیش‌بینی قطعی آینده نیست.",
];

const COMBINATIONS: { ifAll: string[]; text: string }[] = [
  { ifAll: ["heart", "ring"], text: "هم‌نشینی قلب و حلقه، در روایت سنتی نشانه‌ای از عشق، تعهد یا خبر خوش خانوادگی است." },
  { ifAll: ["key", "lock"], text: "کلید در کنار قفل، نشانه‌ی گشایش و حل شدن گرهی است که مدت‌ها باز نشده بود." },
  { ifAll: ["bird", "star"], text: "پرنده و ستاره در کنار هم، به امید و خبری تازه از دور اشاره دارند." },
  { ifAll: ["fish", "rain"], text: "ماهی و باران روایتی از روزی، برکت و فرصت تازه‌اند." },
  { ifAll: ["snake", "book"], text: "مار در کنار کتاب، یادآور رازی است که باید با دقت و آگاهی بررسی شود." },
  { ifAll: ["mountain", "sun"], text: "کوه و خورشید نشان می‌دهند که پس از پشتکار و صبر، روزنه‌ی روشنایی پیدا می‌شود." },
  { ifAll: ["home", "tree"], text: "خانه و درخت در کنار هم بر ریشه، خانواده و ثبات زندگی شخصی تأکید دارند." },
  { ifAll: ["butterfly", "flower"], text: "پروانه و گل، زیبایی گذرا و فرصتی برای شروع دوباره را به یاد می‌آورند." },
];

const MAX_SYMBOLS = 6;

export function CoffeeTool() {
  const [intent, setIntent] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const [photo, setPhoto] = useState<string | null>(null);
  const [result, setResult] = useState<{ symbols: string[]; closing: string } | null>(null);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const byCategory = useMemo(
    () => COFFEE_CATEGORIES.map((c) => ({ ...c, items: coffeeSymbols.filter((s) => s.category === c.id) })),
    []
  );

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const raw = params.get("s");
    if (raw) {
      const ids = raw
        .split(",")
        .map((x) => x.trim())
        .filter((id) => getCoffeeSymbol(id))
        .slice(0, MAX_SYMBOLS);
      if (ids.length) {
        setSelected(ids);
        const seed = randomSeed();
        setResult({ symbols: ids, closing: CLOSINGS[seed % CLOSINGS.length] });
      }
    }
    return () => {
      if (photo) URL.revokeObjectURL(photo);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function toggle(id: string) {
    setError("");
    setSelected((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= MAX_SYMBOLS) {
        setError(`حداکثر ${toFa(MAX_SYMBOLS)} نماد قابل انتخاب است.`);
        return prev;
      }
      return [...prev, id];
    });
  }

  function onPhoto(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("لطفاً یک فایل تصویری انتخاب کنید.");
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      setError("حجم تصویر باید کمتر از ۸ مگابایت باشد.");
      return;
    }
    if (photo) URL.revokeObjectURL(photo);
    setPhoto(URL.createObjectURL(file));
    setError("");
  }

  function removePhoto() {
    if (photo) URL.revokeObjectURL(photo);
    setPhoto(null);
    if (fileRef.current) fileRef.current.value = "";
  }

  function generate() {
    if (selected.length === 0) {
      setError("اول حداقل یک نماد از فنجان انتخاب کن.");
      return;
    }
    setError("");
    const seed = randomSeed();
    const next = { symbols: selected, closing: CLOSINGS[seed % CLOSINGS.length] };
    setResult(next);
    window.history.replaceState(null, "", `?s=${selected.join(",")}`);
    saveHistoryItem({
      kind: "coffee",
      title: "فال قهوه",
      summary:
        (intent.trim() ? `نیت: ${intent.trim()} — ` : "") +
        selected.map((id) => getCoffeeSymbol(id)?.name ?? id).join("، "),
    });
    setSaved(true);
  }

  const combos = result
    ? COMBINATIONS.filter((c) => c.ifAll.every((id) => result.symbols.includes(id)))
    : [];

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
      <div className="space-y-5">
        <div className="card p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-extrabold text-navy flex items-center gap-2">
              <Coffee size={18} className="text-gold" />
              نمادهایی که در فنجان می‌بینی انتخاب کن
            </h2>
            <span className="chip">{toFa(selected.length)} از {toFa(MAX_SYMBOLS)} نماد</span>
          </div>
          <p className="mt-2 text-xs leading-6 text-muted">
            لازم نیست همه‌ی نمادها را پیدا کنی؛ دو یا سه نماد اصلی فنجان برای تفسیر کافی است. می‌توانی بعداً انتخاب‌ها را تغییر دهی.
          </p>

          <div className="mt-4 space-y-4 max-h-[420px] overflow-y-auto pl-1">
            {byCategory.map((cat) => (
              <div key={cat.id}>
                <h3 className="text-xs font-bold text-ink/60 mb-2">{cat.label}</h3>
                <div className="flex flex-wrap gap-2">
                  {cat.items.map((s) => {
                    const active = selected.includes(s.id);
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => toggle(s.id)}
                        aria-pressed={active}
                        title={s.meaning}
                        className={`rounded-full border px-3 py-1.5 text-sm transition ${
                          active
                            ? "border-gold bg-gold text-navy font-bold shadow-sm"
                            : "border-navy/12 bg-white text-ink/75 hover:border-gold/60"
                        }`}
                      >
                        {s.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-5">
          <h2 className="text-base font-extrabold text-navy flex items-center gap-2">
            <ImagePlus size={18} className="text-gold" />
            عکس فنجان <span className="text-xs font-normal text-muted">(اختیاری)</span>
          </h2>
          <div className="mt-3 flex flex-col sm:flex-row gap-4">
            {photo ? (
              <div className="relative h-36 w-36 shrink-0 overflow-hidden rounded-2xl border border-gold/40">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={photo} alt="پیش‌نمایش عکس فنجان" className="h-full w-full object-cover" />
                <button
                  type="button"
                  onClick={removePhoto}
                  aria-label="حذف عکس"
                  className="absolute top-1.5 left-1.5 rounded-full bg-navy/80 p-1 text-cream"
                >
                  <X size={13} />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="flex h-36 w-36 shrink-0 flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-gold/60 bg-gold/5 text-gold text-xs font-semibold"
              >
                <ImagePlus size={22} />
                انتخاب عکس فنجان
              </button>
            )}
            <div className="text-xs leading-6 text-muted">
              <p>
                عکس فقط در مرورگر خودت نمایش داده می‌شود و به سرور ارسال نمی‌شود.
              </p>
              <p className="mt-1.5">
                <strong className="text-ink/75">توجه:</strong> تشخیص خودکار نمادها از روی عکس (هوش مصنوعی تصویری)
                در این نسخه فعال نیست. عکس را به‌عنوان یادگار ببین و نمادها را خودت از فهرست بالا انتخاب کن.
              </p>
            </div>
          </div>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            onChange={onPhoto}
            className="sr-only"
            aria-label="بارگذاری عکس فنجان"
          />
        </div>

        <div className="card p-5">
          <label htmlFor="coffee-intent" className="text-sm font-bold text-navy">
            نیت تو <span className="font-normal text-muted">(اختیاری)</span>
          </label>
          <input
            id="coffee-intent"
            value={intent}
            onChange={(e) => setIntent(e.target.value.slice(0, 120))}
            placeholder="مثلاً: درباره‌ی کارم…"
            className="field mt-2"
          />
          {error && (
            <p role="alert" className="mt-3 rounded-xl bg-rose-50 px-3 py-2 text-xs text-rose-700 border border-rose-200">
              {error}
            </p>
          )}
          <button type="button" onClick={generate} className="btn-gold w-full mt-4 !py-3">
            <Sparkles size={17} />
            دیدن تعبیر فنجان
          </button>
        </div>
      </div>

      <aside className="min-w-0 lg:sticky lg:top-24 h-fit" aria-live="polite">
        {!result ? (
          <div className="card-dark p-6 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gold/15 text-3xl">☕</div>
            <h2 className="mt-4 text-lg font-extrabold text-gold-light">فنجانت چه می‌گوید؟</h2>
            <p className="mt-2 text-sm leading-7 text-cream/65">
              نمادهای مورد نظرت را از فهرست روبه‌رو انتخاب کن و دکمه‌ی «دیدن تعبیر فنجان» را بزن. معنی هر نماد،
              پیش از انتخاب هم با نگه‌داشتن نشانگر یا لمس طولانی دیده می‌شود.
            </p>
          </div>
        ) : (
          <div className="card p-5 space-y-4 animate-fade-up">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-navy">تعبیر فنجان</h2>
              <button
                type="button"
                onClick={() => {
                  setResult(null);
                  setSaved(false);
                  window.history.replaceState(null, "", window.location.pathname);
                }}
                className="text-xs text-muted hover:text-navy inline-flex items-center gap-1"
              >
                <RotateCcw size={13} /> شروع دوباره
              </button>
            </div>
            {intent.trim() && (
              <p className="rounded-xl bg-gold/8 border border-gold/25 px-3 py-2 text-xs text-ink/75">
                <strong className="text-navy">نیت:</strong> {intent.trim()}
              </p>
            )}
            <ul className="space-y-2.5">
              {result.symbols.map((id, idx) => {
                const s = getCoffeeSymbol(id);
                if (!s) return null;
                return (
                  <li key={id} className="rounded-xl border border-navy/8 bg-cream/60 p-3 text-sm leading-7 text-ink/80">
                    <strong className="text-navy">
                      {toFa(idx + 1)}. {s.name}:
                    </strong>{" "}
                    {s.meaning}
                  </li>
                );
              })}
            </ul>
            {combos.length > 0 && (
              <div className="rounded-xl border border-gold/35 bg-gold/8 p-3.5 text-sm leading-7 text-ink/80">
                <strong className="block text-navy text-xs mb-1">ترکیب نمادها</strong>
                {combos.map((c) => (
                  <p key={c.text}>{c.text}</p>
                ))}
              </div>
            )}
            <p className="text-sm leading-7 text-ink/70">{result.closing}</p>
            <ResultActions
              text={`فال قهوه: ${result.symbols
                .map((id) => getCoffeeSymbol(id)?.name ?? id)
                .join("، ")} — فالگیر FALGIR`}
              path={`/fortune/coffee?s=${result.symbols.join(",")}`}
              saved={saved}
            />
            <p className="text-[11px] leading-6 text-muted">
              فال قهوه یک سنت فرهنگی و سرگرم‌کننده است و پیش‌بینی قطعی آینده نیست.
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}
