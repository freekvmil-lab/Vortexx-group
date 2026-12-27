import { BREIN_PADEN } from "./Brein";

// Een getekend huis met in het midden het brein. Vanuit het brein lopen lijnen, als sporen op een
// printplaat, naar alles wat het aanstuurt, met een lichtje dat erdoorheen loopt
// (dezelfde beweging als de kabel in Stroomlijn). Met `schuur` staat er een schuur naast
// met de accu en de warmtepomp; zonder is het alleen het huis (voor een smal scherm).
const BREIN = { x: 270, y: 340 };

type Punt = {
  naam: string;
  x: number;
  y: number;
  breed: number;
  lijn: string;
  eind: [number, number];
};

const inHuis: Punt[] = [
  {
    naam: "Zonnepanelen",
    x: 270,
    y: 172,
    breed: 186,
    lijn: "M270 294 V193",
    eind: [270, 193],
  },
  {
    naam: "Licht",
    x: 150,
    y: 262,
    breed: 96,
    lijn: "M232 322 H166 Q150 322 150 306 V283",
    eind: [150, 283],
  },
  {
    naam: "Gordijnen",
    x: 390,
    y: 262,
    breed: 148,
    lijn: "M308 322 H374 Q390 322 390 306 V283",
    eind: [390, 283],
  },
  {
    naam: "Klimaat",
    x: 150,
    y: 418,
    breed: 124,
    lijn: "M232 358 H166 Q150 358 150 374 V397",
    eind: [150, 397],
  },
  {
    naam: "Muziek",
    x: 390,
    y: 418,
    breed: 116,
    lijn: "M308 358 H374 Q390 358 390 374 V397",
    eind: [390, 397],
  },
  {
    naam: "Toegang",
    x: 270,
    y: 466,
    breed: 130,
    lijn: "M270 386 V445",
    eind: [270, 445],
  },
];

const inSchuur: Punt[] = [
  {
    naam: "Accu",
    x: 640,
    y: 392,
    breed: 96,
    lijn: "M318 333 H624 Q640 333 640 349 V371",
    eind: [640, 371],
  },
  {
    naam: "Warmtepomp",
    x: 640,
    y: 458,
    breed: 172,
    lijn: "M318 347 H500 Q516 347 516 363 V442 Q516 458 532 458 H554",
    eind: [554, 458],
  },
];

// De zonnepanelen liggen op de rechterhelft van het dak: een strook langs de daklijn
const DAK = { van: [270, 60], naar: [500, 222] };
function opDak(t: number, uit: number): string {
  const dx = DAK.naar[0] - DAK.van[0];
  const dy = DAK.naar[1] - DAK.van[1];
  const lengte = Math.hypot(dx, dy);
  const x = DAK.van[0] + dx * t + (dy / lengte) * uit;
  const y = DAK.van[1] + dy * t - (dx / lengte) * uit;
  return `${x.toFixed(1)} ${y.toFixed(1)}`;
}
const PANELEN = [0.2, 0.42, 0.64].map(
  (t) =>
    `M${opDak(t, 6)} L${opDak(t + 0.2, 6)} L${opDak(t + 0.2, 20)} L${opDak(t, 20)} Z`,
);

const kleur = (i: number) => (i % 2 === 0 ? "#f97316" : "#fbbf24");

export default function SlimHuis({ schuur = false }: { schuur?: boolean }) {
  const punten = schuur ? [...inHuis, ...inSchuur] : inHuis;
  const gloed = schuur ? "vx-brein-gloed-breed" : "vx-brein-gloed";
  return (
    <svg
      viewBox={schuur ? "20 40 760 480" : "20 40 500 480"}
      role="img"
      aria-label={
        schuur
          ? "Een huis met een schuur. In het midden het brein, verbonden met zonnepanelen, licht, gordijnen, klimaat, muziek, toegang, de accu en de warmtepomp"
          : "Een huis met in het midden het brein, verbonden met zonnepanelen, licht, gordijnen, klimaat, muziek en toegang"
      }
      className="vx-huis block h-auto w-full"
    >
      <defs>
        <radialGradient id={gloed} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#f97316" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#f97316" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Het huis en de schuur: dak en muren */}
      <g
        fill="none"
        stroke="#ffffff"
        strokeOpacity="0.3"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M40 222 L270 60 L500 222" />
        <path d="M70 200 V500 H470 V200" />
        {schuur && (
          <>
            <path d="M525 350 L640 284 L755 350" />
            <path d="M540 342 V500 H740 V342" />
          </>
        )}
      </g>

      {/* De zonnepanelen op het dak */}
      <g
        fill="#38bdf8"
        fillOpacity="0.28"
        stroke="#7dd3fc"
        strokeOpacity="0.9"
        strokeWidth="1.5"
        strokeLinejoin="round"
      >
        {PANELEN.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>

      {/* De lijnen vanuit het brein */}
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        {punten.map((p, i) => (
          <g key={p.naam}>
            <path
              d={p.lijn}
              stroke="#ffffff"
              strokeOpacity="0.28"
              strokeWidth="2.5"
            />
            <path
              className="vx-stroom"
              d={p.lijn}
              pathLength={1000}
              stroke={kleur(i)}
              strokeWidth="4.5"
              style={{
                strokeDasharray: "220 780",
                animationDuration: i > 5 ? "3.4s" : "2.6s",
                animationDelay: `-${i * 0.4}s`,
              }}
            />
          </g>
        ))}
      </g>

      {/* Het brein */}
      <circle cx={BREIN.x} cy={BREIN.y} r="96" fill={`url(#${gloed})`} />
      <circle
        className="vx-vonk"
        cx={BREIN.x}
        cy={BREIN.y}
        r="60"
        fill="none"
        stroke="#fbbf24"
        strokeOpacity="0.55"
        strokeWidth="2"
        style={{ animationDuration: "3.2s" }}
      />
      <circle cx={BREIN.x} cy={BREIN.y} r="48" fill="#f97316" />
      <g
        transform={`translate(${BREIN.x - 300} ${BREIN.y - 292})`}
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

      {/* De labels */}
      {punten.map((p) => (
        <g key={p.naam}>
          <rect
            x={p.x - p.breed / 2}
            y={p.y - 21}
            width={p.breed}
            height="42"
            rx="21"
            fill="#0f172a"
            stroke="#ffffff"
            strokeOpacity="0.28"
            strokeWidth="1.5"
          />
          <text
            x={p.x}
            y={p.y + 8}
            textAnchor="middle"
            fontSize="23"
            fontWeight="700"
            fill="#ffffff"
          >
            {p.naam}
          </text>
        </g>
      ))}

      {/* Een bolletje waar de lijn aankomt */}
      <g stroke="#020617" strokeWidth="2">
        {punten.map((p, i) => (
          <circle
            key={p.naam}
            cx={p.eind[0]}
            cy={p.eind[1]}
            r="5"
            fill={kleur(i)}
          />
        ))}
      </g>
    </svg>
  );
}
