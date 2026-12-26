export function Logo({ size = 40 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <defs>
        <linearGradient id="fg-gold" x1="6" y1="4" x2="42" y2="44" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F0DCA7" />
          <stop offset="1" stopColor="#C79E52" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="44" height="44" rx="14" fill="#10182B" stroke="url(#fg-gold)" strokeWidth="1.6" />
      <path
        d="M24 11c2.2 5.2 4.6 7.6 9.8 9.8-5.2 2.2-7.6 4.6-9.8 9.8-2.2-5.2-4.6-7.6-9.8-9.8 5.2-2.2 7.6-4.6 9.8-9.8Z"
        fill="url(#fg-gold)"
      />
      <circle cx="24" cy="35.5" r="2.2" fill="#F0DCA7" />
      <path d="M14 37.5c3-1.6 6-2.4 10-2.4s7 .8 10 2.4" stroke="url(#fg-gold)" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="34.5" cy="12" r="1.4" fill="#F0DCA7" />
      <circle cx="13" cy="15" r="1" fill="#D6B36A" />
    </svg>
  );
}
