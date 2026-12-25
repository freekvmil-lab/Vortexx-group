"use client";

import { useState } from "react";
import KlikFoto, { Punt } from "./KlikFoto";

export interface Kamer {
  naam: string; // op de knop
  kop: string;
  tekst: string;
  src: string;
  alt: string;
  punten: Punt[];
  breedte: number;
  hoogte: number;
}

// Per kamer een foto met punten. Kies bovenaan de kamer, tik daarna op een punt.
export default function Kamers({ kamers }: { kamers: Kamer[] }) {
  const [gekozen, setGekozen] = useState(0);
  const kamer = kamers[gekozen];
  return (
    <div>
      <div
        role="group"
        aria-label="Kies een kamer"
        className="flex gap-3 overflow-x-auto pb-2"
      >
        {kamers.map((k, i) => (
          <button
            key={k.naam}
            type="button"
            aria-pressed={i === gekozen}
            onClick={() => setGekozen(i)}
            className={`whitespace-nowrap rounded-full border px-6 py-3 text-base font-bold transition duration-200 ${
              i === gekozen
                ? "border-orange-500 bg-orange-500 text-white shadow-lg shadow-orange-200"
                : "border-slate-300 bg-white text-slate-700 hover:-translate-y-0.5 hover:border-orange-400 hover:text-orange-600"
            }`}
          >
            {k.naam}
          </button>
        ))}
      </div>

      {/* De sleutel zorgt dat een andere kamer opnieuw in beeld komt en dat een open uitleg sluit. */}
      <div key={kamer.naam} className="vx-pop mt-8">
        <div className="mb-8 max-w-3xl" aria-live="polite">
          <h3 className="text-2xl font-black tracking-tight text-slate-950 md:text-4xl">
            {kamer.kop}
          </h3>
          <p className="mt-4 text-lg leading-8 text-slate-600">{kamer.tekst}</p>
        </div>
        <KlikFoto
          src={kamer.src}
          alt={kamer.alt}
          punten={kamer.punten}
          staand
          breedte={kamer.breedte}
          hoogte={kamer.hoogte}
        />
      </div>
    </div>
  );
}
