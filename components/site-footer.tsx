import Link from "next/link";
import { Logo } from "@/components/logo";

const COLS = [
  {
    title: "ابزارهای فال",
    links: [
      { label: "فال تاروت آنلاین", href: "/fortune/tarot" },
      { label: "فال قهوه", href: "/fortune/coffee" },
      { label: "فال حافظ", href: "/fortune/hafez" },
      { label: "فال روزانه", href: "/fortune/daily" },
      { label: "فال عشق", href: "/fortune/love" },
      { label: "عددشناسی نام", href: "/tools/numerology" },
      { label: "همه ابزارها", href: "/tools" },
    ],
  },
  {
    title: "دانشنامه",
    links: [
      { label: "دانشنامه خرافات", href: "/superstitions" },
      { label: "تعبیر خواب", href: "/dream-meaning" },
      { label: "طالع‌بینی", href: "/astrology" },
      { label: "نمادها", href: "/symbols" },
      { label: "باورهای کشورها", href: "/countries" },
      { label: "داستان‌ها و افسانه‌ها", href: "/stories" },
      { label: "آزمون‌ها", href: "/quizzes" },
    ],
  },
  {
    title: "فالگیر",
    links: [
      { label: "درباره ما", href: "/about" },
      { label: "منابع و کتاب‌شناسی", href: "/sources" },
      { label: "حریم خصوصی", href: "/privacy" },
      { label: "اشتراک پریمیوم", href: "/premium" },
      { label: "تاریخچه من", href: "/history" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="mt-20 bg-navy text-cream">
      <div className="container-x py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <Logo size={44} />
              <span>
                <span className="block text-xl font-extrabold text-gold-light">فالگیر</span>
                <span className="block text-[11px] tracking-[0.22em] text-gold/80">FALGIR</span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-7 text-cream/65">
              دنیای رازها، نمادها و سرنوشت. ابزارهای تعاملی فال و دانشنامه‌ی خرافات، باورهای عامیانه و
              فرهنگ‌های جهان؛ سریع، رایگان و بدون ثبت‌نام.
            </p>
            <div className="mt-5 rounded-xl border border-gold/20 bg-white/[0.04] p-4 text-xs leading-6 text-cream/60">
              <strong className="text-gold-light">یادآوری مهم:</strong> فال و طالع‌بینی در فالگیر برای
              سرگرمی و آشنایی با سنت‌های فرهنگی است. این نتایج پیش‌بینی قطعی آینده یا جایگزین تصمیم‌گیری
              آگاهانه، مشاوره‌ی حقوقی، پزشکی یا روان‌شناختی نیست.
            </div>
          </div>
          {COLS.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-bold text-gold-light">{col.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-sm text-cream/70 hover:text-gold-light transition">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-cream/50">
          <p>© {new Date().getFullYear()} فالگیر FALGIR — تمامی حقوق محفوظ است.</p>
          <p>ساخته‌شده با احترام به فرهنگ عامه و حریم خصوصی شما</p>
        </div>
      </div>
    </footer>
  );
}
