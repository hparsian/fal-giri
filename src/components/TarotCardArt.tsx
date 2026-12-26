import type { TarotCard } from '../data/tarot';

const ROMAN = [
  '0', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X',
  'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX', 'XXI',
];

function renderArcanaGlyph(number: number) {
  switch (number) {
    case 0: // The Fool — horizon feather & rising sun
      return (
        <>
          <circle cx="60" cy="48" r="14" strokeDasharray="2 3" />
          <path d="M34 92 Q60 66 86 92" />
          <path d="M60 36 L60 72 M50 56 Q60 44 70 54" />
          <circle cx="60" cy="24" r="3" fill="currentColor" />
        </>
      );
    case 1: // The Magician — infinity & wand
      return (
        <>
          <path d="M38 38 C30 30, 30 50, 46 42 L74 34 C90 26, 90 48, 82 40" strokeWidth="1.6" />
          <line x1="60" y1="54" x2="60" y2="96" strokeWidth="1.8" />
          <polygon points="60,48 64,56 56,56" fill="currentColor" />
          <circle cx="38" cy="76" r="6" />
          <polygon points="82,70 88,82 76,82" />
        </>
      );
    case 2: // High Priestess — crescent between pillars
      return (
        <>
          <line x1="34" y1="30" x2="34" y2="96" strokeWidth="2.4" />
          <line x1="86" y1="30" x2="86" y2="96" strokeWidth="2.4" />
          <path d="M66 44 A16 16 0 1 0 66 76 A12 12 0 1 1 66 44 Z" fill="currentColor" fillOpacity="0.22" />
          <circle cx="60" cy="60" r="3" fill="currentColor" />
          <path d="M34 30 L86 30 M34 96 L86 96" strokeDasharray="3 3" />
        </>
      );
    case 3: // The Empress — Venus star & wheat crown
      return (
        <>
          <circle cx="60" cy="48" r="14" />
          <line x1="60" y1="62" x2="60" y2="94" />
          <line x1="48" y1="78" x2="72" y2="78" />
          <path d="M38 40 L46 28 L60 36 L74 28 L82 40" />
          <circle cx="60" cy="48" r="4" fill="currentColor" />
        </>
      );
    case 4: // The Emperor — geometric throne & diamond
      return (
        <>
          <rect x="34" y="34" width="52" height="60" strokeDasharray="2 2" />
          <polygon points="60,28 84,64 60,96 36,64" fill="currentColor" fillOpacity="0.14" />
          <line x1="60" y1="28" x2="60" y2="96" />
          <line x1="36" y1="64" x2="84" y2="64" />
          <circle cx="60" cy="64" r="7" />
        </>
      );
    case 5: // The Hierophant — triple key arch
      return (
        <>
          <path d="M34 96 L34 56 A26 26 0 0 1 86 56 L86 96" />
          <line x1="60" y1="36" x2="60" y2="92" />
          <line x1="44" y1="54" x2="76" y2="54" />
          <line x1="48" y1="68" x2="72" y2="68" />
          <circle cx="60" cy="28" r="4" fill="currentColor" />
        </>
      );
    case 6: // The Lovers — twin overlapping rings & sun
      return (
        <>
          <circle cx="48" cy="64" r="18" />
          <circle cx="72" cy="64" r="18" />
          <circle cx="60" cy="34" r="7" fill="currentColor" fillOpacity="0.28" />
          <path d="M60 44 L60 88" strokeDasharray="2 3" />
          <polygon points="60,57 65,64 60,71 55,64" fill="currentColor" />
        </>
      );
    case 7: // The Chariot — winged wheel & crown
      return (
        <>
          <path d="M26 52 Q42 36 60 54 Q78 36 94 52" />
          <circle cx="60" cy="70" r="18" />
          <circle cx="60" cy="70" r="5" fill="currentColor" />
          <path d="M42 70 L78 70 M60 52 L60 88 M47 57 L73 83 M73 57 L47 83" strokeWidth="1" />
        </>
      );
    case 8: // Strength — lion crown & lemniscate
      return (
        <>
          <path d="M36 42 C24 30, 24 54, 42 46 L78 38 C96 30, 96 54, 84 42" strokeWidth="1.6" />
          <path d="M60 54 L80 68 L72 92 L48 92 L40 68 Z" fill="currentColor" fillOpacity="0.14" />
          <circle cx="60" cy="74" r="8" />
        </>
      );
    case 9: // The Hermit — glowing lantern inside arch
      return (
        <>
          <path d="M60 24 L84 96 L36 96 Z" />
          <rect x="52" y="54" width="16" height="22" rx="2" fill="currentColor" fillOpacity="0.22" />
          <path d="M60 58 L62 64 L68 65 L62 67 L60 72 L58 67 L52 65 L58 64 Z" fill="currentColor" />
          <line x1="60" y1="36" x2="60" y2="54" />
        </>
      );
    case 10: // Wheel of Fortune
      return (
        <>
          <circle cx="60" cy="62" r="28" />
          <circle cx="60" cy="62" r="19" strokeDasharray="3 3" />
          <circle cx="60" cy="62" r="7" fill="currentColor" fillOpacity="0.28" />
          <path d="M60 34 L60 90 M32 62 L88 62 M40 42 L80 82 M80 42 L40 82" strokeWidth="1.1" />
        </>
      );
    case 11: // Justice — balanced scales
      return (
        <>
          <line x1="60" y1="30" x2="60" y2="94" strokeWidth="1.8" />
          <line x1="30" y1="46" x2="90" y2="46" strokeWidth="1.8" />
          <path d="M30 46 L24 68 L36 68 Z" fill="currentColor" fillOpacity="0.18" />
          <path d="M90 46 L84 68 L96 68 Z" fill="currentColor" fillOpacity="0.18" />
          <circle cx="60" cy="30" r="4" fill="currentColor" />
          <line x1="44" y1="94" x2="76" y2="94" />
        </>
      );
    case 12: // Hanged Man — inverted triangle & halo
      return (
        <>
          <polygon points="34,34 86,34 60,84" fill="currentColor" fillOpacity="0.12" />
          <circle cx="60" cy="84" r="10" strokeDasharray="2 2" />
          <line x1="60" y1="34" x2="60" y2="74" />
          <circle cx="60" cy="84" r="3" fill="currentColor" />
        </>
      );
    case 13: // Transformation / Death — mystic rose & crescent
      return (
        <>
          <circle cx="60" cy="62" r="22" strokeDasharray="4 3" />
          <path d="M60 44 C70 44 76 52 76 62 C76 72 68 80 60 80 C52 80 44 72 44 62 C44 52 50 44 60 44 Z" fill="currentColor" fillOpacity="0.16" />
          <circle cx="60" cy="62" r="8" />
          <line x1="60" y1="26" x2="60" y2="40" />
          <line x1="60" y1="84" x2="60" y2="98" />
        </>
      );
    case 14: // Temperance — dual chalices flowing
      return (
        <>
          <path d="M40 34 L56 34 L48 52 Z" />
          <path d="M64 70 L80 70 L72 88 Z" />
          <path d="M48 52 Q60 60 72 70" strokeWidth="2" />
          <circle cx="60" cy="60" r="26" strokeDasharray="2 3" />
        </>
      );
    case 15: // The Devil — inverted pentagram in ring
      return (
        <>
          <circle cx="60" cy="62" r="26" />
          <polygon points="60,86 76,42 36,68 84,68 44,42" fill="currentColor" fillOpacity="0.12" />
        </>
      );
    case 16: // The Tower — spire & lightning
      return (
        <>
          <rect x="46" y="48" width="28" height="46" />
          <path d="M42 48 L48 36 L54 44 L60 32 L66 44 L72 36 L78 48 Z" fill="currentColor" fillOpacity="0.2" />
          <polyline points="82,24 68,46 76,48 58,72" strokeWidth="2" />
        </>
      );
    case 17: // The Star — 8-pointed celestial star
      return (
        <>
          <path d="M60 26 L65 54 L92 60 L65 66 L60 94 L55 66 L28 60 L55 54 Z" fill="currentColor" fillOpacity="0.22" />
          <circle cx="60" cy="60" r="6" fill="currentColor" />
          <circle cx="38" cy="36" r="2.2" fill="currentColor" />
          <circle cx="84" cy="38" r="2.2" fill="currentColor" />
          <circle cx="40" cy="86" r="2.2" fill="currentColor" />
          <circle cx="82" cy="84" r="2.2" fill="currentColor" />
        </>
      );
    case 18: // The Moon — crescent, waves & twin towers
      return (
        <>
          <path d="M66 30 A20 20 0 1 0 66 66 A15 15 0 1 1 66 30 Z" fill="currentColor" fillOpacity="0.26" />
          <path d="M26 84 Q38 76 50 84 T74 84 T94 84" />
          <path d="M26 92 Q38 86 50 92 T74 92 T94 92" strokeDasharray="3 2" />
          <rect x="26" y="60" width="10" height="18" />
          <rect x="84" y="60" width="10" height="18" />
        </>
      );
    case 19: // The Sun — radiant solar disk
      return (
        <>
          <circle cx="60" cy="60" r="16" fill="currentColor" fillOpacity="0.26" />
          <circle cx="60" cy="60" r="9" />
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i * Math.PI) / 6;
            const x1 = 60 + Math.cos(angle) * 21;
            const y1 = 60 + Math.sin(angle) * 21;
            const x2 = 60 + Math.cos(angle) * (i % 2 === 0 ? 33 : 27);
            const y2 = 60 + Math.sin(angle) * (i % 2 === 0 ? 33 : 27);
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth={i % 2 === 0 ? 1.8 : 1.1} />;
          })}
        </>
      );
    case 20: // Judgement — radiant horn & ascent arcs
      return (
        <>
          <circle cx="60" cy="40" r="14" />
          <path d="M60 54 L46 86 L74 86 Z" fill="currentColor" fillOpacity="0.18" />
          <path d="M30 80 Q60 64 90 80" strokeDasharray="2 3" />
          <line x1="60" y1="22" x2="60" y2="54" />
        </>
      );
    default: // 21 The World — laurel wreath & portal
      return (
        <>
          <ellipse cx="60" cy="60" rx="26" ry="34" />
          <ellipse cx="60" cy="60" rx="19" ry="26" strokeDasharray="3 3" />
          <polygon points="60,42 70,60 60,78 50,60" fill="currentColor" fillOpacity="0.22" />
          <circle cx="60" cy="60" r="4" fill="currentColor" />
        </>
      );
  }
}

interface TarotCardArtProps {
  card: TarotCard;
  reversed?: boolean;
  lang: 'fa' | 'en';
  compact?: boolean;
}

const SUIT_THEME: Record<
  'major' | 'wands' | 'cups' | 'swords' | 'pentacles',
  { bg: string; accent: string; border: string; labelFa: string }
> = {
  major: {
    bg: 'from-[#16213A] via-[#0F172A] to-[#090E1A]',
    accent: 'text-[#F0DCA7]',
    border: 'border-[#D6B36A]/75',
    labelFa: 'کبیر',
  },
  wands: {
    bg: 'from-[#2A1914] via-[#17121E] to-[#090D18]',
    accent: 'text-[#F5C58A]',
    border: 'border-[#D99B52]/70',
    labelFa: 'چوبدستی · آتش',
  },
  cups: {
    bg: 'from-[#10263A] via-[#0D1A2B] to-[#080E18]',
    accent: 'text-[#9CD4F5]',
    border: 'border-[#6BA6D6]/65',
    labelFa: 'جام · آب',
  },
  swords: {
    bg: 'from-[#1A2434] via-[#101724] to-[#070B13]',
    accent: 'text-[#D6E1F0]',
    border: 'border-[#9BAAC2]/65',
    labelFa: 'شمشیر · هوا',
  },
  pentacles: {
    bg: 'from-[#122620] via-[#0C1B19] to-[#070F12]',
    accent: 'text-[#E3D192]',
    border: 'border-[#A3B87E]/65',
    labelFa: 'سکه · خاک',
  },
};

function renderSuitEmblem(suit: 'wands' | 'cups' | 'swords' | 'pentacles', rankLabel: string) {
  switch (suit) {
    case 'wands':
      return (
        <>
          <line x1="60" y1="22" x2="60" y2="98" strokeWidth="2.4" />
          <path d="M52 30 Q44 26 46 38 M68 44 Q76 40 74 52 M52 60 Q44 56 46 68" strokeWidth="1.5" />
          <circle cx="60" cy="22" r="5" fill="currentColor" fillOpacity="0.28" />
          <polygon points="60,8 65,18 55,18" fill="currentColor" fillOpacity="0.45" />
          <text x="60" y="96" textAnchor="middle" fontSize="11" fill="currentColor" stroke="none" opacity="0.75">
            {rankLabel}
          </text>
        </>
      );
    case 'cups':
      return (
        <>
          <path d="M40 32 L80 32 L76 58 Q60 72 44 58 Z" fill="currentColor" fillOpacity="0.16" strokeWidth="1.8" />
          <line x1="60" y1="68" x2="60" y2="92" strokeWidth="2" />
          <path d="M44 92 Q60 86 76 92" strokeWidth="2.2" />
          <path d="M48 24 Q52 16 56 24 M64 24 Q68 16 72 24" strokeWidth="1.3" />
          <circle cx="60" cy="46" r="4.5" fill="currentColor" fillOpacity="0.4" />
        </>
      );
    case 'swords':
      return (
        <>
          <polygon points="60,16 65,28 63,76 57,76 55,28" fill="currentColor" fillOpacity="0.18" strokeWidth="1.6" />
          <line x1="40" y1="76" x2="80" y2="76" strokeWidth="2.4" />
          <line x1="60" y1="76" x2="60" y2="96" strokeWidth="2.2" />
          <circle cx="60" cy="99" r="3.5" fill="currentColor" />
          <circle cx="60" cy="46" r="22" strokeDasharray="2 4" opacity="0.45" />
        </>
      );
    case 'pentacles':
      return (
        <>
          <circle cx="60" cy="60" r="30" fill="currentColor" fillOpacity="0.12" strokeWidth="1.8" />
          <circle cx="60" cy="60" r="24" strokeDasharray="2 3" strokeWidth="1.2" />
          <polygon
            points="60,36 67,54 85,54 70,65 76,82 60,71 44,82 50,65 35,54 53,54"
            fill="currentColor"
            fillOpacity="0.18"
            strokeWidth="1.4"
          />
          <circle cx="60" cy="60" r="3.5" fill="currentColor" />
        </>
      );
  }
}

export function TarotCardFace({ card, reversed = false, lang, compact = false }: TarotCardArtProps) {
  const isFa = lang === 'fa';
  const suit = card.suit ?? 'major';
  const theme = SUIT_THEME[suit];
  const cornerLabel = suit === 'major' ? (ROMAN[card.number] ?? String(card.number)) : card.symbolTag;

  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden rounded-sm border bg-gradient-to-b shadow-[0_18px_45px_rgba(0,0,0,0.45)] ${
        theme.border
      } ${theme.bg} ${theme.accent} ${compact ? 'p-3' : 'p-4'}`}
    >
      {/* Inner double filigree border */}
      <div className="pointer-events-none absolute inset-1.5 border border-[#D6B36A]/30" />
      <div className="pointer-events-none absolute right-2 top-2 h-2.5 w-2.5 border-r border-t border-current opacity-80" />
      <div className="pointer-events-none absolute left-2 top-2 h-2.5 w-2.5 border-l border-t border-current opacity-80" />
      <div className="pointer-events-none absolute bottom-2 right-2 h-2.5 w-2.5 border-b border-r border-current opacity-80" />
      <div className="pointer-events-none absolute bottom-2 left-2 h-2.5 w-2.5 border-b border-l border-current opacity-80" />

      <div className="relative flex items-center justify-between text-[10px] tracking-[0.16em]">
        <span className="font-semibold">{cornerLabel}</span>
        <span>{reversed ? (isFa ? 'وارونه' : 'REV') : isFa ? 'راست' : 'UP'}</span>
      </div>

      <div className="relative my-2 flex flex-1 flex-col items-center justify-center">
        <div
          className={`flex items-center justify-center transition-transform duration-500 ${
            reversed ? 'rotate-180 opacity-85' : ''
          }`}
        >
          <svg
            viewBox="0 0 120 120"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={
              compact
                ? 'h-20 w-20 drop-shadow-[0_0_12px_rgba(214,179,106,0.28)]'
                : 'h-32 w-32 drop-shadow-[0_0_18px_rgba(214,179,106,0.35)]'
            }
          >
            {suit === 'major'
              ? renderArcanaGlyph(card.number)
              : renderSuitEmblem(suit, card.symbolTag)}
          </svg>
        </div>
        {!compact && suit !== 'major' ? (
          <span className="mt-1 text-[10px] opacity-70">{isFa ? theme.labelFa : suit}</span>
        ) : null}
      </div>

      <div className="relative border-t border-current/25 pt-2 text-center">
        <h3 className={`font-poetry font-bold text-[#F5EFE4] ${compact ? 'text-base leading-6' : 'text-xl'}`}>
          {isFa ? card.nameFa : card.nameEn}
        </h3>
        <p className="truncate text-[10px] tracking-[0.1em] opacity-85">
          {isFa ? card.nameEn : card.nameFa}
        </p>
      </div>
    </div>
  );
}

export function TarotCardBack({ label }: { label?: string }) {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-sm border border-[#D6B36A]/70 bg-gradient-to-br from-[#1B2942] via-[#10182B] to-[#080D1A] p-4 text-[#F0DCA7] shadow-[0_18px_45px_rgba(0,0,0,0.45)]">
      <div className="pointer-events-none absolute inset-2 border border-[#D6B36A]/45" />
      <div className="pointer-events-none absolute inset-3.5 border border-dashed border-[#D6B36A]/30" />
      <svg viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth="1.1" className="h-28 w-28 opacity-85">
        <circle cx="60" cy="60" r="42" />
        <circle cx="60" cy="60" r="28" strokeDasharray="3 3" />
        <path d="M60 14 L67 53 L106 60 L67 67 L60 106 L53 67 L14 60 L53 53 Z" fill="currentColor" fillOpacity="0.16" />
        <circle cx="60" cy="60" r="6" fill="currentColor" />
      </svg>
      {label ? (
        <span className="mt-3 text-[11px] font-medium tracking-wide text-[#F5EFE4]/85">{label}</span>
      ) : null}
    </div>
  );
}
