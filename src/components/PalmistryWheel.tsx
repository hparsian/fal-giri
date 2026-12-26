import { WESTERN_ZODIAC, type ZodiacSign } from '../data/astrology';

interface ZodiacWheelProps {
  selectedId: string;
  secondaryId?: string;
  onSelect: (sign: ZodiacSign) => void;
  lang: 'fa' | 'en';
}

const ELEMENT_COLOR: Record<string, string> = {
  آتش: '#E07A5F',
  خاک: '#9C7A32',
  هوا: '#8AB4F8',
  آب: '#4ECDC4',
};

export function ZodiacWheel({ selectedId, secondaryId, onSelect, lang }: ZodiacWheelProps) {
  const cx = 180;
  const cy = 180;
  const outerR = 160;
  const innerR = 112;
  const glyphR = 136;

  const selectedIndex = Math.max(
    0,
    WESTERN_ZODIAC.findIndex((s) => s.id === selectedId),
  );
  const secondaryIndex = secondaryId
    ? WESTERN_ZODIAC.findIndex((s) => s.id === secondaryId)
    : -1;

  const pointAt = (index: number, radius: number) => {
    const angle = ((index * 30 - 90) * Math.PI) / 180;
    return {
      x: cx + Math.cos(angle) * radius,
      y: cy + Math.sin(angle) * radius,
    };
  };

  return (
    <div className="relative mx-auto flex max-w-[380px] items-center justify-center">
      <svg viewBox="0 0 360 360" className="h-auto w-full select-none">
        <defs>
          <radialGradient id="wheelHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#D6B36A" stopOpacity="0.24" />
            <stop offset="70%" stopColor="#1B2942" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#080D1A" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx={cx} cy={cy} r={175} fill="url(#wheelHalo)" />
        <circle cx={cx} cy={cy} r={outerR} fill="#0B1222" stroke="#D6B36A" strokeOpacity="0.55" strokeWidth="1.2" />
        <circle cx={cx} cy={cy} r={innerR} fill="#10182B" stroke="#D6B36A" strokeOpacity="0.4" strokeWidth="1" />
        <circle cx={cx} cy={cy} r={76} fill="none" stroke="#D6B36A" strokeOpacity="0.2" strokeDasharray="3 4" />

        {/* Subtle geometric star inscribed inside wheel */}
        {Array.from({ length: 12 }).map((_, i) => {
          const p1 = pointAt(i, innerR - 4);
          const p2 = pointAt((i + 4) % 12, innerR - 4);
          return (
            <line
              key={`chord-${i}`}
              x1={p1.x}
              y1={p1.y}
              x2={p2.x}
              y2={p2.y}
              stroke="#D6B36A"
              strokeOpacity="0.09"
              strokeWidth="0.7"
            />
          );
        })}

        {/* Active compatibility arc if secondary sign selected */}
        {secondaryIndex >= 0 && secondaryIndex !== selectedIndex ? (
          (() => {
            const pA = pointAt(selectedIndex, innerR - 6);
            const pB = pointAt(secondaryIndex, innerR - 6);
            return (
              <line
                x1={pA.x}
                y1={pA.y}
                x2={pB.x}
                y2={pB.y}
                stroke="#F0DCA7"
                strokeWidth="2.2"
                strokeDasharray="4 3"
              />
            );
          })()
        ) : null}

        {/* 12 clickable wedges */}
        {WESTERN_ZODIAC.map((sign, idx) => {
          const startAngle = ((idx * 30 - 105) * Math.PI) / 180;
          const endAngle = ((idx * 30 - 75) * Math.PI) / 180;
          const x1 = cx + Math.cos(startAngle) * outerR;
          const y1 = cy + Math.sin(startAngle) * outerR;
          const x2 = cx + Math.cos(endAngle) * outerR;
          const y2 = cy + Math.sin(endAngle) * outerR;
          const x3 = cx + Math.cos(endAngle) * innerR;
          const y3 = cy + Math.sin(endAngle) * innerR;
          const x4 = cx + Math.cos(startAngle) * innerR;
          const y4 = cy + Math.sin(startAngle) * innerR;

          const pathD = [
            `M ${x1} ${y1}`,
            `A ${outerR} ${outerR} 0 0 1 ${x2} ${y2}`,
            `L ${x3} ${y3}`,
            `A ${innerR} ${innerR} 0 0 0 ${x4} ${y4}`,
            'Z',
          ].join(' ');

          const glyphPos = pointAt(idx, glyphR);
          const isActive = sign.id === selectedId;
          const isSecond = sign.id === secondaryId;

          return (
            <g
              key={sign.id}
              onClick={() => onSelect(sign)}
              className="cursor-pointer transition-opacity hover:opacity-100"
            >
              <path
                d={pathD}
                fill={
                  isActive
                    ? '#D6B36A'
                    : isSecond
                      ? '#1B2942'
                      : 'rgba(18, 28, 51, 0.72)'
                }
                stroke="#D6B36A"
                strokeOpacity={isActive ? 1 : 0.35}
                strokeWidth={isActive ? 1.6 : 0.8}
              />
              <text
                x={glyphPos.x}
                y={glyphPos.y + 6}
                textAnchor="middle"
                fontSize="20"
                fill={isActive ? '#0B1222' : ELEMENT_COLOR[sign.elementFa] ?? '#F0DCA7'}
              >
                {sign.symbol}
              </text>
            </g>
          );
        })}

        {/* Center active sign readout */}
        {(() => {
          const active = WESTERN_ZODIAC[selectedIndex];
          return (
            <g>
              <text
                x={cx}
                y={cy - 16}
                textAnchor="middle"
                fontSize="36"
                fill="#F0DCA7"
              >
                {active.symbol}
              </text>
              <text
                x={cx}
                y={cy + 14}
                textAnchor="middle"
                fontSize="14"
                fontWeight="700"
                fill="#F5EFE4"
              >
                {lang === 'fa' ? active.nameFa.split(' ')[0] : active.nameEn}
              </text>
              <text
                x={cx}
                y={cy + 34}
                textAnchor="middle"
                fontSize="11"
                fill="#D6B36A"
              >
                {active.elementFa}
              </text>
            </g>
          );
        })()}
      </svg>
    </div>
  );
}

interface PalmistryDiagramProps {
  activeLineId: string;
  onSelectLine: (id: string) => void;
}

export function PalmistryDiagram({ activeLineId, onSelectLine }: PalmistryDiagramProps) {
  const lines = [
    {
      id: 'heart',
      label: 'خط قلب',
      d: 'M88 148 Q128 156 170 132 Q188 122 204 114',
      lx: 145,
      ly: 126,
    },
    {
      id: 'head',
      label: 'خط سر',
      d: 'M84 166 Q128 178 176 196',
      lx: 138,
      ly: 194,
    },
    {
      id: 'life',
      label: 'خط زندگی',
      d: 'M86 168 Q124 202 120 264',
      lx: 88,
      ly: 232,
    },
    {
      id: 'fate',
      label: 'خط مسیر',
      d: 'M146 270 Q144 210 142 142',
      lx: 144,
      ly: 266,
    },
    {
      id: 'sun',
      label: 'خورشید',
      d: 'M169 224 Q170 184 172 138',
      lx: 173,
      ly: 178,
    },
    {
      id: 'marriage',
      label: 'پیوند',
      d: 'M198 138 Q208 137 216 136',
      lx: 222,
      ly: 142,
    },
    {
      id: 'intuition',
      label: 'شهود',
      d: 'M186 254 Q198 220 194 186',
      lx: 204,
      ly: 226,
    },
  ];

  return (
    <div className="mx-auto max-w-[320px]">
      <svg viewBox="0 0 280 320" className="h-auto w-full">
        <defs>
          <radialGradient id="palmGlow" cx="50%" cy="55%" r="50%">
            <stop offset="0%" stopColor="#D6B36A" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#080D1A" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="140" cy="175" r="130" fill="url(#palmGlow)" />

        {/* Stylized golden line-art palm silhouette */}
        <path
          d="M92 276 C84 242 74 210 74 176 C74 150 56 128 46 116 C38 106 46 92 58 96 C70 100 84 128 88 134 C86 106 86 64 90 48 C94 34 112 34 114 48 C116 68 116 108 116 116 C120 82 124 38 132 24 C140 12 156 14 156 30 C156 54 154 98 154 110 C160 80 168 42 178 32 C188 22 202 30 198 46 C192 70 184 106 182 122 C190 102 204 78 214 74 C224 70 232 82 224 98 C214 120 206 156 204 184 C202 224 192 252 184 276 Z"
          fill="#10182B"
          stroke="#D6B36A"
          strokeOpacity="0.45"
          strokeWidth="1.6"
        />

        {/* Clickable illuminated palm lines */}
        {lines.map((line) => {
          const active = line.id === activeLineId;
          return (
            <g
              key={line.id}
              onClick={() => onSelectLine(line.id)}
              className="cursor-pointer"
            >
              {/* wide invisible hit area */}
              <path d={line.d} fill="none" stroke="transparent" strokeWidth="18" />
              <path
                d={line.d}
                fill="none"
                stroke={active ? '#F0DCA7' : '#D6B36A'}
                strokeOpacity={active ? 1 : 0.45}
                strokeWidth={active ? 4 : 2}
                strokeLinecap="round"
                style={{
                  filter: active ? 'drop-shadow(0 0 8px rgba(240,220,167,0.85))' : undefined,
                }}
              />
              <circle
                cx={line.lx}
                cy={line.ly - 12}
                r={active ? 4 : 2.5}
                fill={active ? '#F0DCA7' : '#D6B36A'}
              />
              <text
                x={line.lx}
                y={line.ly}
                textAnchor="middle"
                fontSize="10"
                fontWeight={active ? '700' : '500'}
                fill={active ? '#F5EFE4' : '#9BA5B8'}
              >
                {line.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
