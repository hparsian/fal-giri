import { useEffect, useState } from 'react';
import { Check, ShieldCheck } from 'lucide-react';
import { CelestialCanvas } from './CelestialCanvas';
import type { Lang } from '../types';

interface PlanRow {
  code: string;
  nameFa: string;
  nameEn: string;
  priceLabelFa: string;
  priceLabelEn: string;
  featuresFa: string[];
  featuresEn: string[];
  active: boolean;
}

const FALLBACK_PLANS: PlanRow[] = [
  {
    code: 'free',
    nameFa: 'نسخه رایگان',
    nameEn: 'Free Access',
    priceLabelFa: '۰ تومان (فعال)',
    priceLabelEn: '$0 (Active)',
    featuresFa: [
      'فال حافظ (۳۶ غزل)، مولانا، قهوه و تاروت کامل ۷۸ کارتی',
      'دانشنامه ۲۴ مقاله‌ای و اطلس ۲۰ کشور جهان',
      '۶۴ نماد تعبیر خواب، سازگاری دو نفر و سنگ‌های ماه',
      '۳۱ آیه استخاره با صوت، تسبیح دستی و آرشیو شخصی',
    ],
    featuresEn: [
      'Hafez (36 ghazals), Rumi, Coffee & full 78-card Tarot',
      '24-article encyclopedia & 20-country atlas',
      '64 dream symbols, compatibility tool & birthstones',
      '31 Istikhara verses with audio & manual Tasbih',
    ],
    active: true,
  },
  {
    code: 'premium',
    nameFa: 'اشتراک Premium',
    nameEn: 'Premium (Planned)',
    priceLabelFa: 'به‌زودی — درگاه پرداخت متصل نیست',
    priceLabelEn: 'Coming soon — no billing yet',
    featuresFa: [
      'سهمیه بیشتر گفت‌وگو با FALGIR AI',
      'گزارش‌های تحلیلی و همگام‌سازی گسترده',
      'تجربه مطالعه بدون تبلیغات',
    ],
    featuresEn: [
      'Expanded FALGIR AI usage',
      'Extended archive insights',
      'Ad-free reading experience',
    ],
    active: false,
  },
  {
    code: 'pro',
    nameFa: 'اشتراک حرفه‌ای',
    nameEn: 'Pro (Planned)',
    priceLabelFa: 'به‌زودی — در فاز توسعه تجاری',
    priceLabelEn: 'Coming soon — commercial phase',
    featuresFa: [
      'ابزارهای پژوهشی و مقایسه عمیق فرهنگی',
      'کارت‌های اشتراک سفارشی و چاپی',
      'دسترسی زودهنگام به قابلیت‌های آزمایشی AI',
    ],
    featuresEn: [
      'Research comparisons across cultures',
      'Custom printable share cards',
      'Early access to experimental AI features',
    ],
    active: false,
  },
];

export function PlansView({ lang }: { lang: Lang }) {
  const isFa = lang === 'fa';
  const [plans, setPlans] = useState<PlanRow[]>(FALLBACK_PLANS);

  useEffect(() => {
    let mounted = true;
    const loadPlans = async () => {
      try {
        const res = await fetch('/api/plans');
        if (!res.ok) return;
        const data = (await res.json()) as { plans?: PlanRow[] };
        if (mounted && Array.isArray(data.plans) && data.plans.length > 0) {
          setPlans(data.plans);
        }
      } catch {
        // fallback cleanly
      }
    };
    void loadPlans();
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <section className="relative min-h-[82vh] overflow-hidden bg-[#080D1A] text-[#F5EFE4]">
      <CelestialCanvas density={45} />
      <div className="relative mx-auto max-w-[1140px] px-6 py-12 lg:py-16">
        <div className="border-b border-[#D6B36A]/25 pb-8 text-center">
          <p className="text-xs font-medium tracking-[0.18em] text-[#D6B36A]">
            {isFa ? 'شفافیت کامل در مدل درآمدی' : 'TRANSPARENT PLAN ROADMAP'}
          </p>
          <h1 className="mt-2.5 font-poetry text-4xl font-bold text-[#F5EFE4] lg:text-5xl">
            {isFa ? 'پلن‌ها و امکانات ویژه فالگیر' : 'Plans & Upcoming Features'}
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-8 text-[#9BA5B8]">
            {isFa
              ? 'در این نسخه هیچ پرداخت ساختگی یا درگاه بانکی فعال نیست. تمام امکانات موجود رایگان است و ساختار اشتراک‌ها در پایگاه داده برای فاز تجاری آینده آماده شده است.'
              : 'No fake checkout or active billing exists yet. All current tools are free.'}
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {plans.map((plan) => {
            const isFree = plan.code === 'free';
            return (
              <div
                key={plan.code}
                className={`obsidian-panel flex flex-col p-7 ${
                  isFree ? 'border-[#D6B36A] ring-1 ring-[#D6B36A]/40' : ''
                }`}
              >
                <p className={`text-xs font-semibold ${isFree ? 'text-[#6EE7B7]' : 'text-[#D6B36A]'}`}>
                  {isFree
                    ? isFa ? 'فعال' : 'Active Now'
                    : isFa ? 'در حال آماده‌سازی' : 'Coming Soon'}
                </p>
                <h2 className="mt-2 font-poetry text-2xl font-bold text-[#F5EFE4]">
                  {isFa ? plan.nameFa : plan.nameEn}
                </h2>
                <p className="mt-2 text-xs font-medium text-[#F0DCA7]">
                  {isFa ? plan.priceLabelFa : plan.priceLabelEn}
                </p>
                <ul className="mt-6 flex-1 space-y-3 text-xs leading-6 text-[#F5EFE4]/85">
                  {(isFa ? plan.featuresFa : plan.featuresEn).map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D6B36A]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-7 border-t border-[#D6B36A]/20 pt-4 text-xs">
                  {isFree ? (
                    <span className="inline-flex items-center gap-1.5 text-[#6EE7B7]">
                      <ShieldCheck className="h-4 w-4" />
                      {isFa ? 'در دسترس بدون نیاز به پرداخت' : 'Available at no cost'}
                    </span>
                  ) : (
                    <span className="text-[#9BA5B8]">
                      {isFa ? 'پرداخت آنلاین پس از اتصال درگاه واقعی فعال می‌شود.' : 'Checkout opens when live billing connects.'}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
