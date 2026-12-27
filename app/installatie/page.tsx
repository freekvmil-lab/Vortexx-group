import Kop from "../components/nieuw/Kop";
import Voet from "../components/nieuw/Voet";
import KlantenBand from "../components/nieuw/KlantenBand";
import { CERTIFICATEN } from "../components/nieuw/merken";
import WhatsAppKeuze from "../components/nieuw/WhatsAppKeuze";
import { AANVRAAG_INSTALLATIE } from "../components/nieuw/links";
import Verschijn from "../components/nieuw/Verschijn";
import Stroomlijn from "../components/nieuw/Stroomlijn";

export const metadata = {
  title: "Installatie en klussen | Vortexx Group B.V.",
  // Nog niet in zoekmachines.
  robots: { index: false, follow: false },
  openGraph: {
    title: "Installatie en klussen | Vortexx Group B.V.",
    locale: "nl_NL",
    type: "website",
  },
  description:
    "Elektra, verlichting, wifi en slimme bediening in huis en bedrijf.",
};

// Eigen foto's van ons werk. Bewust zonder nummers en uitleg: de foto's doen het werk.
const fotos = [
  {
    src: "/images/klik/badkamer-totaal.jpg",
    naam: "Badkamer",
    alt: "Badkamer met spots en een speaker in het plafond en een verlichte nis in de douche",
    breedte: 1200,
    hoogte: 1600,
  },
  {
    src: "/images/klik/ramen.jpg",
    naam: "Woonkamer",
    alt: "Strak plafond met een inbouwspot boven grote ramen",
    breedte: 1200,
    hoogte: 1056,
  },
  {
    src: "/images/klik/keuken-boven.jpg",
    naam: "Keuken",
    alt: "Keuken met inbouwspots in het plafond en een zwarte schakelaar naast de deur",
    breedte: 900,
    hoogte: 900,
  },
  {
    src: "/images/klik/schakelaar.jpg",
    naam: "Eén schakelaar",
    alt: "Zwarte glazen schakelaar aan de muur",
    breedte: 768,
    hoogte: 576,
  },
  {
    src: "/images/klik/meterkast.jpg",
    naam: "Kast in opbouw",
    alt: "Kast in opbouw, met klemmen, besturing en automaten",
    breedte: 900,
    hoogte: 1600,
  },
  {
    src: "/images/verlichting.jpeg",
    naam: "Licht in de nis",
    alt: "Nis in een betegelde wand met blauw ledlicht",
    breedte: 768,
    hoogte: 1024,
  },
  {
    src: "/images/elektra-renovatie.jpeg",
    naam: "Bekabeling",
    alt: "Buizen met bekabeling netjes naast elkaar tussen de balken van een plafond",
    breedte: 768,
    hoogte: 1024,
  },
  {
    src: "/images/klik/laser.jpg",
    naam: "Uitzetten",
    alt: "Open plafond met balken waar de plek van een inbouwdoos met een laser is uitgezet",
    breedte: 1200,
    hoogte: 1600,
  },
];

const diensten = [
  "Elektra",
  "Verlichting",
  "Slimme bediening",
  "Wifi en netwerk",
  "Ventilatie",
  "Klussen",
  "Werktekeningen",
];

const systeem = [
  "Licht",
  "Gordijnen en zonwering",
  "Klimaat en ventilatie",
  "Muziek",
  "Energie",
  "Deurbel en toegang",
];

export default function Installatie() {
  return (
    <main lang="nl" className="vx-pagina min-h-screen bg-white text-slate-900">
      <Kop actief="/installatie" />

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-white to-slate-100" />
        <div className="vx-zweef absolute -right-10 -top-10 h-80 w-80 rounded-full bg-orange-200/70 blur-3xl" />
        <div className="vx-zweef-terug absolute left-1/3 top-40 h-64 w-64 rounded-full bg-slate-300/50 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
          <p className="vx-opkomst text-sm font-bold uppercase tracking-[0.2em] text-orange-500">
            Installatie en klussen
          </p>
          <h1
            className="vx-opkomst mt-3 max-w-3xl text-4xl font-black leading-tight tracking-tight text-slate-950 md:text-6xl"
            style={{ animationDelay: "140ms" }}
          >
            Elektra, licht en slimme bediening
          </h1>
          <p
            className="vx-opkomst mt-6 max-w-2xl text-lg leading-8 text-slate-600"
            style={{ animationDelay: "300ms" }}
          >
            In huis en bedrijf. Van de kast tot het scherm aan de muur.
          </p>
          <ul
            className="vx-opkomst mt-8 flex flex-wrap gap-2.5"
            style={{ animationDelay: "380ms" }}
          >
            {diensten.map((naam) => (
              <li
                key={naam}
                className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-bold text-slate-700"
              >
                {naam}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="vx-opkomst" style={{ animationDelay: "460ms" }}>
        <p className="px-6 text-center text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
          Opleidingen en certificaten
        </p>
        <KlantenBand merken={CERTIFICATEN} />
      </div>

      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <Verschijn>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-500">
            Ons werk
          </p>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">
            Zo ziet het eruit
          </h2>
        </Verschijn>
        {/* Foto's in kolommen, elk op zijn eigen hoogte. */}
        <div className="mt-8 columns-2 gap-4 md:columns-3 lg:gap-6">
          {fotos.map((foto) => (
            <figure
              key={foto.src}
              className="group relative mb-4 break-inside-avoid overflow-hidden rounded-[1.5rem] bg-slate-100 shadow-sm lg:mb-6"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={foto.src}
                alt={foto.alt}
                width={foto.breedte}
                height={foto.hoogte}
                loading="lazy"
                className="block h-auto w-full transition duration-500 group-hover:scale-105"
              />
              <figcaption className="absolute bottom-3 left-3 rounded-full bg-slate-950/75 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-sm sm:text-sm">
                {foto.naam}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <Stroomlijn />

      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <Verschijn>
          <div className="relative overflow-hidden rounded-[2rem] bg-slate-950 px-8 py-10 text-white lg:px-12">
            <div className="vx-zweef absolute -left-16 -top-16 h-64 w-64 rounded-full bg-lime-400/15 blur-3xl" />
            <div className="relative">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-400">
                Loxone Silver Partner
              </p>
              <h2 className="mt-4 text-3xl font-black tracking-tight md:text-4xl">
                Een rij schakelaars naast de deur is verleden tijd
              </h2>
              <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">
                Eén schakelaar per kamer, één scherm aan de muur en licht dat
                vanzelf aangaat. Alles in één systeem.
              </p>
              <ul className="mt-6 flex flex-wrap gap-2.5">
                {systeem.map((naam) => (
                  <li
                    key={naam}
                    className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-bold text-slate-100"
                  >
                    {naam}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Verschijn>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20 lg:px-8">
        <Verschijn>
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-orange-500 to-orange-400 px-8 py-10 text-white lg:px-12">
            <div className="vx-zweef-terug absolute -right-10 -top-10 h-56 w-56 rounded-full bg-white/25 blur-3xl" />
            <div className="relative">
              <h2 className="text-3xl font-black tracking-tight md:text-4xl">
                Een klus of installatie laten doen?
              </h2>
              <p className="mt-4 max-w-2xl text-lg leading-8 text-white/90">
                Vertel wat er klaar moet zijn. We bekijken je aanvraag. Kunnen
                we het doen, dan krijg je een offerte met opdrachtbevestiging.
              </p>
              <a
                href={AANVRAAG_INSTALLATIE}
                className="mt-6 inline-block rounded-2xl bg-white px-6 py-4 text-base font-bold text-orange-600 shadow-lg transition hover:scale-[1.04]"
              >
                Aanvraag doen
              </a>
            </div>
          </div>
        </Verschijn>
      </section>

      <Voet />
      <WhatsAppKeuze />
    </main>
  );
}
