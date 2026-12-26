import { useEffect, useMemo, useState } from 'react';
import { ArrowLeftRight, Globe, Search } from 'lucide-react';
import { WORLD_COUNTRIES, type CountryBelief } from '../data/countries';
import type { Lang } from '../types';
import { CelestialCanvas } from './CelestialCanvas';

interface CountriesViewProps {
  lang: Lang;
}

export function CountriesView({ lang }: CountriesViewProps) {
  const isFa = lang === 'fa';
  const [countries, setCountries] = useState<CountryBelief[]>(WORLD_COUNTRIES);
  const [mode, setMode] = useState<'atlas' | 'compare'>('atlas');
  const [query, setQuery] = useState('');
  const [selectedSlug, setSelectedSlug] = useState(WORLD_COUNTRIES[0]?.slug ?? '');
  const [compareA, setCompareA] = useState('iran');
  const [compareB, setCompareB] = useState('japan');

  useEffect(() => {
    let mounted = true;
    const loadCountries = async () => {
      try {
        const res = await fetch('/api/countries');
        if (!res.ok) return;
        const data = (await res.json()) as {
          countries?: Array<
            Partial<CountryBelief> & {
              famousBeliefsFa?: string[];
              traditionsFa?: string[];
              luckySymbolsFa?: string[];
              unluckyBeliefsFa?: string[];
            }
          >;
        };
        if (mounted && Array.isArray(data.countries) && data.countries.length > 0) {
          const merged = new Map<string, CountryBelief>();
          WORLD_COUNTRIES.forEach((c) => merged.set(c.slug, c));
          data.countries.forEach((raw) => {
            if (!raw.slug) return;
            const fallback = merged.get(raw.slug);
            merged.set(raw.slug, {
              slug: raw.slug,
              nameFa: raw.nameFa ?? fallback?.nameFa ?? raw.slug,
              nameEn: raw.nameEn ?? fallback?.nameEn ?? raw.slug,
              regionFa: raw.regionFa ?? fallback?.regionFa ?? '',
              summaryFa: raw.summaryFa ?? fallback?.summaryFa ?? '',
              famousBeliefs: Array.isArray(raw.famousBeliefs)
                ? raw.famousBeliefs
                : Array.isArray(raw.famousBeliefsFa)
                  ? raw.famousBeliefsFa
                  : fallback?.famousBeliefs ?? [],
              traditions: Array.isArray(raw.traditions)
                ? raw.traditions
                : Array.isArray(raw.traditionsFa)
                  ? raw.traditionsFa
                  : fallback?.traditions ?? [],
              luckySymbols: Array.isArray(raw.luckySymbols)
                ? raw.luckySymbols
                : Array.isArray(raw.luckySymbolsFa)
                  ? raw.luckySymbolsFa
                  : fallback?.luckySymbols ?? [],
              unluckyBeliefs: Array.isArray(raw.unluckyBeliefs)
                ? raw.unluckyBeliefs
                : Array.isArray(raw.unluckyBeliefsFa)
                  ? raw.unluckyBeliefsFa
                  : fallback?.unluckyBeliefs ?? [],
              legendFa: raw.legendFa ?? fallback?.legendFa ?? '',
              sources: raw.sources ?? fallback?.sources ?? '',
            });
          });
          setCountries(Array.from(merged.values()));
        }
      } catch {
        // Fallback to bundled 20 countries
      }
    };
    void loadCountries();
    return () => {
      mounted = false;
    };
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return countries;
    return countries.filter((c) =>
      `${c.nameFa} ${c.nameEn} ${c.regionFa} ${c.summaryFa}`.toLowerCase().includes(q),
    );
  }, [countries, query]);

  const active = filtered.find((c) => c.slug === selectedSlug) ?? filtered[0] ?? null;
  const countryA = countries.find((c) => c.slug === compareA) ?? countries[0];
  const countryB = countries.find((c) => c.slug === compareB) ?? countries[1] ?? countries[0];

  return (
    <section className="relative min-h-[82vh] overflow-hidden bg-[#080D1A] text-[#F5EFE4]">
      <CelestialCanvas density={40} />
      <div className="relative mx-auto max-w-[1240px] px-6 py-12 lg:py-16">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#D6B36A]/25 pb-8">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium tracking-[0.18em] text-[#D6B36A]">
              <Globe className="h-4 w-4" />
              <span>
                {isFa
                  ? `اطلس باورهای ${countries.length.toLocaleString('fa-IR')} کشور و منطقه جهان`
                  : `${countries.length} WORLD CULTURES & REGIONS`}
              </span>
            </div>
            <h1 className="mt-2.5 font-poetry text-4xl font-bold text-[#F5EFE4] lg:text-5xl">
              {isFa ? 'باورهای رازآلود کشورهای جهان' : 'World Folklore Atlas'}
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-8 text-[#9BA5B8]">
              {isFa
                ? 'باورهای تاریخی میان نسل‌ها و شهرها متفاوت است و این صفحات صرفاً سنت‌های فرهنگی شناخته‌شده را معرفی می‌کنند.'
                : 'Folklore varies across regions and generations; these notes introduce well-known heritage without stereotyping.'}
            </p>
          </div>

          <div className="flex gap-1.5 border border-[#D6B36A]/30 bg-[#0D1526] p-1">
            <button
              type="button"
              onClick={() => setMode('atlas')}
              className={`inline-flex min-h-[40px] items-center gap-2 px-4 text-xs font-medium ${
                mode === 'atlas' ? 'bg-[#D6B36A] text-[#080D1A]' : 'text-[#9BA5B8] hover:text-[#F5EFE4]'
              }`}
            >
              <Globe className="h-3.5 w-3.5" />
              {isFa ? 'اطلس کامل' : 'Atlas'}
            </button>
            <button
              type="button"
              onClick={() => setMode('compare')}
              className={`inline-flex min-h-[40px] items-center gap-2 px-4 text-xs font-medium ${
                mode === 'compare' ? 'bg-[#D6B36A] text-[#080D1A]' : 'text-[#9BA5B8] hover:text-[#F5EFE4]'
              }`}
            >
              <ArrowLeftRight className="h-3.5 w-3.5" />
              {isFa ? 'مقایسه دو کشور' : 'Compare'}
            </button>
          </div>
        </div>

        {mode === 'compare' && countryA && countryB ? (
          <div className="mt-8 space-y-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <select
                value={compareA}
                onChange={(e) => setCompareA(e.target.value)}
                className="min-h-[48px] border border-[#D6B36A]/45 bg-[#0D1526] px-4 text-sm font-semibold text-[#F0DCA7]"
              >
                {countries.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {isFa ? c.nameFa : c.nameEn}
                  </option>
                ))}
              </select>
              <select
                value={compareB}
                onChange={(e) => setCompareB(e.target.value)}
                className="min-h-[48px] border border-[#D6B36A]/45 bg-[#0D1526] px-4 text-sm font-semibold text-[#F0DCA7]"
              >
                {countries.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {isFa ? c.nameFa : c.nameEn}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {[countryA, countryB].map((c, idx) => (
                <article key={`${c.slug}-${idx}`} className="obsidian-panel space-y-5 p-7">
                  <div className="border-b border-[#D6B36A]/20 pb-4">
                    <p className="text-xs text-[#D6B36A]">{c.regionFa}</p>
                    <h2 className="mt-1 font-poetry text-3xl font-bold text-[#F5EFE4]">
                      {isFa ? c.nameFa : c.nameEn}
                    </h2>
                    <p className="mt-2 text-xs leading-7 text-[#9BA5B8]">{c.summaryFa}</p>
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold text-[#6EE7B7]">
                      {isFa ? 'نمادهای خوش‌یمن' : 'Lucky Symbols'}
                    </h3>
                    <ul className="mt-2 list-disc space-y-1.5 ps-4 text-xs leading-6 text-[#F5EFE4]/90">
                      {c.luckySymbols.map((i) => (
                        <li key={i}>{i}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold text-[#F0DCA7]">
                      {isFa ? 'باورهای مشهور' : 'Notable Beliefs'}
                    </h3>
                    <ul className="mt-2 list-disc space-y-1.5 ps-4 text-xs leading-6 text-[#F5EFE4]/90">
                      {c.famousBeliefs.map((i) => (
                        <li key={i}>{i}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold text-[#D6B36A]">
                      {isFa ? 'باورهای احتیاطی' : 'Cautionary Folklore'}
                    </h3>
                    <ul className="mt-2 list-disc space-y-1.5 ps-4 text-xs leading-6 text-[#9BA5B8]">
                      {c.unluckyBeliefs.map((i) => (
                        <li key={i}>{i}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="border-t border-[#D6B36A]/20 pt-4 text-xs leading-7 text-[#F5EFE4]/85">
                    <span className="font-semibold text-[#F0DCA7]">{isFa ? 'افسانه شاخص: ' : 'Legend: '}</span>
                    {c.legendFa}
                  </div>
                </article>
              ))}
            </div>
          </div>
        ) : (
          <div className="mt-8 space-y-6">
            <div className="relative max-w-md">
              <Search
                className={`pointer-events-none absolute top-1/2 h-4 w-4 -translate-y-1/2 text-[#D6B36A] ${
                  isFa ? 'right-3.5' : 'left-3.5'
                }`}
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={isFa ? 'جست‌وجوی کشور یا منطقه...' : 'Filter country...'}
                className={`min-h-[46px] w-full border border-[#D6B36A]/35 bg-[#0D1526] py-2 text-sm text-[#F5EFE4] placeholder:text-[#9BA5B8]/70 focus:border-[#F0DCA7] focus:outline-none ${
                  isFa ? 'pl-4 pr-11' : 'pl-11 pr-4'
                }`}
              />
            </div>

            <div className="grid items-start gap-8 lg:grid-cols-12">
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-2">
                {filtered.map((country) => {
                  const isSelected = active?.slug === country.slug;
                  return (
                    <button
                      key={country.slug}
                      type="button"
                      onClick={() => setSelectedSlug(country.slug)}
                      className={`border p-4 text-start transition-colors ${
                        isSelected
                          ? 'border-[#D6B36A] bg-[#D6B36A] text-[#080D1A]'
                          : 'border-[#D6B36A]/20 bg-[#0D1526] text-[#F5EFE4] hover:border-[#D6B36A]/60'
                      }`}
                    >
                      <p className="font-poetry text-xl font-bold">
                        {isFa ? country.nameFa : country.nameEn}
                      </p>
                      <p className={`mt-1 text-[11px] ${isSelected ? 'text-[#080D1A]/75' : 'text-[#9BA5B8]'}`}>
                        {country.regionFa}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="lg:col-span-7">
                {active ? (
                  <article className="obsidian-panel p-7 sm:p-10">
                    <p className="text-xs font-medium text-[#D6B36A]">{active.regionFa}</p>
                    <h2 className="mt-2 font-poetry text-3xl font-bold text-[#F5EFE4]">
                      {isFa ? active.nameFa : active.nameEn}
                      <span className="ms-3 text-base font-normal text-[#9BA5B8]">
                        {isFa ? active.nameEn : active.nameFa}
                      </span>
                    </h2>
                    <p className="mt-4 text-[15px] leading-8 text-[#F5EFE4]/90">{active.summaryFa}</p>

                    <div className="mt-7 grid gap-4 sm:grid-cols-2">
                      <div className="border border-[#D6B36A]/20 bg-[#080D1A]/80 p-5">
                        <h3 className="text-sm font-semibold text-[#F0DCA7]">
                          {isFa ? 'باورهای مشهور' : 'Notable Beliefs'}
                        </h3>
                        <ul className="mt-3 list-disc space-y-2 ps-4 text-xs leading-7 text-[#F5EFE4]/85">
                          {active.famousBeliefs.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="border border-[#D6B36A]/20 bg-[#080D1A]/80 p-5">
                        <h3 className="text-sm font-semibold text-[#F0DCA7]">
                          {isFa ? 'آیین‌ها و سنت‌ها' : 'Traditions'}
                        </h3>
                        <ul className="mt-3 list-disc space-y-2 ps-4 text-xs leading-7 text-[#F5EFE4]/85">
                          {active.traditions.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="border border-[#6EE7B7]/25 bg-[#0A1F18]/75 p-5">
                        <h3 className="text-sm font-semibold text-[#6EE7B7]">
                          {isFa ? 'نمادهای خوش‌یمن' : 'Lucky Symbols'}
                        </h3>
                        <ul className="mt-3 list-disc space-y-2 ps-4 text-xs leading-7 text-[#F5EFE4]/85">
                          {active.luckySymbols.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="border border-[#D6B36A]/20 bg-[#080D1A]/80 p-5">
                        <h3 className="text-sm font-semibold text-[#D6B36A]">
                          {isFa ? 'باورهای احتیاطی' : 'Cautionary Folklore'}
                        </h3>
                        <ul className="mt-3 list-disc space-y-2 ps-4 text-xs leading-7 text-[#9BA5B8]">
                          {active.unluckyBeliefs.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-6 border border-[#D6B36A]/40 bg-[#152038]/85 p-6">
                      <h3 className="text-sm font-semibold text-[#F0DCA7]">
                        {isFa ? 'افسانه یا نماد شاخص' : 'Signature Legend'}
                      </h3>
                      <p className="mt-2 text-sm leading-8 text-[#F5EFE4]/90">{active.legendFa}</p>
                    </div>

                    <p className="mt-5 border-t border-[#D6B36A]/20 pt-4 text-xs text-[#9BA5B8]">
                      {isFa ? 'منابع: ' : 'Sources: '}
                      {active.sources}
                    </p>
                  </article>
                ) : null}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
