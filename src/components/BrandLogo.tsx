export function BrandLogo() {
  return (
    <div className="flex items-center gap-2.5">
      <svg viewBox="0 0 48 44" className="h-9 w-9 shrink-0" aria-hidden="true">
        <defs>
          <linearGradient id="brand-gold" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="var(--gold-bright)" />
            <stop offset="1" stopColor="var(--gold-deep)" />
          </linearGradient>
        </defs>
        <g fill="url(#brand-gold)">
          <rect x="3" y="30" width="9" height="12" rx="1.5" />
          <rect x="15" y="23" width="9" height="19" rx="1.5" />
          <rect x="27" y="16" width="9" height="26" rx="1.5" />
          <path d="M1 24 17 10l7 6L37 4h-7V0h16v16h-5V9L24 23l-7-6L4 28z" />
        </g>
      </svg>
      <div className="leading-none">
        <div className="text-gold-gradient text-xl font-extrabold tracking-tight">GoldVault</div>
        <div className="mt-1 text-[9px] font-semibold tracking-[0.42em] text-foreground/85">
          EXCHANGE
        </div>
      </div>
    </div>
  );
}
