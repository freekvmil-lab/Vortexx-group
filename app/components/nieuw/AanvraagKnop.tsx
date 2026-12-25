"use client";

import { useEffect, useRef, useState } from "react";
import { AANVRAAG_EVENEMENT, AANVRAAG_INSTALLATIE } from "./links";

const keuzes = [
  {
    soort: "evenement",
    naam: "Evenement",
    tekst: "Vertel om welke dagen het gaat en wat er moet staan.",
    href: AANVRAAG_EVENEMENT,
  },
  {
    soort: "installatie",
    naam: "Elektra en installatie",
    tekst: "Vertel wat je wilt laten maken en vraag een offerte aan.",
    href: AANVRAAG_INSTALLATIE,
  },
];

// De knop bovenin. Er zijn twee soorten aanvraag, dus de knop opent eerst een kleine keuze.
// "eerst" zet de keuze die bij de pagina hoort bovenaan.
export default function AanvraagKnop({
  eerst = "evenement",
}: {
  eerst?: string;
}) {
  const [open, setOpen] = useState(false);
  const kader = useRef<HTMLDivElement>(null);
  const knop = useRef<HTMLButtonElement>(null);
  const lijst = [...keuzes].sort(
    (a, b) => Number(b.soort === eerst) - Number(a.soort === eerst),
  );

  useEffect(() => {
    if (!open) return;
    const toets = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        knop.current?.focus();
      }
    };
    const buiten = (e: MouseEvent) => {
      if (kader.current && !kader.current.contains(e.target as Node))
        setOpen(false);
    };
    document.addEventListener("keydown", toets);
    document.addEventListener("mousedown", buiten);
    return () => {
      document.removeEventListener("keydown", toets);
      document.removeEventListener("mousedown", buiten);
    };
  }, [open]);

  return (
    <div ref={kader} className="relative">
      <button
        ref={knop}
        type="button"
        aria-expanded={open}
        aria-controls="vx-aanvraag-keuze"
        onClick={() => setOpen(!open)}
        className={`rounded-2xl bg-orange-500 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:scale-[1.04] ${open ? "" : "vx-gloed"}`}
      >
        Offerte aanvragen
        <span
          aria-hidden="true"
          className={`ml-2 inline-block transition-transform ${open ? "rotate-180" : ""}`}
        >
          ▾
        </span>
      </button>
      {open && (
        <div
          id="vx-aanvraag-keuze"
          className="vx-pop absolute right-0 top-full z-50 mt-3 w-[min(21rem,calc(100vw-2rem))] rounded-[1.5rem] border border-slate-200 bg-white p-3 shadow-2xl"
        >
          <p className="px-3 pb-2 pt-1 text-xs font-bold uppercase tracking-[0.2em] text-slate-400">
            Waar gaat het om?
          </p>
          <div className="grid gap-2">
            {lijst.map((k, i) => (
              <a
                key={k.soort}
                href={k.href}
                className={`group rounded-2xl border px-4 py-3 transition hover:-translate-y-0.5 hover:border-orange-400 hover:shadow-md ${
                  i === 0
                    ? "border-orange-200 bg-orange-50"
                    : "border-slate-200 bg-white"
                }`}
              >
                <span className="flex items-center justify-between text-base font-black text-slate-950">
                  {k.naam}
                  <span
                    aria-hidden="true"
                    className="text-orange-500 transition group-hover:translate-x-1"
                  >
                    →
                  </span>
                </span>
                <span className="mt-1 block text-sm leading-6 text-slate-600">
                  {k.tekst}
                </span>
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
