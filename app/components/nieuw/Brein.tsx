// Het brein van het huis: één teken dat op de hele installatiepagina terugkomt.

// De lijnen van het brein, getekend rond het punt (300, 292).
export const BREIN_PADEN = [
  "M296 266 C 290 257 277 259 275 268 C 265 268 260 278 265 286 C 257 293 260 306 269 308 C 270 319 284 325 296 317 Z",
  "M304 266 C 310 257 323 259 325 268 C 335 268 340 278 335 286 C 343 293 340 306 331 308 C 330 319 316 325 304 317 Z",
  "M296 281 H286 L279 274 M296 303 H284 L277 296 H270",
  "M304 281 H314 L321 274 M304 303 H316 L323 296 H330",
];

// Het brein als los rondje
export function BreinIcoon({
  className = "h-12 w-12",
}: {
  className?: string;
}) {
  return (
    <svg viewBox="250 242 100 100" aria-hidden="true" className={className}>
      <circle cx="300" cy="292" r="48" fill="#f97316" />
      <g
        fill="none"
        stroke="#ffffff"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {BREIN_PADEN.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
    </svg>
  );
}

// Het brein met links en rechts een lijn waar een lichtje doorheen loopt.
// Staat boven een rij blokken: alles hieronder hangt aan het brein.
export function BreinLijn({ donker = false }: { donker?: boolean }) {
  const lijn = donker ? "#ffffff" : "#0f172a";
  return (
    <div aria-hidden="true" className="vx-breinlijn flex items-center gap-3">
      <svg
        viewBox="0 0 1000 12"
        preserveAspectRatio="none"
        className="h-3 min-w-0 flex-1"
      >
        <path
          d="M0 6 H1000"
          stroke={lijn}
          strokeOpacity="0.18"
          strokeWidth="2"
        />
        <path
          className="vx-stroom"
          d="M1000 6 H0"
          pathLength={1000}
          fill="none"
          stroke="#f97316"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>
      <BreinIcoon className="vx-brein-klop h-12 w-12 shrink-0" />
      <svg
        viewBox="0 0 1000 12"
        preserveAspectRatio="none"
        className="h-3 min-w-0 flex-1"
      >
        <path
          d="M0 6 H1000"
          stroke={lijn}
          strokeOpacity="0.18"
          strokeWidth="2"
        />
        <path
          className="vx-stroom"
          d="M0 6 H1000"
          pathLength={1000}
          fill="none"
          stroke="#fbbf24"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
