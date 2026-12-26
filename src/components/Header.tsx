import { useState } from 'react';
import type { User } from 'firebase/auth';
import { Bookmark, Globe, LogIn, LogOut, Menu, Search, Volume2, VolumeX, X } from 'lucide-react';
import type { AppView, Lang } from '../types';
import { isSoundEnabled, setSoundEnabled } from '../utils/sound';

interface HeaderProps {
  currentView: AppView;
  lang: Lang;
  historyCount: number;
  user: User | null;
  onNavigate: (view: AppView) => void;
  onOpenSearch: () => void;
  onToggleLang: () => void;
  onSignIn: () => void;
  onSignOut: () => void;
}

const NAV_ITEMS: Array<{ id: AppView; labelFa: string; labelEn: string }> = [
  { id: 'tarot', labelFa: 'تاروت', labelEn: 'Tarot' },
  { id: 'coffee', labelFa: 'قهوه', labelEn: 'Coffee' },
  { id: 'hafez', labelFa: 'حافظ', labelEn: 'Hafez' },
  { id: 'rumi', labelFa: 'مولانا', labelEn: 'Rumi' },
  { id: 'dreams', labelFa: 'خواب', labelEn: 'Dreams' },
  { id: 'astrology', labelFa: 'طالع‌بینی', labelEn: 'Astrology' },
  { id: 'encyclopedia', labelFa: 'دانشنامه', labelEn: 'Archive' },
  { id: 'countries', labelFa: 'جهان', labelEn: 'World' },
  { id: 'istikhara', labelFa: 'استخاره', labelEn: 'Istikhara' },
  { id: 'ai', labelFa: 'AI', labelEn: 'AI' },
];

export function Header({
  currentView,
  lang,
  historyCount,
  user,
  onNavigate,
  onOpenSearch,
  onToggleLang,
  onSignIn,
  onSignOut,
}: HeaderProps) {
  const isFa = lang === 'fa';
  const [mobileOpen, setMobileOpen] = useState(false);
  const [soundOn, setSoundOn] = useState<boolean>(() => isSoundEnabled());

  const handleToggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    setSoundEnabled(next);
  };

  const handleNav = (view: AppView) => {
    setMobileOpen(false);
    onNavigate(view);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#D6B36A]/20 bg-[#080D1A]/88 text-[#F5EFE4] backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-4 px-5">
        {/* Luxury emblem + wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D6B36A]"
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center border border-[#D6B36A]/65 bg-gradient-to-br from-[#1B2942] to-[#080D1A] text-sm text-[#F0DCA7]"
          >
            ✦
          </span>
          <span className="font-poetry text-xl font-bold tracking-wide text-[#F0DCA7]">
            {isFa ? 'فالگیر' : 'FALGIR'}
          </span>
          <span className="hidden text-[10px] font-medium tracking-[0.24em] text-[#9BA5B8] sm:inline">
            {isFa ? 'FALGIR' : 'فالگیر'}
          </span>
        </button>

        {/* Primary nav */}
        <nav
          aria-label={isFa ? 'ناوبری اصلی' : 'Primary navigation'}
          className="hidden items-center gap-0.5 lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const active = currentView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`relative whitespace-nowrap px-3 py-2 text-xs font-medium transition-colors ${
                  active
                    ? item.id === 'istikhara'
                      ? 'text-[#6EE7B7]'
                      : 'text-[#F0DCA7]'
                    : 'text-[#9BA5B8] hover:text-[#F5EFE4]'
                }`}
              >
                {isFa ? item.labelFa : item.labelEn}
                {active ? (
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-3 bottom-0 h-[1.5px] ${
                      item.id === 'istikhara' ? 'bg-[#6EE7B7]' : 'bg-[#D6B36A]'
                    }`}
                  />
                ) : null}
              </button>
            );
          })}
        </nav>

        {/* Utility Controls */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label={isFa ? 'جست‌وجوی جامع' : 'Search'}
            className="inline-flex h-9 items-center gap-1.5 border border-[#D6B36A]/30 bg-[#10182B]/80 px-2.5 text-[11px] text-[#9BA5B8] transition-colors hover:border-[#D6B36A] hover:text-[#F0DCA7]"
          >
            <Search className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden xl:inline">{isFa ? 'جست‌وجو' : 'Search'}</span>
            <kbd className="hidden border border-[#D6B36A]/25 px-1 text-[9px] text-[#D6B36A] xl:inline">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={handleToggleSound}
            aria-label={
              soundOn
                ? isFa
                  ? 'قطع افکت صوتی'
                  : 'Mute sound effects'
                : isFa
                  ? 'فعال‌سازی افکت صوتی'
                  : 'Enable sound effects'
            }
            title={
              soundOn
                ? isFa
                  ? 'صدا فعال است'
                  : 'Sound on'
                : isFa
                  ? 'صدا بی‌صداست'
                  : 'Sound muted'
            }
            className={`inline-flex h-9 w-9 items-center justify-center border border-[#D6B36A]/30 transition-colors hover:border-[#D6B36A] ${
              soundOn ? 'text-[#F0DCA7]' : 'text-[#9BA5B8]'
            }`}
          >
            {soundOn ? (
              <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onToggleLang}
            aria-label={isFa ? 'Switch to English' : 'تغییر زبان به فارسی'}
            className="inline-flex h-9 items-center gap-1 border border-[#D6B36A]/30 px-2.5 text-[11px] font-medium text-[#F0DCA7] transition-colors hover:bg-[#1B2942]"
          >
            <Globe className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{isFa ? 'EN' : 'FA'}</span>
          </button>

          <button
            type="button"
            onClick={() => handleNav('history')}
            aria-label={isFa ? 'تاریخچه شخصی' : 'History'}
            className={`inline-flex h-9 items-center gap-1.5 px-2 text-xs transition-colors ${
              currentView === 'history'
                ? 'text-[#F0DCA7]'
                : 'text-[#9BA5B8] hover:text-[#F5EFE4]'
            }`}
          >
            <Bookmark className="h-4 w-4" aria-hidden="true" />
            {historyCount > 0 ? (
              <span className="text-[11px] text-[#F0DCA7]">
                {historyCount.toLocaleString(isFa ? 'fa-IR' : 'en-US')}
              </span>
            ) : null}
          </button>

          {user ? (
            <button
              type="button"
              onClick={onSignOut}
              title={user.email ?? ''}
              className="hidden h-9 items-center gap-1.5 border border-[#D6B36A]/35 px-3 text-xs text-[#F5EFE4]/85 transition-colors hover:border-[#D6B36A] hover:text-[#F0DCA7] sm:inline-flex"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isFa ? 'خروج' : 'Sign out'}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onSignIn}
              className="hidden h-9 items-center gap-1.5 bg-gradient-to-l from-[#D6B36A] to-[#F0DCA7] px-3.5 text-xs font-bold text-[#080D1A] transition-opacity hover:opacity-90 sm:inline-flex"
            >
              <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isFa ? 'ورود' : 'Sign in'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={isFa ? 'منو' : 'Menu'}
            className="inline-flex h-9 w-9 items-center justify-center text-[#F5EFE4] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div className="border-t border-[#D6B36A]/20 bg-[#080D1A] px-5 py-4 lg:hidden">
          <div className="grid grid-cols-2 gap-2">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`min-h-[42px] border px-3 text-start text-xs font-medium ${
                  currentView === item.id
                    ? 'border-[#D6B36A] bg-[#152038] text-[#F0DCA7]'
                    : 'border-[#D6B36A]/15 text-[#9BA5B8]'
                }`}
              >
                {isFa ? item.labelFa : item.labelEn}
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleNav('plans')}
              className="min-h-[42px] border border-[#D6B36A]/15 px-3 text-start text-xs text-[#9BA5B8]"
            >
              {isFa ? 'پلن‌ها' : 'Plans'}
            </button>
            <button
              type="button"
              onClick={() => handleNav('admin')}
              className="min-h-[42px] border border-[#D6B36A]/15 px-3 text-start text-xs text-[#9BA5B8]"
            >
              {isFa ? 'مدیریت' : 'Admin'}
            </button>
          </div>
          <div className="mt-3 border-t border-[#D6B36A]/15 pt-3">
            {user ? (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onSignOut();
                }}
                className="flex min-h-[42px] w-full items-center justify-center gap-2 border border-[#D6B36A]/40 text-xs text-[#F0DCA7]"
              >
                <LogOut className="h-4 w-4" />
                <span>{isFa ? `خروج (${user.email ?? ''})` : 'Sign out'}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onSignIn();
                }}
                className="flex min-h-[42px] w-full items-center justify-center gap-2 bg-[#D6B36A] text-xs font-bold text-[#080D1A]"
              >
                <LogIn className="h-4 w-4" />
                <span>{isFa ? 'ورود با Google' : 'Sign in with Google'}</span>
              </button>
            )}
          </div>
        </div>
      ) : null}
    </header>
  );
}
