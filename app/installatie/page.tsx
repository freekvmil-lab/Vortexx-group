import Kop from "../components/nieuw/Kop";
import Voet from "../components/nieuw/Voet";
import type { Punt } from "../components/nieuw/KlikFoto";
import Kamers, { Kamer } from "../components/nieuw/Kamers";
import KlantenBand from "../components/nieuw/KlantenBand";
import { CERTIFICATEN } from "../components/nieuw/merken";
import WhatsAppKeuze from "../components/nieuw/WhatsAppKeuze";
import { AANVRAAG_INSTALLATIE } from "../components/nieuw/links";
import Verschijn from "../components/nieuw/Verschijn";
import SchakelaarVergelijk from "../components/nieuw/SchakelaarVergelijk";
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
    "Elektra, verlichting, wifi en slimme bediening in huis en bedrijf. Kies een kamer, tik op de foto en zie wat erin zit.",
};

// De punten op de foto's: plek in procenten en de uitleg die erbij opent.
const badkamer: Punt[] = [
  {
    x: 45.7,
    y: 37.9,
    titel: "Speaker in het plafond",
    tekst:
      "Muziek zonder losse boxen. De speaker zit strak in het plafond en je bedient hem vanaf je telefoon of de schakelaar.",
    lijst: ["Geen losse boxen", "Geen kabels in het zicht"],
  },
  {
    x: 26.5,
    y: 50.1,
    titel: "Spots, dim to warm",
    tekst:
      "Hoe verder je dimt, hoe warmer het licht wordt. Fel en fris in de ochtend, zacht en warm in de avond.",
    lijst: [
      "Aangestuurd via DALI",
      "Elke groep apart te regelen",
      "Gaat rustig aan en uit",
    ],
  },
  {
    x: 62.5,
    y: 56.9,
    titel: "Licht dat vanzelf aangaat",
    tekst:
      "Deze spots gaan zacht aan als je binnenloopt. Is er niemand meer, dan doven ze weer.",
    lijst: [
      "'s Nachts alleen een laag, warm licht",
      "Geen schakelaar zoeken in het donker",
    ],
  },
];

const meterkast: Punt[] = [
  {
    x: 53,
    y: 32,
    titel: "Elke kabel een eigen klem",
    tekst:
      "Bovenin krijgt elke kabel een vaste plek. Uitbreiden of een storing zoeken gaat daardoor later een stuk sneller.",
  },
  {
    x: 53,
    y: 43,
    titel: "Dimmen en schakelen",
    tekst:
      "Deze modules van Loxone dimmen en schakelen het licht. Elke groep lampen heeft hier zijn eigen uitgang.",
    lijst: ["Loxone", "Te bedienen met schakelaar, tablet en telefoon"],
  },
  {
    x: 52,
    y: 70,
    titel: "Beveiliging per groep",
    tekst:
      "Onderin zitten de automaten. Elke groep krijgt zijn eigen beveiliging.",
  },
];

// De keuken: alleen punten die op de foto te zien zijn.
const keuken: Punt[] = [
  {
    x: 13.3,
    y: 8.5,
    titel: "Spots in het plafond",
    tekst:
      "Strak in het plafond en dimbaar. Boven het werkblad genoeg licht om te koken, 's avonds zacht.",
    lijst: [
      "Per groep te regelen",
      "Te dimmen vanaf de schakelaar of je telefoon",
    ],
  },
  {
    x: 21,
    y: 55.5,
    titel: "Eén slimme schakelaar",
    tekst:
      "De schakelaar van Loxone. Eén schakelaar met vijf drukpunten, in plaats van vijf losse schakelaars naast elkaar.",
    lijst: [
      "Eén tik: het licht aan of een andere sfeer",
      "Twee keer tikken: alles in de kamer uit",
      "Ook voor zonwering en muziek",
    ],
  },
  {
    x: 20,
    y: 24.5,
    titel: "Aanwezigheidsmelder",
    tekst:
      "Klein in het plafond. Ziet of er iemand in de keuken is: het licht gaat vanzelf aan en weer uit als de ruimte leeg is.",
  },
  {
    x: 71.5,
    y: 19,
    titel: "Ventilatie",
    tekst:
      "Het ventiel van de mechanische ventilatie. Voert kooklucht en vocht af, zodat de lucht in de keuken fris blijft.",
  },
  {
    x: 94,
    y: 46.5,
    titel: "Licht onder de kastjes",
    tekst: "Licht op het werkblad, weggewerkt onder de bovenkast.",
  },
];

const kamers: Kamer[] = [
  {
    naam: "Badkamer",
    kop: "De badkamer",
    tekst:
      "Een strak plafond met alles erin: muziek, licht dat meekleurt en licht dat vanzelf aangaat.",
    src: "/images/klik/badkamer.jpg",
    alt: "Badkamerplafond met inbouwspeaker en spots",
    punten: badkamer,
    breedte: 1200,
    hoogte: 1600,
  },
  {
    naam: "Keuken",
    kop: "De keuken",
    tekst:
      "Licht op de plekken waar je het nodig hebt, zonder dat je de techniek ziet.",
    src: "/images/klik/keuken.jpg",
    alt: "Keuken met inbouwspots, licht onder de kastjes en een lampje laag in de wand",
    punten: keuken,
    breedte: 900,
    hoogte: 1600,
  },
  {
    naam: "De kast",
    kop: "Een kast in opbouw",
    tekst:
      "Een kast terwijl we hem opbouwen. We denken hem eerst helemaal uit; daarna gaat hij pas aan de muur.",
    src: "/images/klik/meterkast.jpg",
    alt: "Kast in opbouw, met klemmen, besturing en automaten",
    punten: meterkast,
    breedte: 900,
    hoogte: 1600,
  },
];

const diensten = [
  {
    titel: "Elektra",
    tekst:
      "Meterkast, groepen en bekabeling. Nieuw aanleggen, vernieuwen of uitbreiden.",
  },
  {
    titel: "Verlichting",
    tekst:
      "Spots, ledstrips en sfeerlicht. Dimbaar, dim to warm en per groep te regelen via DALI.",
  },
  {
    titel: "Slimme bediening",
    tekst:
      "Licht, klimaat, zonwering en muziek op één schakelaar, tablet of telefoon.",
  },
  {
    titel: "Wifi en netwerk",
    tekst:
      "Stabiel netwerk door het hele huis of bedrijf, bekabeld en draadloos.",
  },
  {
    titel: "Ventilatie",
    tekst:
      "Mechanische ventilatie die meeloopt met wat er in huis gebeurt: harder bij douchen en koken, daarna weer zacht.",
  },
  {
    titel: "Klussen",
    tekst:
      "Losse klussen netjes uitgevoerd: een laadpunt, een extra groep, een ruimte opnieuw bedraden.",
  },
  {
    titel: "Werktekeningen",
    tekst:
      "Eerst tekenen wat waar komt. Dan weet iedereen op de bouw waar hij aan toe is.",
  },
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
            Kies een kamer, tik op de foto en zie wat erin zit
          </h1>
          <p
            className="vx-opkomst mt-6 max-w-2xl text-lg leading-8 text-slate-600"
            style={{ animationDelay: "300ms" }}
          >
            Een mooi plafond laat niet zien hoeveel techniek erachter zit.
            Daarom laten we het je zien: tik op een punt en je leest wat we op
            zo&apos;n plek maken.
          </p>
        </div>
      </section>

      <div className="vx-opkomst" style={{ animationDelay: "380ms" }}>
        <p className="px-6 text-center text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
          {" "}
          Opleidingen en certificaten
        </p>
        <KlantenBand merken={CERTIFICATEN} />
      </div>

      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="vx-opkomst" style={{ animationDelay: "460ms" }}>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-500">
            Per kamer
          </p>
          <h2 className="mb-6 mt-3 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">
            Kies een kamer
          </h2>
          <Kamers kamers={kamers} />
        </div>
      </section>

      <Stroomlijn />

      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <Verschijn>
          <div className="relative overflow-hidden rounded-[2rem] bg-slate-950 px-8 py-10 text-white lg:px-12">
            <div className="vx-zweef absolute -left-16 -top-16 h-64 w-64 rounded-full bg-lime-400/15 blur-3xl" />
            <div className="relative flex flex-col justify-center">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-400">
                Loxone Silver Partner
              </p>
              <h2 className="mt-4 text-3xl font-black tracking-tight md:text-4xl">
                Een rij schakelaars naast de deur is verleden tijd
              </h2>
              <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">
                Wij denken vooruit. De basis is aanwezigheid: het huis weet in
                welke kamer je bent en regelt licht, klimaat en muziek vanzelf.
                Wil je zelf iets kiezen, dan doe je dat op één scherm aan de
                muur of met één slimme schakelaar per kamer.
              </p>
              <ul className="mt-8 grid gap-4 md:grid-cols-3">
                {[
                  {
                    titel: "Aanwezigheid is de basis",
                    tekst:
                      "Een melder in het plafond. Licht aan als je binnenkomt, uit als de kamer leeg is.",
                  },
                  {
                    titel: "Eén scherm aan de muur",
                    tekst:
                      "Het hele huis op één plek: licht, klimaat, muziek en wie er voor de deur staat.",
                  },
                  {
                    titel: "Eén schakelaar per kamer",
                    tekst:
                      "Vijf drukpunten in plaats van vijf schakelaars. Twee keer tikken en alles gaat uit.",
                  },
                ].map((punt) => (
                  <li
                    key={punt.titel}
                    className="rounded-2xl border border-white/10 bg-white/5 p-5"
                  >
                    <p className="text-lg font-black text-white">
                      {punt.titel}
                    </p>
                    <p className="mt-2 text-base leading-7 text-slate-300">
                      {punt.tekst}
                    </p>
                  </li>
                ))}
              </ul>
              <h3 className="mt-8 text-sm font-bold uppercase tracking-[0.2em] text-orange-400">
                Alles in één systeem
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2.5">
                {[
                  "Licht",
                  "Gordijnen en zonwering",
                  "Klimaat en ventilatie",
                  "Muziek",
                  "Energie",
                  "Deurbel en toegang",
                ].map((naam) => (
                  <li
                    key={naam}
                    className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-bold text-slate-100"
                  >
                    {naam}
                  </li>
                ))}
              </ul>
              <p className="mt-4 max-w-3xl text-base leading-7 text-slate-300">
                Omdat alles samenwerkt, kan het huis meedenken: gordijnen dicht
                als de zon erop staat, en stroom gebruiken op het moment dat je
                die zelf opwekt.
              </p>
              <p className="mt-8 max-w-3xl text-base leading-7 text-slate-400">
                We bouwen dit met Loxone, waarvan wij Silver Partner zijn.
                Advies, levering, installatie en programmeren komen bij ons uit
                één hand: van de kast tot het scherm aan de muur.
              </p>
            </div>
          </div>
        </Verschijn>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <Verschijn className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-500">
            Eén schakelaar
          </p>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 md:text-4xl">
            Zeven bedieningen worden één schakelaar
          </h2>
          <p className="mt-4 text-lg leading-8 text-slate-600">
            Vijf dimmers, een thermostaat en de bediening van de airco: in een
            gewone kamer hangt de muur vol. Bij ons hangt er één schakelaar. Het
            licht kies je per sfeer. De temperatuur meet hij zelf, zodat
            verwarming en airco vanzelf meeregelen; bijstellen doe je op het
            scherm aan de muur of op je telefoon. Tik op de punten om te zien
            wat hij doet.
          </p>
        </Verschijn>
        <Verschijn className="mt-8">
          <SchakelaarVergelijk />
        </Verschijn>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-8 lg:py-16">
        <Verschijn className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-500">
            Wat we doen
          </p>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">
            Waar we je mee kunnen helpen
          </h2>
        </Verschijn>
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {diensten.map((d, i) => (
            <Verschijn key={d.titel} vertraging={(i % 3) * 110}>
              <article className="group h-full rounded-[1.75rem] border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-orange-300 hover:shadow-xl">
                <div className="h-1 w-10 rounded-full bg-orange-500 transition-all duration-300 group-hover:w-20" />
                <h3 className="mt-5 text-2xl font-black tracking-tight text-slate-950">
                  {d.titel}
                </h3>
                <p className="mt-4 text-base leading-7 text-slate-600">
                  {d.tekst}
                </p>
              </article>
            </Verschijn>
          ))}
        </div>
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
