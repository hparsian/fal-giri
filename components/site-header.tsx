"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Search, X, Sparkles, ChevronDown, Clock } from "lucide-react";
import { Logo } from "@/components/logo";

const NAV = [
  {
    label: "ابزارهای فال",
    href: "/fortune/tarot",
    children: [
      { label: "فال تاروت", href: "/fortune/tarot", desc: "تک‌کارتی و سه‌کارتی" },
      { label: "فال قهوه", href: "/fortune/coffee", desc: "انتخاب نمادهای فنجان" },
      { label: "فال حافظ", href: "/fortune/hafez", desc: "نیت کن و غزل بگیر" },
      { label: "فال روزانه", href: "/fortune/daily", desc: "پیام امروز تو" },
      { label: "فال عشق", href: "/fortune/love", desc: "سازگاری نمادین دو نام" },
      { label: "انتخاب بین دو گزینه", href: "/fortune/choice", desc: "وقتی مردد هستی" },
      { label: "عددشناسی و ابجد", href: "/tools/numerology", desc: "عدد نام و تاریخ تولد" },
      { label: "همه ابزارها", href: "/tools", desc: "فهرست کامل" },
    ],
  },
  { label: "تعبیر خواب", href: "/dream-meaning" },
  { label: "طالع‌بینی", href: "/astrology" },
  { label: "خرافات", href: "/superstitions" },
  { label: "نمادها", href: "/symbols" },
  { label: "کشورها", href: "/countries" },
  { label: "داستان‌ها", href: "/stories" },
  { label: "آزمون‌ها", href: "/quizzes" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    setOpen(false);
    setToolsOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  function onSearch(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const q = String(fd.get("q") ?? "").trim();
    if (q) router.push(`/search?q=${encodeURIComponent(q)}`);
  }

  return (
    <header className="sticky top-0 z-50 text-cream">
      <div className="border-b border-white/10 bg-navy/95 backdrop-blur-md">
      <div className="container-x flex h-16 items-center gap-3">
        <Link href="/" className="flex items-center gap-2.5 shrink-0" aria-label="فالگیر صفحه اصلی">
          <Logo size={38} />
          <span className="leading-tight">
            <span className="block text-lg font-extrabold text-gold-light">فالگیر</span>
            <span className="block text-[10px] font-semibold tracking-[0.22em] text-gold/80">FALGIR</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1 mx-auto" aria-label="منوی اصلی">
          {NAV.map((item) =>
            item.children ? (
              <div key={item.href} className="relative group">
                <Link
                  href={item.href}
                  className="flex items-center gap-1 whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-medium text-cream/85 hover:text-gold-light hover:bg-white/5 transition"
                >
                  {item.label}
                  <ChevronDown size={14} className="opacity-70" />
                </Link>
                <div className="invisible absolute top-full right-0 pt-2 opacity-0 translate-y-1 transition group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:visible group-focus-within:opacity-100">
                  <div className="w-[320px] rounded-2xl border border-gold/20 bg-navy-2 p-2 shadow-2xl">
                    {item.children.map((c) => (
                      <Link
                        key={c.href}
                        href={c.href}
                        className="flex flex-col rounded-xl px-3 py-2 hover:bg-white/5 transition"
                      >
                        <span className="text-sm font-semibold text-cream">{c.label}</span>
                        <span className="text-xs text-cream/55">{c.desc}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className={[
                  "whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-medium transition",
                  pathname === item.href || pathname.startsWith(item.href + "/")
                    ? "text-gold-light bg-white/5"
                    : "text-cream/85 hover:text-gold-light hover:bg-white/5",
                ].join(" ")}
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        <form onSubmit={onSearch} className="hidden md:flex items-center relative mr-auto lg:mr-0" role="search">
          <Search size={16} className="absolute right-3 text-cream/45" aria-hidden="true" />
          <input
            name="q"
            type="search"
            placeholder="جست‌وجو…"
            aria-label="جست‌وجو در فالگیر"
            className="w-36 xl:w-48 rounded-xl border border-white/15 bg-white/5 py-2 pr-9 pl-3 text-sm text-cream placeholder:text-cream/40 focus:border-gold/60 focus:outline-none focus:bg-white/10 transition"
          />
        </form>

        <Link href="/history" className="hidden md:inline-flex items-center gap-1.5 whitespace-nowrap text-sm text-cream/80 hover:text-gold-light transition px-2">
          <Clock size={16} />
          <span className="hidden xl:inline">تاریخچه من</span>
        </Link>

        <Link href="/premium" className="hidden sm:inline-flex items-center gap-1.5 btn-gold !px-3.5 !py-2 text-sm">
          <Sparkles size={15} />
          پریمیوم
        </Link>

        <button
          type="button"
          className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 text-cream"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "بستن منو" : "بازکردن منو"}
          aria-expanded={open}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      </div>

      {open && (
        <div className="lg:hidden fixed inset-x-0 top-16 bottom-0 z-50 overflow-y-auto bg-navy border-t border-white/10">
          <div className="container-x py-5 space-y-4">
            <form onSubmit={onSearch} className="flex items-center relative" role="search">
              <Search size={17} className="absolute right-3 text-cream/45" aria-hidden="true" />
              <input
                name="q"
                type="search"
                placeholder="جست‌وجو در فالگیر…"
                aria-label="جست‌وجو"
                className="field-dark !py-3 pr-10"
              />
            </form>

            <button
              type="button"
              onClick={() => setToolsOpen((v) => !v)}
              className="flex w-full items-center justify-between rounded-xl bg-white/5 px-4 py-3 text-sm font-bold text-gold-light"
              aria-expanded={toolsOpen}
            >
              ابزارهای فال
              <ChevronDown size={16} className={toolsOpen ? "rotate-180 transition" : "transition"} />
            </button>
            {toolsOpen && (
              <div className="grid grid-cols-2 gap-2">
                {NAV[0].children?.map((c) => (
                  <Link
                    key={c.href}
                    href={c.href}
                    className="rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-cream hover:border-gold/40"
                  >
                    {c.label}
                  </Link>
                ))}
              </div>
            )}

            <div className="grid grid-cols-2 gap-2">
              {NAV.slice(1).map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-xl border border-white/10 bg-white/5 px-3 py-3 text-sm font-medium text-cream hover:border-gold/40"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="flex gap-2 pt-2">
              <Link href="/history" className="btn-outline flex-1 !py-2.5 text-sm">
                <Clock size={16} /> تاریخچه من
              </Link>
              <Link href="/premium" className="btn-gold flex-1 !py-2.5 text-sm">
                <Sparkles size={15} /> پریمیوم
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
