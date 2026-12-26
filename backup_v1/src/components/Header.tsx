import type { AppView } from '../types';

interface HeaderProps {
  currentView: AppView;
  historyCount: number;
  onNavigate: (view: AppView) => void;
  onNewIntention: () => void;
}

const NAV_ITEMS: Array<{ id: AppView; label: string }> = [
  { id: 'hafez', label: 'فال حافظ' },
  { id: 'rumi', label: 'فال مولانا' },
  { id: 'coffee', label: 'فال قهوه' },
  { id: 'istikhara', label: 'استخاره' },
  { id: 'history', label: 'تاریخچه' },
];

export function Header({
  currentView,
  historyCount,
  onNavigate,
  onNewIntention,
}: HeaderProps) {
  return (
    <header className="border-b border-[#DDD4C6] bg-[#FAF7F2]">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-6 py-5">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="font-poetry shrink-0 whitespace-nowrap text-2xl font-bold tracking-tight text-[#1C1917] transition-colors hover:text-[#1B3B6F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B3B6F]"
        >
          فالگیری
        </button>

        <nav
          aria-label="منوی اصلی"
          className="hidden items-center gap-6 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`relative shrink-0 whitespace-nowrap py-1 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B3B6F] ${
                  isActive
                    ? item.id === 'istikhara'
                      ? 'text-[#164E3B]'
                      : 'text-[#1B3B6F]'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {item.label}
                {item.id === 'history' && historyCount > 0 ? (
                  <span className="mr-1.5 tabular-nums text-xs text-[#8A6522]">
                    ({historyCount.toLocaleString('fa-IR')})
                  </span>
                ) : null}
                {isActive ? (
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-[21px] h-[2px] ${
                      item.id === 'istikhara' ? 'bg-[#164E3B]' : 'bg-[#1B3B6F]'
                    }`}
                  />
                ) : null}
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={onNewIntention}
          className="shrink-0 whitespace-nowrap bg-[#1B3B6F] px-5 py-2.5 text-sm font-medium text-[#FAF7F2] transition-colors hover:bg-[#12294D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B6F]"
        >
          نیت تازه
        </button>
      </div>

      <nav
        aria-label="منوی موبایل"
        className="flex items-center justify-between gap-2 overflow-x-auto border-t border-[#DDD4C6]/70 px-5 py-2 md:hidden"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`min-h-[40px] shrink-0 whitespace-nowrap px-2 text-xs font-medium transition-colors ${
                isActive
                  ? item.id === 'istikhara'
                    ? 'text-[#164E3B]'
                    : 'text-[#1B3B6F]'
                  : 'text-[#57534E]'
              }`}
            >
              {item.label}
              {item.id === 'history' && historyCount > 0 ? (
                <span className="mr-1 tabular-nums text-[11px] text-[#8A6522]">
                  ({historyCount.toLocaleString('fa-IR')})
                </span>
              ) : null}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
