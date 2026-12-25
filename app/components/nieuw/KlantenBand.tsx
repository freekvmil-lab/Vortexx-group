"use client";

import { useState } from "react";
import type { Merk } from "./merken";

// Een band die langzaam doorloopt, met klanten of certificaten. Met logo als dat er is, anders de naam.
// Rechts zit een knopje om de band stil te zetten.
export default function KlantenBand({
  merken,
  donker = false,
}: {
  merken: Merk[];
  donker?: boolean;
}) {
  const [stil, setStil] = useState(false);
  // Eén helft moet breder zijn dan het breedste scherm, anders valt de band aan het eind leeg.
  // Daarom herhalen we de namen tot er minstens 24 in één helft staan.
  const keer = Math.max(1, Math.ceil(24 / Math.max(1, merken.length)));
  const helft = Array.from({ length: keer }, () => merken).flat();
  const rij = [...helft, ...helft];
  return (
    <div
      className={`vx-band-kader relative overflow-hidden py-6 ${donker ? "bg-slate-950" : "border-y border-slate-200 bg-white"}`}
    >
      <style>{`@keyframes vx-band { from { transform: translateX(0); } to { transform: translateX(-50%); } }
.vx-band { animation: vx-band 90s linear infinite; }
.vx-band:hover, .vx-band.stil { animation-play-state: paused; }
.vx-band-logo { filter: brightness(0); opacity: 0.5; transition: opacity 0.2s ease; }
.vx-band-logo:hover { opacity: 0.9; }
.vx-band-logo.donker { filter: brightness(0) invert(1); opacity: 0.75; }
.vx-band-logo.donker:hover { opacity: 1; }
@media (prefers-reduced-motion: reduce) { .vx-band { animation: none; } .vx-band-kader { overflow-x: auto; } .vx-band-pauze { display: none; } }`}</style>
      <div className={`vx-band flex w-max items-center ${stil ? "stil" : ""}`}>
        {rij.map((merk, i) => {
          const dubbel = i >= merken.length; // herhaling: niet voorlezen
          return merk.logo ? (
            <span
              key={`${merk.naam}-${i}`}
              aria-hidden={dubbel}
              className="flex items-center gap-3 px-8"
            >
              <img
                src={merk.logo}
                alt={dubbel ? "" : merk.naam}
                loading="lazy"
                decoding="async"
                className={`vx-band-logo w-auto max-w-[11rem] object-contain ${merk.hoog ? "h-14" : "h-8"} ${donker ? "donker" : ""}`}
              />
              {merk.bij && (
                <span
                  className={`whitespace-nowrap text-xl font-black tracking-tight ${donker ? "text-white/75" : "text-slate-500"}`}
                >
                  {merk.bij}
                </span>
              )}
            </span>
          ) : (
            <span
              key={`${merk.naam}-${i}`}
              aria-hidden={dubbel}
              className={`whitespace-nowrap px-7 text-xl font-black tracking-tight ${donker ? "text-white/75" : "text-slate-500"}`}
            >
              {merk.naam}
            </span>
          );
        })}
      </div>
      <button
        type="button"
        onClick={() => setStil(!stil)}
        aria-pressed={stil}
        aria-label={stil ? "Band weer laten lopen" : "Band stilzetten"}
        className={`vx-band-pauze absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border text-xs shadow-sm transition ${
          donker
            ? "border-white/30 bg-slate-950/90 text-white hover:border-white"
            : "border-slate-300 bg-white/95 text-slate-700 hover:border-orange-400"
        }`}
      >
        <span aria-hidden="true">{stil ? "▶" : "❚❚"}</span>
      </button>
    </div>
  );
}
