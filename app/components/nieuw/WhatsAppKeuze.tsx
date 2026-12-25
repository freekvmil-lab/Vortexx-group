"use client";

import { useEffect, useRef, useState } from "react";
import { WHATSAPP } from "./links";

const WHATSAPP_ICOON =
  "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z";

// Wat de stekker zegt, om de beurt.
const ZINNEN = {
  klussen: [
    "Hoi! Vraag over een klus of installatie?",
    "Tik op mij, dan app je ons direct.",
    "Of zoek je techniek voor een evenement?",
  ],
  evenementen: [
    "Hoi! Vraag over een evenement?",
    "Tik op mij, dan app je ons direct.",
    "Of heb je een klus in huis of bedrijf?",
  ],
};

// De WhatsApp-knop is een stuk kabel met een stekker die praat.
// Tik erop en je kiest: WhatsApp, of door naar de andere pagina.
export default function WhatsAppKeuze({
  pagina = "klussen",
}: {
  pagina?: "klussen" | "evenementen";
}) {
  const [open, setOpen] = useState(false);
  const [stap, setStap] = useState(0);
  const [stil, setStil] = useState(false);
  const [wacht, setWacht] = useState(false); // muis of focus op het wolkje: laten staan
  const eerste = useRef<HTMLAnchorElement>(null);
  const knop = useRef<HTMLButtonElement>(null);

  // Bij openen: de eerste keuze krijgt de focus. Escape sluit en zet de focus terug op de stekker.
  useEffect(() => {
    if (!open) return;
    eerste.current?.focus();
    const bijToets = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        knop.current?.focus();
      }
    };
    document.addEventListener("keydown", bijToets);
    return () => document.removeEventListener("keydown", bijToets);
  }, [open]);

  // De stekker praat om de beurt: vier seconden een zin, daarna acht seconden stil. Na twee zinnen
  // houdt hij op. Wie "minder beweging" heeft aangezet, krijgt geen wolkjes.
  const uitgepraat = stap >= 6;
  useEffect(() => {
    if (open || stil || wacht || uitgepraat) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const klok = setInterval(() => setStap((s) => s + 1), 4000);
    return () => clearInterval(klok);
  }, [open, stil, wacht, uitgepraat]);

  const zinnen = ZINNEN[pagina];
  const praat = !open && !stil && stap % 3 === 1;
  const zin = zinnen[Math.floor(stap / 3) % zinnen.length];

  const opEvenementen = pagina === "evenementen";
  const vraag = opEvenementen
    ? "Vraag over een evenement?"
    : "Vraag over een klus of installatie?";
  const anders = opEvenementen
    ? {
        kop: "Voor een klus of installatie?",
        regel: "Ga naar installatie en klussen →",
        href: "/installatie",
      }
    : {
        kop: "Voor een evenement?",
        regel: "Ga naar de evenementenpagina →",
        href: "/evenementen",
      };

  // De stekker staat in de code vóór het venster, zodat je met Tab van de stekker het venster in gaat.
  // Op het scherm staat het venster erboven (flex-col-reverse).
  return (
    <div className="fixed bottom-0 right-2 z-50 flex flex-col-reverse items-end md:right-4">
      <button
        ref={knop}
        type="button"
        onClick={() => setOpen(!open)}
        aria-label="Contact via WhatsApp"
        aria-expanded={open}
        aria-controls="vx-whatsapp-keuze"
        className="group block rounded-t-3xl focus:outline-none focus-visible:ring-4 focus-visible:ring-orange-300"
      >
        <svg
          viewBox="0 0 120 150"
          className="h-28 w-[5.6rem] drop-shadow-[0_8px_14px_rgba(0,0,0,0.35)] transition duration-300 group-hover:-translate-y-1 md:h-36 md:w-[7.2rem]"
          aria-hidden="true"
        >
          <g className="vx-wieg">
            {/* de kabel, komt van onder uit beeld */}
            <path
              d="M94 152 C 96 122, 42 128, 44 100 C 45 88, 60 88, 60 80"
              fill="none"
              stroke="#f97316"
              strokeWidth="8"
              strokeLinecap="round"
            />
            <path
              d="M94 152 C 96 122, 42 128, 44 100 C 45 88, 60 88, 60 80"
              fill="none"
              stroke="#fdba74"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="1 9"
            />
            {/* de pennen */}
            <rect x="42" y="4" width="8" height="22" rx="3.5" fill="#cbd5e1" />
            <rect x="70" y="4" width="8" height="22" rx="3.5" fill="#cbd5e1" />
            {/* de tule en het huis van de stekker */}
            <rect x="51" y="68" width="18" height="15" rx="4" fill="#1e293b" />
            <rect
              x="28"
              y="22"
              width="64"
              height="52"
              rx="18"
              fill="#0f172a"
              stroke="#ffffff"
              strokeWidth="3"
            />
            {/* het gezicht */}
            <g className="vx-oog">
              <circle cx="48" cy="43" r="6.5" fill="#ffffff" />
              <circle cx="72" cy="43" r="6.5" fill="#ffffff" />
              <circle cx="49.5" cy="44" r="2.8" fill="#0f172a" />
              <circle cx="73.5" cy="44" r="2.8" fill="#0f172a" />
            </g>
            {open ? (
              <path
                d="M51 57 Q 60 66 69 57"
                fill="none"
                stroke="#f97316"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            ) : (
              <ellipse
                cx="60"
                cy="59"
                rx="6.5"
                ry="2.6"
                fill="#f97316"
                className={`vx-mond ${praat ? "vx-praat" : ""}`}
              />
            )}
            {/* een vonkje tussen de pennen */}
            <path
              d="M60 2 l-4 8 h5 l-3 8"
              fill="none"
              stroke="#fbbf24"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="vx-vonk"
            />
          </g>
        </svg>
      </button>

      {open && (
        <div
          id="vx-whatsapp-keuze"
          role="dialog"
          aria-label="Contact met Vortexx"
          className="vx-pop relative mb-1 mr-2 w-[280px] max-w-[calc(100vw-1.5rem)] origin-bottom-right rounded-3xl bg-white shadow-2xl shadow-black/25 ring-1 ring-slate-200"
        >
          <div className="rounded-t-3xl bg-slate-950 px-5 py-4 text-white">
            <div className="text-base font-black">Vortexx Group</div>
            <div className="text-xs text-slate-300">
              Waar kunnen we je mee helpen?
            </div>
          </div>
          <div className="grid gap-3 p-4">
            <a
              ref={eerste}
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-2xl border border-slate-200 px-4 py-3 transition hover:border-[#25D366] hover:bg-green-50 focus:border-[#25D366] focus:outline-none"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#25D366]">
                <svg
                  viewBox="0 0 24 24"
                  fill="white"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <path d={WHATSAPP_ICOON} />
                </svg>
              </span>
              <span>
                <span className="block text-sm font-black text-slate-950">
                  {vraag}
                </span>
                <span className="mt-1 block text-sm font-bold text-[#128C7E]">
                  Klik hier voor WhatsApp →
                </span>
              </span>
            </a>
            <a
              href={anders.href}
              className="rounded-2xl border border-slate-200 px-4 py-3 transition hover:border-orange-400 hover:bg-orange-50 focus:border-orange-400 focus:outline-none"
            >
              <div className="text-sm font-black text-slate-950">
                {anders.kop}
              </div>
              <div className="mt-1 text-sm font-bold text-orange-600">
                {anders.regel}
              </div>
            </a>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                knop.current?.focus();
              }}
              className="rounded-2xl px-4 py-2 text-sm font-semibold text-slate-500 transition hover:bg-slate-100"
            >
              Sluiten
            </button>
          </div>
          <span className="absolute -bottom-2 right-9 h-4 w-4 rotate-45 bg-white ring-1 ring-slate-200 [clip-path:polygon(100%_0,100%_100%,0_100%)]" />
        </div>
      )}

      {praat && (
        <div
          key={zin}
          onMouseEnter={() => setWacht(true)}
          onMouseLeave={() => setWacht(false)}
          onFocus={() => setWacht(true)}
          onBlur={() => setWacht(false)}
          className="vx-pop relative mb-1 mr-3 max-w-[220px] origin-bottom-right rounded-2xl bg-white py-3 pl-4 pr-9 text-sm font-semibold text-slate-800 shadow-xl shadow-black/20 ring-1 ring-slate-200"
        >
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="text-left"
          >
            {zin}
          </button>
          <button
            type="button"
            onClick={() => setStil(true)}
            aria-label="De stekker laten zwijgen"
            className="absolute right-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-full text-xs text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            ✕
          </button>
          <span className="absolute -bottom-2 right-8 h-4 w-4 rotate-45 bg-white ring-1 ring-slate-200 [clip-path:polygon(100%_0,100%_100%,0_100%)]" />
        </div>
      )}
    </div>
  );
}
