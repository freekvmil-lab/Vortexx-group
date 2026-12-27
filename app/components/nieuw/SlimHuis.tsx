"use client";

import { useState } from "react";

// Een huis opgebouwd uit echte foto's, met in het midden het brein.
// Vanuit het brein lopen lijnen door de muren naar de tegels van een dashboard,
// met een lichtje dat erdoorheen loopt (dezelfde beweging als de kabel in Stroomlijn).
// De waarden in de tegels zijn een voorbeeld. Het licht kun je zelf bedienen: elke tik is een stand verder.

const BREIN = { x: 300, y: 372 };

// Elke kamer: foto, plek in het huis, tegel en de lijn vanuit het brein.
const kamers = [
  {
    naam: "Zonwering",
    waarde: "open",
    foto: "/images/klik/ramen.jpg",
    x: 60,
    y: 212,
    tegelX: 150,
    tegelY: 308,
    lijn: "M262 372 H162 Q150 372 150 360 V337",
    licht: false,
  },
  {
    naam: "Licht",
    waarde: "",
    foto: "/images/klik/keuken-boven.jpg",
    x: 304,
    y: 212,
    tegelX: 450,
    tegelY: 308,
    lijn: "M338 372 H438 Q450 372 450 360 V337",
    licht: true,
  },
  {
    naam: "Muziek",
    waarde: "speelt",
    foto: "/images/klik/badkamer-totaal.jpg",
    x: 60,
    y: 376,
    tegelX: 150,
    tegelY: 436,
    lijn: "M262 372 H162 Q150 372 150 384 V407",
    licht: false,
  },
  {
    naam: "Klimaat",
    waarde: "21,5°",
    foto: "/images/klik/schakelaar.jpg",
    x: 304,
    y: 376,
    tegelX: 450,
    tegelY: 436,
    lijn: "M338 372 H438 Q450 372 450 384 V407",
    licht: false,
  },
];

const ENERGIE = { x: 300, y: 138, lijn: "M300 334 V167" };

// De standen van het licht, in de volgorde waarin je er doorheen tikt
const STANDEN = [60, 100, 0, 30];

const KAMER_B = 236;
const KAMER_H = 156;
const TEGEL_B = 164;
const TEGEL_H = 58;

function Tegel({
  x,
  y,
  naam,
  waarde,
  balk,
  vertraging,
}: {
  x: number;
  y: number;
  naam: string;
  waarde: string;
  balk?: number;
  vertraging: number;
}) {
  const links = x - TEGEL_B / 2;
  const boven = y - TEGEL_H / 2;
  const metBalk = balk !== undefined;
  const balkBreed = TEGEL_B - 92;
  return (
    <g>
      <rect
        x={links}
        y={boven}
        width={TEGEL_B}
        height={TEGEL_H}
        rx="14"
        fill="#020617"
        fillOpacity="0.86"
        stroke="#ffffff"
        strokeOpacity="0.3"
        strokeWidth="1.5"
      />
      <circle
        className="vx-tik"
        cx={links + 18}
        cy={y}
        r="5"
        fill={metBalk && balk === 0 ? "#64748b" : "#34d399"}
        style={{ animationDelay: `${vertraging}s` }}
      />
      <text
        x={links + 32}
        y={y - 4}
        fontSize="19"
        fontWeight="800"
        fill="#ffffff"
      >
        {naam}
      </text>
      <text
        x={links + 32}
        y={y + 17}
        fontSize="17"
        fontWeight="700"
        fill="#fbbf24"
      >
        {waarde}
      </text>
      {metBalk && (
        <>
          <rect
            x={links + 78}
            y={y + 9}
            width={balkBreed}
            height="6"
            rx="3"
            fill="#ffffff"
            fillOpacity="0.18"
          />
          <rect
            x={links + 78}
            y={y + 9}
            width={(balkBreed * (balk ?? 0)) / 100}
            height="6"
            rx="3"
            fill="#fbbf24"
            style={{ transition: "width 0.5s ease" }}
          />
        </>
      )}
    </g>
  );
}

export default function SlimHuis() {
  const [stap, setStap] = useState(0);
  const licht = STANDEN[stap];
  const verder = () => setStap((s) => (s + 1) % STANDEN.length);

  return (
    <figure>
      <svg
        viewBox="0 0 600 548"
        role="group"
        aria-label="Een huis met echte foto's van de kamers. In het midden het brein, verbonden met tegels voor zonwering, licht, muziek, klimaat en energie. De waarden zijn een voorbeeld."
        className="vx-huis block h-auto w-full"
      >
        <defs>
          <radialGradient id="vx-brein-gloed" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#f97316" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#f97316" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="vx-kamer-schaduw" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#020617" stopOpacity="0" />
            <stop offset="100%" stopColor="#020617" stopOpacity="0.3" />
          </linearGradient>
          {kamers.map((k, i) => (
            <clipPath key={k.naam} id={`vx-kamer-${i}`}>
              <rect x={k.x} y={k.y} width={KAMER_B} height={KAMER_H} rx="12" />
            </clipPath>
          ))}
        </defs>

        {/* Het dak */}
        <path
          d="M300 30 L566 200 H34 Z"
          fill="#0f172a"
          stroke="#ffffff"
          strokeOpacity="0.32"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* De muren */}
        <rect
          x="48"
          y="200"
          width="504"
          height="344"
          rx="18"
          fill="#0f172a"
          stroke="#ffffff"
          strokeOpacity="0.32"
          strokeWidth="3"
        />

        {/* De kamers: echte foto's */}
        {kamers.map((k, i) => (
          <g key={k.naam} clipPath={`url(#vx-kamer-${i})`}>
            <image
              href={k.foto}
              x={k.x}
              y={k.y}
              width={KAMER_B}
              height={KAMER_H}
              preserveAspectRatio="xMidYMid slice"
            />
            <rect
              x={k.x}
              y={k.y}
              width={KAMER_B}
              height={KAMER_H}
              fill="url(#vx-kamer-schaduw)"
            />
            {k.licht && (
              <rect
                x={k.x}
                y={k.y}
                width={KAMER_B}
                height={KAMER_H}
                fill="#020617"
                fillOpacity={0.72 * (1 - licht / 100)}
                style={{ transition: "fill-opacity 0.5s ease" }}
              />
            )}
          </g>
        ))}

        {/* De lijnen vanuit het brein */}
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          {[...kamers.map((k) => k.lijn), ENERGIE.lijn].map((lijn, i) => (
            <g key={lijn}>
              <path
                d={lijn}
                stroke="#ffffff"
                strokeOpacity="0.4"
                strokeWidth="2.5"
              />
              <path
                className="vx-stroom"
                d={lijn}
                pathLength={1000}
                stroke={i % 2 === 0 ? "#f97316" : "#fbbf24"}
                strokeWidth="4.5"
                style={{
                  strokeDasharray: "240 760",
                  animationDuration: "2.8s",
                  animationDelay: `${i * 0.45}s`,
                }}
              />
            </g>
          ))}
        </g>

        {/* Het brein */}
        <circle cx={BREIN.x} cy={BREIN.y} r="84" fill="url(#vx-brein-gloed)" />
        <circle
          className="vx-vonk"
          cx={BREIN.x}
          cy={BREIN.y}
          r="50"
          fill="none"
          stroke="#fbbf24"
          strokeOpacity="0.55"
          strokeWidth="2"
          style={{ animationDuration: "3.2s" }}
        />
        <circle
          cx={BREIN.x}
          cy={BREIN.y}
          r="40"
          fill="#f97316"
          stroke="#020617"
          strokeWidth="3"
        />
        <g
          transform="translate(0 80)"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M296 266 C 290 257 277 259 275 268 C 265 268 260 278 265 286 C 257 293 260 306 269 308 C 270 319 284 325 296 317 Z" />
          <path d="M304 266 C 310 257 323 259 325 268 C 335 268 340 278 335 286 C 343 293 340 306 331 308 C 330 319 316 325 304 317 Z" />
          <path d="M296 281 H286 L279 274 M296 303 H284 L277 296 H270" />
          <path d="M304 281 H314 L321 274 M304 303 H316 L323 296 H330" />
        </g>

        {/* De tegels van het dashboard */}
        {kamers.map((k, i) => (
          <Tegel
            key={k.naam}
            x={k.tegelX}
            y={k.tegelY}
            naam={k.naam}
            waarde={k.licht ? (licht === 0 ? "uit" : `${licht}%`) : k.waarde}
            balk={k.licht ? licht : undefined}
            vertraging={i * 0.5}
          />
        ))}
        <Tegel
          x={ENERGIE.x}
          y={ENERGIE.y}
          naam="Energie"
          waarde="3,2 kW"
          vertraging={2}
        />

        {/* Het licht bedien je zelf: de hele kamer is de knop */}
        {kamers
          .filter((k) => k.licht)
          .map((k) => (
            <rect
              key={k.naam}
              x={k.x}
              y={k.y}
              width={KAMER_B}
              height={KAMER_H}
              rx="12"
              fill="transparent"
              role="button"
              tabIndex={0}
              aria-label={`Licht, nu ${licht === 0 ? "uit" : `${licht} procent`}. Tik voor de volgende stand.`}
              className="cursor-pointer outline-none focus-visible:stroke-orange-400 focus-visible:[stroke-width:3]"
              onClick={verder}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  verder();
                }
              }}
            />
          ))}
      </svg>
      <figcaption className="mt-3 text-center text-sm text-slate-400">
        Tik op het licht in de keuken om te dimmen.
      </figcaption>
    </figure>
  );
}
