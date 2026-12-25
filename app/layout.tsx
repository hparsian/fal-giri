import type { Metadata, Viewport } from "next";
import { Vazirmatn } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SITE_URL } from "@/lib/utils";

const vazir = Vazirmatn({
  subsets: ["arabic", "latin"],
  display: "swap",
  variable: "--font-vazir",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "فالگیر FALGIR | دنیای رازها، نمادها و سرنوشت",
    template: "%s | فالگیر FALGIR",
  },
  description:
    "فالگیر: ابزارهای تعاملی فال تاروت، فال قهوه، فال حافظ، تعبیر خواب، طالع‌بینی و دانشنامه‌ی خرافات، نمادها و باورهای عامیانه‌ی ایران و جهان. رایگان، سریع و بدون ثبت‌نام.",
  keywords: [
    "فالگیر",
    "فال تاروت",
    "فال قهوه",
    "فال حافظ",
    "تعبیر خواب",
    "طالع بینی",
    "چشم زخم",
    "خرافات",
    "باورهای عامیانه",
    "نمادها",
  ],
  applicationName: "فالگیر FALGIR",
  authors: [{ name: "تیم فالگیر" }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fa_IR",
    siteName: "فالگیر FALGIR",
    title: "فالگیر FALGIR | دنیای رازها، نمادها و سرنوشت",
    description:
      "فال تاروت، فال قهوه، فال حافظ، تعبیر خواب و دانشنامه‌ی خرافات و نمادهای جهان؛ سریع، رایگان و بدون ثبت‌نام.",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "فالگیر FALGIR | دنیای رازها، نمادها و سرنوشت",
    description: "ابزارهای تعاملی فال و دانشنامه‌ی خرافات، نمادها و باورهای عامیانه.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#10182B",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl" className={vazir.variable}>
      <body className="min-h-screen flex flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:right-3 focus:z-[100] focus:bg-navy focus:text-gold-light focus:px-4 focus:py-2 focus:rounded-lg"
        >
          رفتن به محتوای اصلی
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
