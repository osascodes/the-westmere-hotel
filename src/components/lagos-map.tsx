export function LagosMap({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 800 520"
      className={className}
      role="img"
      aria-label="Stylised map showing THE WESTMERE in Victoria Island, Lagos, between the lagoon and the Atlantic"
    >
      <rect width="800" height="520" fill="#292D32" />

      <path
        d="M0 0 H800 V150 C660 176 520 150 380 168 C250 184 120 168 0 196 Z"
        fill="#1f232a"
      />
      <path
        d="M0 430 C140 402 300 436 440 414 C580 392 690 420 800 404 V520 H0 Z"
        fill="#1f232a"
      />

      <g stroke="#F4F0E8" strokeOpacity="0.14" strokeWidth="1">
        <path d="M0 250 H800" />
        <path d="M0 330 H800" />
        <path d="M150 196 V430" />
        <path d="M320 190 V424" />
        <path d="M500 176 V420" />
        <path d="M660 168 V414" />
      </g>

      <g stroke="#F4F0E8" strokeOpacity="0.32" strokeWidth="3" fill="none">
        <path d="M0 292 H800" />
        <path d="M410 172 V424" />
      </g>

      <g fill="#F4F0E8" fillOpacity="0.07">
        <rect x="40" y="210" width="90" height="60" />
        <rect x="176" y="212" width="120" height="58" />
        <rect x="340" y="204" width="52" height="66" />
        <rect x="430" y="200" width="52" height="70" />
        <rect x="530" y="196" width="110" height="74" />
        <rect x="680" y="192" width="90" height="78" />
        <rect x="40" y="344" width="94" height="60" />
        <rect x="176" y="344" width="120" height="62" />
        <rect x="340" y="344" width="52" height="60" />
        <rect x="430" y="344" width="52" height="58" />
        <rect x="530" y="344" width="110" height="58" />
        <rect x="680" y="344" width="90" height="54" />
      </g>

      <g>
        <circle cx="410" cy="292" r="26" fill="#C0A477" fillOpacity="0.16" />
        <circle cx="410" cy="292" r="7" fill="#C0A477" />
        <path d="M410 266 V236" stroke="#C0A477" strokeWidth="1.5" />
        <text
          x="424"
          y="234"
          fill="#C0A477"
          fontSize="15"
          letterSpacing="4"
          fontFamily="Inter, sans-serif"
        >
          THE WESTMERE
        </text>
      </g>

      <g fill="#F4F0E8" fillOpacity="0.45" fontSize="11" letterSpacing="2.5" fontFamily="Inter, sans-serif">
        <text x="30" y="60">LAGOON</text>
        <text x="30" y="484">ATLANTIC OCEAN</text>
        <text x="150" y="316">OJEMAI ST</text>
        <text x="530" y="286">VICTORIA ISLAND</text>
      </g>
    </svg>
  );
}
