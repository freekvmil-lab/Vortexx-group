"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

// Aan welke kant van het onderdeel het nummer staat: links, rechts, boven, onder of schuin.
export type Kant = "l" | "r" | "b" | "o" | "lb" | "rb" | "lo" | "ro";

export interface Punt {
  x: number; // plek op de foto in procenten, van links
  y: number; // van boven
  // Met een kant staat het nummer naast het onderdeel, met een lijntje ernaartoe.
  // Zo blijft het onderdeel zelf (een spot, een melder) zichtbaar. Zonder kant staat het nummer erop.
  kant?: Kant;
  titel: string;
  tekst: string;
  lijst?: string[];
}

interface KlikFotoProps {
  src: string;
  alt: string;
  punten: Punt[];
  staand?: boolean; // staande foto: smaller tonen
  breedte?: number; // maat van de foto in beeldpunten
  hoogte?: number;
  lui?: boolean; // pas laden als je er bijna bent
}

// Hoe ver het nummer van het onderdeel af staat, in beeldpunten: [naar rechts, naar beneden, hoek van het lijntje].
const AFSTAND = 40;
const SCHUIN = 28;
const NAAST: Record<Kant, [number, number, number]> = {
  r: [AFSTAND, 0, 0],
  ro: [SCHUIN, SCHUIN, 45],
  o: [0, AFSTAND, 90],
  lo: [-SCHUIN, SCHUIN, 135],
  l: [-AFSTAND, 0, 180],
  lb: [-SCHUIN, -SCHUIN, 225],
  b: [0, -AFSTAND, 270],
  rb: [SCHUIN, -SCHUIN, 315],
};

// Een foto met punten. Tik op een punt en de uitleg springt op de foto zelf open, bij dat punt.
export default function KlikFoto({
  src,
  alt,
  punten,
  staand = false,
  breedte,
  hoogte,
  lui = false,
}: KlikFotoProps) {
  const [actief, setActief] = useState<number | null>(null);
  const punt = actief === null ? null : punten[actief];
  const foto = useRef<HTMLDivElement>(null);
  const kaart = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement | null>(null); // de knop waarmee de uitleg is geopend

  // Sluiten zet de focus terug op de knop waarmee je opende.
  function sluit() {
    setActief(null);
    opener.current?.focus();
  }

  // Escape sluit de uitleg.
  useEffect(() => {
    if (actief === null) return;
    const bijToets = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActief(null);
        opener.current?.focus();
      }
    };
    document.addEventListener("keydown", bijToets);
    return () => document.removeEventListener("keydown", bijToets);
  }, [actief]);

  // Nog een keer op hetzelfde punt tikken sluit de uitleg weer.
  function kies(i: number, knop: HTMLElement) {
    opener.current = knop;
    setActief((nu) => (nu === i ? null : i));
  }

  // Boven de helft van de foto springt de uitleg onder het punt open, daaronder erboven.
  const onder = punt !== null && punt.y < 50;

  // De uitleg blijft altijd binnen de foto, ook op een telefoon waar de foto klein is.
  useLayoutEffect(() => {
    const k = kaart.current;
    const f = foto.current;
    if (!k || !f || punt === null) return;
    const hoog = f.clientHeight;
    // Is de foto lager dan de uitleg (liggende foto op een smalle telefoon), dan schuift de uitleg zelf.
    k.style.maxHeight = `${hoog - 16}px`;
    k.style.overflowY = "auto";
    const eigen = k.offsetHeight;
    const plek = (punt.y / 100) * hoog;
    // Staat het nummer onder of boven het onderdeel, dan schuift de uitleg zoveel verder op.
    const naast = punt.kant ? NAAST[punt.kant][1] : 0;
    const gewild =
      punt.y < 50
        ? plek + Math.max(naast, 0) + 30
        : plek + Math.min(naast, 0) - 30 - eigen;
    const boven = Math.max(8, Math.min(gewild, hoog - eigen - 8));
    k.style.top = `${boven}px`;
    k.style.bottom = "auto";
  }, [actief, punt]);

  // Staat de uitleg buiten beeld of achter de kop (bijvoorbeeld na tikken in de lijst op een telefoon),
  // dan schuift de pagina ernaartoe.
  useEffect(() => {
    const k = kaart.current;
    if (!k || actief === null) return;
    const vak = k.getBoundingClientRect();
    const kop =
      document.querySelector("header")?.getBoundingClientRect().bottom ?? 0;
    if (vak.top < kop + 8 || vak.bottom > window.innerHeight - 8) {
      // Een directe sprong: die werkt altijd, ook als de pagina op de achtergrond staat.
      k.scrollIntoView({ block: "center" });
    }
  }, [actief]);

  return (
    <div
      className={`grid items-center gap-8 ${staand ? "lg:grid-cols-[0.8fr_1.2fr]" : "lg:grid-cols-[1.3fr_0.7fr]"}`}
    >
      <style>{`@keyframes vx-op { from { opacity: 0; transform: scale(0.9); } to { opacity: 1; transform: none; } }
.vx-op { animation: vx-op 0.28s cubic-bezier(0.2, 0.7, 0.2, 1); }
@media (prefers-reduced-motion: reduce) { .vx-op { animation: none; } }`}</style>

      <div
        className={`min-w-0 rounded-[2rem] border border-slate-200 bg-white p-3 shadow-xl ${staand ? "mx-auto w-full max-w-md" : ""}`}
      >
        <div ref={foto} className="relative">
          <img
            src={src}
            alt={alt}
            width={breedte}
            height={hoogte}
            loading={lui ? "lazy" : undefined}
            decoding="async"
            onClick={() => setActief(null)}
            className="block h-auto w-full rounded-[1.5rem]"
          />

          {punten.map((p, i) => {
            const [dx, dy, hoek] = p.kant ? NAAST[p.kant] : [0, 0, 0];
            return (
              <div
                key={p.titel}
                className="absolute z-10"
                style={{ left: `${p.x}%`, top: `${p.y}%` }}
              >
                {p.kant && (
                  <>
                    {/* Het lijntje van het onderdeel naar het nummer. */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute left-0 top-0 h-0.5 origin-left rounded-full bg-orange-500 shadow-[0_0_0_1px_rgba(255,255,255,0.85)]"
                      style={{
                        width: AFSTAND,
                        transform: `translateY(-50%) rotate(${hoek}deg)`,
                      }}
                    />
                    {/* Het puntje dat het onderdeel aanwijst. */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute left-0 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-orange-500 shadow"
                    />
                  </>
                )}
                <button
                  type="button"
                  onClick={(e) => kies(i, e.currentTarget)}
                  aria-label={`Punt ${i + 1}: ${p.titel.replace(/\u00ad/g, "")}`}
                  aria-expanded={i === actief}
                  style={{ left: dx, top: dy }}
                  className={`absolute flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white text-sm font-black shadow-lg transition duration-300 hover:scale-110 ${
                    i === actief
                      ? "scale-110 bg-white text-orange-600"
                      : "bg-orange-500 text-white"
                  }`}
                >
                  {actief === null && (
                    <span className="absolute inset-0 animate-ping rounded-full bg-orange-400/60 motion-reduce:hidden" />
                  )}
                  <span className="relative">{i + 1}</span>
                  {/* Ook een tik op het onderdeel zelf opent de uitleg. */}
                  {p.kant && (
                    <span
                      aria-hidden="true"
                      className="absolute h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full"
                      style={{
                        left: `calc(50% - ${dx}px)`,
                        top: `calc(50% - ${dy}px)`,
                      }}
                    />
                  )}
                </button>
              </div>
            );
          })}

          <div aria-live="polite">
            {punt !== null && (
              <div
                key={actief}
                ref={kaart}
                className="vx-op absolute z-20 scroll-mt-40 rounded-2xl bg-white p-5 text-left shadow-2xl shadow-black/30 ring-1 ring-slate-200"
                style={{
                  width: "min(18rem, calc(100% - 1.5rem))",
                  // Midden op het punt, maar nooit buiten de foto. De hoogte wordt hierboven nagemeten.
                  left: `clamp(0.75rem, calc(${punt.x}% - 9rem), calc(100% - 18.75rem))`,
                  transformOrigin: onder ? "top center" : "bottom center",
                  ...(onder
                    ? { top: `calc(${punt.y}% + 1.9rem)` }
                    : { bottom: `calc(${100 - punt.y}% + 1.9rem)` }),
                }}
              >
                <button
                  type="button"
                  onClick={sluit}
                  aria-label="Uitleg sluiten"
                  className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full text-sm text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
                >
                  ✕
                </button>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600">
                  Punt {(actief ?? 0) + 1}
                </p>
                <h3 className="mt-1 pr-6 text-lg font-black tracking-tight text-slate-950">
                  {punt.titel}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {punt.tekst}
                </p>
                {punt.lijst && (
                  <ul className="mt-3 grid gap-1.5">
                    {punt.lijst.map((regel) => (
                      <li
                        key={regel}
                        className="flex items-start gap-2 text-sm font-semibold text-slate-800"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-500" />
                        {regel}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="min-w-0 rounded-[2rem] bg-slate-50 p-5 sm:p-8 lg:p-10">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-600">
          Tik op een punt
        </p>
        <ul className="mt-5 grid gap-3">
          {punten.map((p, i) => (
            <li key={p.titel}>
              <button
                type="button"
                onClick={(e) => kies(i, e.currentTarget)}
                aria-expanded={i === actief}
                className={`flex w-full items-center gap-4 rounded-2xl border px-5 py-4 text-left text-base font-semibold shadow-sm transition ${
                  i === actief
                    ? "border-orange-400 bg-orange-50 text-slate-950"
                    : "border-slate-200 bg-white text-slate-800 hover:border-orange-300"
                }`}
              >
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-black ${
                    i === actief
                      ? "bg-white text-orange-600 ring-2 ring-orange-400"
                      : "bg-orange-500 text-white"
                  }`}
                >
                  {i + 1}
                </span>
                <span className="min-w-0 [overflow-wrap:anywhere]">
                  {p.titel}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
