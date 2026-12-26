import { ArrowLeft } from 'lucide-react';
import type { AppView, SavedReading } from '../types';
import heroDivanImg from '../assets/images/hero_divan_manuscript_1798275038066.jpg';
import hafezGardensImg from '../assets/images/hafez_gardens_shiraz_1798275039047.jpg';
import rumiLanternImg from '../assets/images/rumi_lantern_courtyard_1798275039796.jpg';
import coffeeCupImg from '../assets/images/persian_coffee_cup_1798275038503.jpg';
import istikharaImg from '../assets/images/istikhara_quran_stand_1798288282485.jpg';

interface HomeViewProps {
  recentReadings: SavedReading[];
  onNavigate: (view: AppView) => void;
}

const READING_PATHS: Array<{
  id: 'hafez' | 'rumi' | 'coffee' | 'istikhara';
  index: string;
  title: string;
  meta: string;
  description: string;
  image: string;
  alt: string;
  cta: string;
  accent?: 'lapis' | 'emerald';
}> = [
  {
    id: 'hafez',
    index: '۰۱',
    title: 'فال حافظ',
    meta: '۱۸ غزل دیوان شیراز · واژه‌نامه و تعبیر',
    description:
      'با نیت روشن و آرامش، یکی از غزل‌های ماندگار حافظ را بگشایید و پیام آن را متناسب با موضوع نیتتان بخوانید.',
    image: hafezGardensImg,
    alt: 'حیاط و حوض لاجوردی معماری سنتی شیراز در نور طلایی عصر',
    cta: 'گشودن دیوان حافظ',
  },
  {
    id: 'rumi',
    index: '۰۲',
    title: 'فال مولانا',
    meta: '۱۴ گزیده دیوان شمس و مثنوی',
    description:
      'پاسخی الهام‌بخش از کلام مولانا برای لحظه‌های تردید، دگرگونی و جست‌وجوی آرامش درونی همراه با معنی واژگان.',
    image: rumiLanternImg,
    alt: 'فانوس برنجی سنتی روشن در طاق‌نمای سنگی رو به آسمان گرگ‌ومیش',
    cta: 'مشاهده فال مولانا',
  },
  {
    id: 'coffee',
    index: '۰۳',
    title: 'فال قهوه',
    meta: '۲۰ نشان کهن · ترکیب معنایی نمادها',
    description:
      'فنجان را بچرخانید تا سه نشان لبه، میانه و ته فنجان به همراه تفسیر هم‌نشینی آن‌ها آشکار شود.',
    image: coffeeCupImg,
    alt: 'فنجان چینی قهوه برگردانده‌شده روی نعلبکی کنار قهوه‌جوش برنجی',
    cta: 'برگرداندن فنجان',
  },
  {
    id: 'istikhara',
    index: '۰۴',
    title: 'استخاره با قرآن و تسبیح',
    meta: '۱۹ آیه مصحف مدینه · بخش مستقل دینی',
    description:
      'پس از اندیشه و مشورت، با رعایت آداب استخاره از قرآن کریم یا روش تسبیح طلب خیر کنید و نتیجه را بررسی نمایید.',
    image: istikharaImg,
    alt: 'نسخه خطی با جلد زمردی و لاجوردی روی رحل چوبی کنار تسبیح',
    cta: 'ورود به بخش استخاره',
    accent: 'emerald',
  },
];

export function HomeView({ recentReadings, onNavigate }: HomeViewProps) {
  return (
    <div>
      <section className="mx-auto max-w-[1200px] px-6 py-12 lg:py-16">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-medium text-[#8A6522]">
              آیین سنتی تفأل، شعر فارسی و استخاره
            </p>
            <h1
              className="mt-4 font-poetry text-4xl font-bold leading-[1.45] text-[#1C1917] sm:text-5xl lg:text-[54px]"
              style={{ textWrap: 'balance' }}
            >
              لحظه‌ای درنگ، نیتی صادقانه و پیامی از گنجینه ادب و نماد
            </h1>
            <p className="mt-6 max-w-xl text-[15px] leading-8 text-[#57534E]">
              فالگیری، فضای آرامی برای رجوع به دیوان حافظ، اشعار مولانا، نشان‌های سنتی فنجان قهوه و بخش مستقل استخاره با قرآن و تسبیح است؛ همراه با واژه‌نامه، کارت اشتراک‌گذاری و آرشیو شخصی.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => onNavigate('hafez')}
                className="inline-flex min-h-[46px] items-center gap-2 whitespace-nowrap bg-[#1B3B6F] px-7 py-3 text-sm font-medium text-[#FAF7F2] transition-colors hover:bg-[#12294D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B6F]"
              >
                گرفتن فال حافظ
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('istikhara')}
                className="inline-flex min-h-[44px] items-center whitespace-nowrap border-b border-[#164E3B] text-sm font-medium text-[#164E3B] transition-colors hover:border-[#0F3A2B] hover:text-[#0F3A2B]"
              >
                بخش استخاره
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[4/3] w-full overflow-hidden border border-[#DDD4C6] bg-[#F2ECE2] lg:aspect-auto lg:h-full">
              <img
                src={heroDivanImg}
                alt="نسخه قدیمی دیوان شعر فارسی گشوده‌شده روی رحل چوبی کنار کاسه گلبرگ‌های گل محمدی"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section
        id="methods"
        className="border-t border-[#DDD4C6] bg-[#F2ECE2]/45 py-16 lg:py-20"
      >
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="max-w-xl">
            <p className="text-xs font-medium text-[#8A6522]">چهار بخش اصلی</p>
            <h2 className="mt-2 text-2xl font-bold text-[#1C1917] sm:text-3xl">
              روش دلخواه خود را برگزینید
            </h2>
          </div>

          <div className="mt-12 grid gap-10 md:grid-cols-2">
            {READING_PATHS.map((path) => (
              <article
                key={path.id}
                className="flex h-full flex-col border-b border-[#DDD4C6] pb-8"
              >
                <button
                  type="button"
                  onClick={() => onNavigate(path.id)}
                  className="group block aspect-[16/10] w-full overflow-hidden border border-[#DDD4C6] bg-[#FAF7F2] text-right focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B6F]"
                >
                  <img
                    src={path.image}
                    alt={path.alt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </button>

                <div className="mt-5 flex items-center gap-2 text-xs text-[#57534E]">
                  <span className="tabular-nums font-medium text-[#8A6522]">
                    {path.index}
                  </span>
                  <span aria-hidden="true">/</span>
                  <span>{path.meta}</span>
                </div>

                <h3 className="mt-2.5 font-poetry text-2xl font-bold text-[#1C1917]">
                  {path.title}
                </h3>

                <p className="mt-2.5 flex-1 text-sm leading-8 text-[#57534E]">
                  {path.description}
                </p>

                <button
                  type="button"
                  onClick={() => onNavigate(path.id)}
                  className={`mt-6 inline-flex min-h-[40px] w-fit items-center gap-2 whitespace-nowrap text-sm font-medium transition-colors ${
                    path.accent === 'emerald'
                      ? 'text-[#164E3B] hover:text-[#0F3A2B]'
                      : 'text-[#1B3B6F] hover:text-[#12294D]'
                  }`}
                >
                  {path.cta}
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {recentReadings.length > 0 ? (
        <section className="mx-auto max-w-[1200px] px-6 py-16">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#DDD4C6] pb-4">
            <h2 className="text-xl font-bold text-[#1C1917]">
              آخرین موارد ذخیره‌شده
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('history')}
              className="text-sm font-medium text-[#1B3B6F] hover:text-[#12294D]"
            >
              مشاهده همه در تاریخچه
            </button>
          </div>
          <div className="divide-y divide-[#DDD4C6]">
            {recentReadings.slice(0, 3).map((item) => (
              <div
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-4 py-5"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#57534E]">
                    <span>
                      {item.type === 'hafez'
                        ? 'فال حافظ'
                        : item.type === 'rumi'
                          ? 'فال مولانا'
                          : item.type === 'coffee'
                            ? 'فال قهوه'
                            : 'استخاره'}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{item.reference}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#8A6522]">{item.omen}</span>
                  </div>
                  <p className="mt-1 font-poetry text-xl text-[#1C1917]">
                    {item.title}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('history')}
                  className="text-xs font-medium text-[#1B3B6F] hover:text-[#12294D]"
                >
                  بازخوانی
                </button>
              </div>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
