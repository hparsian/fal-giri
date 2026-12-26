import type { CoffeeSymbolKey } from '../types';

interface CoffeeSymbolArtProps {
  symbol: CoffeeSymbolKey;
  className?: string;
}

export function CoffeeSymbolArt({
  symbol,
  className = 'h-7 w-7',
}: CoffeeSymbolArtProps) {
  switch (symbol) {
    case 'bird':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M4 20c5-1 9-5 12-10 2 3 6 4 12 2-3 4-5 6-5 10-4-1-8 1-11 4-1-3-4-5-8-6Z"
            fill="currentColor"
          />
          <circle cx="21" cy="12" r="1.2" fill="#FAF7F2" />
        </svg>
      );
    case 'key':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="11" cy="16" r="5" stroke="currentColor" strokeWidth="2.4" />
          <path d="M16 16h11M23 16v4M26 16v3" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case 'path':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M11 27c2-5 9-6 9-11s-7-5-5-11" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M19 27c2-6 5-9 5-14s-2-6-3-8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" opacity="0.7" />
        </svg>
      );
    case 'moon':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M21 6a10 10 0 1 0 5 17A8 8 0 0 1 21 6Z" fill="currentColor" />
        </svg>
      );
    case 'tree':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M16 5c-4 3-7 7-7 11a7 7 0 0 0 14 0c0-4-3-8-7-11Z" fill="currentColor" />
          <path d="M16 21v7M12 28h8" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'heart':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M16 26S6 20 6 12.5A5.5 5.5 0 0 1 16 9a5.5 5.5 0 0 1 10 3.5C26 20 16 26 16 26Z" fill="currentColor" />
        </svg>
      );
    case 'star':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M16 4l2.9 8.2L27 16l-8.1 3.8L16 28l-2.9-8.2L5 16l8.1-3.8L16 4Z" fill="currentColor" />
        </svg>
      );
    case 'ship':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M16 6v14l9-3-9-11Z" fill="currentColor" />
          <path d="M5 21h22l-3 5H8l-3-5Z" fill="currentColor" opacity="0.88" />
        </svg>
      );
    case 'fish':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M5 16c4-5 10-7 16-4l6-4v16l-6-4c-6 3-12 1-16-4Z" fill="currentColor" />
          <circle cx="11" cy="15" r="1.2" fill="#FAF7F2" />
        </svg>
      );
    case 'eye':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M4 16s4.5-7 12-7 12 7 12 7-4.5 7-12 7-12-7-12-7Z" stroke="currentColor" strokeWidth="2.2" />
          <circle cx="16" cy="16" r="3.4" fill="currentColor" />
        </svg>
      );
    case 'bridge':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M4 21h24M7 21a9 9 0 0 1 18 0M11 21v-5M16 21v-8M21 21v-5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'candle':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M16 5c2.2 2.6 2.8 4.8 0 6.8-2.8-2-2.2-4.2 0-6.8Z" fill="currentColor" />
          <rect x="12" y="14" width="8" height="12" rx="1" fill="currentColor" />
          <path d="M9 26h14" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'mirror':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <ellipse cx="16" cy="13" rx="6.5" ry="8" stroke="currentColor" strokeWidth="2.2" />
          <path d="M16 21v6M12 27h8" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'mountain':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M4 25L13 9l5 8 4-5 6 13H4Z" fill="currentColor" />
        </svg>
      );
    case 'crown':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M5 23L7 10l5 5 4-7 4 7 5-5 2 13H5Z" fill="currentColor" />
          <path d="M6 26h20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'ring':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="16" cy="18" r="7.5" stroke="currentColor" strokeWidth="2.5" />
          <path d="M13 8l3-3 3 3-3 3-3-3Z" fill="currentColor" />
        </svg>
      );
    case 'book':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M5 9c4-1 8 0 11 2 3-2 7-3 11-2v15c-4-1-8 0-11 2-3-2-7-3-11-2V9Z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M16 11v15" stroke="currentColor" strokeWidth="2" />
        </svg>
      );
    case 'butterfly':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M16 16C12 9 5 9 6 15c0 4 5 5 10 1ZM16 16c4-7 11-7 10-1 0 4-5 5-10 1Z" fill="currentColor" />
          <path d="M16 16c-4 2-6 7-2 9 2 1 3-3 2-9ZM16 16c4 2 6 7 2 9-2 1-3-3-2-9Z" fill="currentColor" opacity="0.85" />
          <path d="M16 9v15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'gate':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M6 26V14a10 10 0 0 1 20 0v12" stroke="currentColor" strokeWidth="2.3" />
          <path d="M11 26V15a5 5 0 0 1 10 0v11M4 26h24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'feather':
    default:
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M24 6C15 7 9 13 7 23c6-1 13-5 17-17Z" fill="currentColor" opacity="0.9" />
          <path d="M6 26L21 10" stroke="#FAF7F2" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
  }
}
