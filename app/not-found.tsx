import Link from "next/link";
import { Sparkles } from "lucide-react";

export default function NotFound() {
  return (
    <section className="hero-bg relative overflow-hidden text-cream">
      <div className="stars-bg absolute inset-0 opacity-70" aria-hidden="true" />
      <div className="container-x relative py-24 text-center">
        <p className="text-7xl font-extrabold gold-text">۴۰۴</p>
        <h1 className="mt-4 text-2xl md:text-3xl font-extrabold">این صفحه در ستاره‌ها پیدا نشد</h1>
        <p className="mx-auto mt-3 max-w-lg text-sm leading-8 text-cream/70">
          شاید نشانی را اشتباه وارد کرده‌ای یا این صفحه جابه‌جا شده است. از میان بخش‌های فالگیر یکی را انتخاب کن یا
          جست‌وجو کن.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2 text-sm">
          <Link href="/" className="btn-gold !py-2.5">
            <Sparkles size={16} />
            صفحه‌ی اصلی
          </Link>
          <Link href="/fortune/tarot" className="btn-outline !py-2.5">فال تاروت</Link>
          <Link href="/dream-meaning" className="btn-outline !py-2.5">تعبیر خواب</Link>
          <Link href="/superstitions" className="btn-outline !py-2.5">دانشنامه خرافات</Link>
        </div>
      </div>
    </section>
  );
}
