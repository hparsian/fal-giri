"use client";

import { useState } from "react";
import { Hand } from "lucide-react";

const LINES = [
  {
    key: "life",
    name: "خط زندگی",
    place: "از میان شست و انگشت اشاره به سمت پایین کف دست",
    meaning:
      "در کف‌بینی سنتی، خط زندگی را نشانه‌ی مسیر کلی حیات، انرژی و ثبات می‌دانند. در برخی روایت‌ها خطی پیوسته و روشن نشانه‌ی پایداری و خطی با شاخه‌های گوناگون نشانه‌ی تغییرهای متعدد زندگی دانسته می‌شود. طول این خط هیچ ارتباطی با طول عمر واقعی فرد ندارد.",
  },
  {
    key: "heart",
    name: "خط قلب",
    place: "بالاترین خط اصلی، زیر انگشتان و رو به سمت انگشت اشاره یا میانی",
    meaning:
      "خط قلب را به احساسات، روابط عاطفی و مهربانی نسبت می‌دهند. در روایت‌های سنتی، خطی که به سمت انگشت اشاره می‌رود نشانه‌ی عشقی آرمانی و خطی که به انگشت میانی می‌رسد نشانه‌ی عشق زمینی‌تر و واقع‌بینانه‌تر دانسته می‌شود.",
  },
  {
    key: "head",
    name: "خط سر",
    place: "در میانه‌ی کف دست، از میان انگشت اشاره و شست به سمت دیگر",
    meaning:
      "خط سر را نماد تفکر، منطق و شیوه‌ی تصمیم‌گیری می‌دانند. خطی بلند و مستقیم نشانه‌ی تمرکز و تحلیل و خطی منحنی نشانه‌ی خلاقیت و تخیل دانسته می‌شود. این برداشت‌ها قراردادی و نمادین‌اند.",
  },
  {
    key: "fate",
    name: "خط سرنوشت",
    place: "از نزدیک مچ، عمودی به سمت میانه‌ی کف دست",
    meaning:
      "در کف‌بینی سنتی، خط سرنوشت نشانه‌ی مسیر کاری و جهت زندگی است. بعضی افراد این خط واضحی دارند و در بعضی دیگر محو است؛ نبودن یا محو بودن آن در روایت‌های سنتی به آزادی بیشتر در انتخاب مسیر تعبیر می‌شود.",
  },
];

const SHAPES = [
  { key: "earth", name: "دست زمینی", text: "کف دست مربع و انگشتان کوتاه؛ در روایت سنتی نماد پایداری، عمل‌گرایی و علاقه به طبیعت و جهان ملموس." },
  { key: "fire", name: "دست آتشین", text: "کف دست کشیده و انگشتان بلند؛ در روایت سنتی نماد انرژی، شور، خلاقیت و ریسک‌پذیری." },
  { key: "air", name: "دست بادی", text: "کف دست مربع و انگشتان بلند؛ در روایت سنتی نماد کنجکاوی، ارتباط و علاقه به ایده‌ها و یادگیری." },
  { key: "water", name: "دست آبی", text: "کف دست کشیده و انگشتان بلند با نوک‌های باریک؛ در روایت سنتی نماد حساسیت، شهود و خلاقیت هنری." },
];

export function PalmGuide() {
  const [line, setLine] = useState(LINES[0].key);
  const [shape, setShape] = useState(SHAPES[0].key);
  const activeLine = LINES.find((l) => l.key === line)!;
  const activeShape = SHAPES.find((s) => s.key === shape)!;

  return (
    <div className="grid gap-6 lg:grid-cols-[340px_1fr]">
      <aside className="card p-5 h-fit space-y-5">
        <div>
          <h2 className="text-base font-extrabold text-navy flex items-center gap-2">
            <Hand size={18} className="text-gold" />
            خطوط اصلی کف دست
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {LINES.map((l) => (
              <button
                key={l.key}
                type="button"
                onClick={() => setLine(l.key)}
                aria-pressed={line === l.key}
                className={`rounded-full border px-3 py-1.5 text-xs transition ${
                  line === l.key
                    ? "border-gold bg-gold text-navy font-bold"
                    : "border-navy/12 bg-white text-ink/70 hover:border-gold/60"
                }`}
              >
                {l.name}
              </button>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-base font-extrabold text-navy">فرم دست</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {SHAPES.map((s) => (
              <button
                key={s.key}
                type="button"
                onClick={() => setShape(s.key)}
                aria-pressed={shape === s.key}
                className={`rounded-full border px-3 py-1.5 text-xs transition ${
                  shape === s.key
                    ? "border-gold bg-gold text-navy font-bold"
                    : "border-navy/12 bg-white text-ink/70 hover:border-gold/60"
                }`}
              >
                {s.name}
              </button>
            ))}
          </div>
        </div>
        <div className="rounded-xl border border-navy/8 bg-cream/70 p-3.5 text-[11px] leading-6 text-muted">
          <strong className="text-ink/75">درباره‌ی تشخیص تصویری:</strong> بارگذاری عکس کف دست و تحلیل خودکار آن با
          هوش مصنوعی در این نسخه فعال نیست. این راهنما برای آشنایی با روایت‌های سنتی کف‌بینی است و باید آن را
          سرگرمی بدانی، نه تشخیص پزشکی یا روان‌شناختی.
        </div>
      </aside>

      <section aria-live="polite" className="min-w-0 space-y-4">
        <div className="card p-6 animate-fade-up" key={activeLine.key}>
          <span className="chip">{activeLine.name}</span>
          <h2 className="mt-3 text-2xl font-extrabold text-navy">{activeLine.name} در کف‌بینی سنتی</h2>
          <p className="mt-2 text-xs text-muted leading-6">
            <strong className="text-ink/75">جایگاه:</strong> {activeLine.place}
          </p>
          <p className="mt-3 text-sm leading-8 text-ink/80">{activeLine.meaning}</p>
        </div>
        <div className="card p-6 animate-fade-up" key={activeShape.key}>
          <span className="chip">{activeShape.name}</span>
          <h3 className="mt-3 text-lg font-extrabold text-navy">{activeShape.name}؛ {activeShape.text.split("؛")[0]}</h3>
          <p className="mt-2 text-sm leading-8 text-ink/80">{activeShape.text}</p>
        </div>
        <div className="rounded-2xl border border-gold/30 bg-gold/8 p-4 text-xs leading-6 text-ink/75">
          <strong className="text-navy">یادآوری:</strong> کف‌بینی یک سنت فرهنگی و سرگرم‌کننده است؛ هیچ پژوهش علمی معتبری
          ارتباط خطوط کف دست با سلامت، شخصیت یا آینده‌ی انسان را تأیید نمی‌کند.
        </div>
      </section>
    </div>
  );
}
