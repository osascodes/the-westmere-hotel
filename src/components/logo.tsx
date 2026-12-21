type MarkProps = {
  className?: string;
  stroke?: string;
  framed?: boolean;
};

export function WestmereMark({ className = "h-8 w-8", stroke = "currentColor", framed = false }: MarkProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      fill="none"
      stroke={stroke}
      strokeWidth={2}
      strokeLinecap="square"
      role="img"
      aria-label="THE WESTMERE monogram"
    >
      {framed && <rect x="1.5" y="1.5" width="61" height="61" strokeWidth={1} opacity={0.55} />}
      <path d="M13 16 L25 48 L37 16" />
      <path d="M27 16 L39 48 L51 16" />
      <path d="M21.4 32 H42.6" strokeWidth={1} opacity={0.6} />
    </svg>
  );
}

type LockupProps = {
  className?: string;
  compact?: boolean;
};

export function WestmereLogo({ className = "", compact = false }: LockupProps) {
  return (
    <span className={`flex items-center gap-3 ${className}`}>
      <WestmereMark className={compact ? "h-7 w-7" : "h-9 w-9"} stroke="#C0A477" />
        <span className="flex flex-col leading-none max-[400px]:hidden">
        <span className="font-display text-[13px] font-medium uppercase tracking-[0.22em] text-current sm:text-[19px] sm:tracking-[0.3em]">
          The Westmere
        </span>
        {!compact && (
          <span className="label-xs mt-1.5 text-current opacity-60">Lagos · Nigeria</span>
        )}
      </span>
    </span>
  );
}
