import Link from "next/link";
import { ChevronLeft, ShieldCheck, Sparkles } from "lucide-react";
import type { ReactNode } from "react";
import { absoluteUrl, toFa } from "@/lib/utils";

export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return (
    <script
      type="application/ld+json"
      // JSON-LD built only from our own static content definitions.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export function Breadcrumbs({
  items,
  dark = false,
}: {
  items: { label: string; href?: string }[];
  dark?: boolean;
}) {
  const all = [{ label: "خانه", href: "/" }, ...items];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.label,
      ...(item.href ? { item: absoluteUrl(item.href) } : {}),
    })),
  };
  return (
    <>
      <JsonLd data={jsonLd} />
      <nav
        aria-label="مسیر صفحه"
        className={`flex flex-wrap items-center gap-1 text-xs ${dark ? "text-cream/55" : "text-muted"}`}
      >
        {all.map((item, i) => {
          const last = i === all.length - 1;
          return (
            <span key={`${item.label}-${i}`} className="inline-flex items-center gap-1">
              {item.href && !last ? (
                <Link href={item.href} className={dark ? "hover:text-gold-light transition" : "hover:text-gold transition"}>
                  {item.label}
                </Link>
              ) : (
                <span className={dark ? "text-gold-light/90" : "text-ink/80"} aria-current={last ? "page" : undefined}>
                  {item.label}
                </span>
              )}
              {!last && <ChevronLeft size={12} className="opacity-60" aria-hidden="true" />}
            </span>
          );
        })}
      </nav>
    </>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  href,
  hrefLabel = "مشاهده همه",
  dark = false,
  center = false,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  href?: string;
  hrefLabel?: string;
  dark?: boolean;
  center?: boolean;
}) {
  return (
    <div className={`mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between ${center ? "text-center sm:flex-col sm:items-center" : ""}`}>
      <div className={center ? "max-w-2xl mx-auto" : ""}>
        {eyebrow && (
          <span className={`eyebrow ${dark ? "!text-gold" : ""}`}>
            <Sparkles size={14} aria-hidden="true" />
            {eyebrow}
          </span>
        )}
        <h2 className={`mt-2 text-2xl md:text-[1.7rem] font-extrabold leading-snug ${dark ? "text-cream" : "text-navy"}`}>
          {title}
        </h2>
        {description && (
          <p className={`mt-2 text-sm leading-7 max-w-2xl ${dark ? "text-cream/60" : "text-muted"} ${center ? "mx-auto" : ""}`}>
            {description}
          </p>
        )}
      </div>
      {href && (
        <Link
          href={href}
          className={`inline-flex items-center gap-1 text-sm font-semibold shrink-0 transition ${
            dark ? "text-gold-light hover:text-gold" : "text-gold hover:text-navy"
          }`}
        >
          {hrefLabel}
          <ChevronLeft size={16} aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
  crumbs,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  crumbs: { label: string; href?: string }[];
  children?: ReactNode;
}) {
  return (
    <section className="hero-bg relative overflow-hidden text-cream">
      <div className="stars-bg absolute inset-0 opacity-70" aria-hidden="true" />
      <div className="container-x relative py-10 md:py-14">
        <Breadcrumbs items={crumbs} dark />
        <span className="chip chip-dark mt-6">
          <Sparkles size={13} aria-hidden="true" />
          {eyebrow}
        </span>
        <h1 className="mt-4 max-w-3xl text-3xl md:text-[2.6rem] font-extrabold leading-[1.45]">
          <span className="gold-text">{title}</span>
        </h1>
        <p className="mt-4 max-w-2xl text-sm md:text-base leading-8 text-cream/70">{description}</p>
        {children && <div className="mt-6">{children}</div>}
      </div>
      <div className="h-px bg-gradient-to-l from-transparent via-gold/50 to-transparent" aria-hidden="true" />
    </section>
  );
}

export function Disclaimer({ children, dark = false }: { children?: ReactNode; dark?: boolean }) {
  return (
    <div
      className={`flex gap-3 rounded-2xl border p-4 text-xs leading-6 ${
        dark
          ? "border-gold/25 bg-white/[0.04] text-cream/65"
          : "border-gold/30 bg-gold/8 text-ink/75"
      }`}
    >
      <ShieldCheck size={18} className="shrink-0 mt-0.5 text-gold" aria-hidden="true" />
      <div>
        {children ?? (
          <>
            <strong className={dark ? "text-gold-light" : "text-navy"}>سرگرمی و فرهنگ عامه:</strong> این
            نتیجه یک روایت سنتی و سرگرم‌کننده است، نه پیش‌بینی قطعی آینده یا توصیه‌ی تخصصی. تصمیم‌های
            مهم زندگی را با آگاهی و مشورت با افراد متخصص بگیرید.
          </>
        )}
      </div>
    </div>
  );
}

export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="space-y-3">
      {items.map((item) => (
        <details key={item.q} className="group card p-0 overflow-hidden">
          <summary className="flex cursor-pointer items-center justify-between gap-3 px-5 py-4 text-sm font-bold text-navy list-none">
            {item.q}
            <span className="text-gold text-lg leading-none transition group-open:rotate-45" aria-hidden="true">
              +
            </span>
          </summary>
          <div className="px-5 pb-5 text-sm leading-8 text-ink/75 border-t border-navy/5 pt-4">{item.a}</div>
        </details>
      ))}
    </div>
  );
}

export function FaqJsonLd({ items }: { items: { q: string; a: string }[] }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: items.map((i) => ({
          "@type": "Question",
          name: i.q,
          acceptedAnswer: { "@type": "Answer", text: i.a },
        })),
      }}
    />
  );
}

export function ReadingMeta({ minutes, updated }: { minutes: number; updated: string }) {
  return (
    <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
      <span className="chip">زمان مطالعه: {toFa(minutes)} دقیقه</span>
      <span className="chip">آخرین به‌روزرسانی: {toFa(updated)}</span>
    </div>
  );
}

export function SourceList({ sources }: { sources: string[] }) {
  return (
    <div className="rounded-2xl border border-navy/10 bg-white p-5">
      <h3 className="text-sm font-bold text-navy">منابع و برای مطالعه بیشتر</h3>
      <ul className="mt-3 space-y-2 text-sm leading-7 text-ink/75 list-disc pr-5">
        {sources.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
      <p className="mt-3 text-xs text-muted leading-6">
        این فهرست برای مطالعه‌ی بیشتر است. برخی جزئیات روایت‌های عامیانه در فرهنگ‌های مختلف متفاوت است و
        در متن به تفاوت آن‌ها اشاره شده است.
      </p>
    </div>
  );
}

export function ToolLayout({
  eyebrow,
  title,
  description,
  crumbs,
  children,
  aside,
  slug,
}: {
  eyebrow: string;
  title: string;
  description: string;
  crumbs: { label: string; href?: string }[];
  children: ReactNode;
  aside?: ReactNode;
  slug: string;
}) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} description={description} crumbs={crumbs}>
        {aside}
      </PageHero>
      <div className="container-x py-8 md:py-12" data-tool={slug}>
        {children}
      </div>
    </>
  );
}
