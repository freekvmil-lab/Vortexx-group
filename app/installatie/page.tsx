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
// Met een kant staat het nummer naast het onderdeel, zodat je het onderdeel zelf blijft zien.
const badkamer: Punt[] = [
  {
    x: 56,
    y: 8.5,
    kant: "ro",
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
    x: 61.5,
    y: 41,
    kant: "r",
    titel: "Speaker in het plafond",
    tekst:
      "Muziek zonder losse boxen. De speaker zit strak in het plafond, achter een witte afdekking. Je bedient hem vanaf je telefoon of de schakelaar.",
    lijst: ["Geen losse boxen", "Geen kabels in het zicht"],
  },
  {
    x: 46,
    y: 53,
    kant: "l",
    titel: "Ventilatie",
    tekst:
      "Het ventiel van de mechanische ventilatie. Voert vocht af na het douchen, zodat de badkamer droog en fris blijft.",
  },
  {
    x: 54.5,
    y: 57.4,
    kant: "r",
    titel: "Licht dat vanzelf aangaat",
    tekst:
      "De spots gaan zacht aan als je binnenloopt. Is er niemand meer, dan doven ze weer.",
    lijst: [
      "'s Nachts alleen een laag, warm licht",
      "Geen schakelaar zoeken in het donker",
    ],
  },
  {
    x: 65.5,
    y: 82,
    kant: "l",
    titel: "Licht in de nis",
    tekst:
      "Ledlicht weggewerkt in de nis van de douche; hier staat het op blauw. Ook dit licht is gekoppeld aan het systeem en hoort bij één lichtplan voor de hele badkamer.",
    lijst: [
      "Gaat mee met de sfeer die je kiest, samen met de spots",
      "Geen losse afstandsbediening",
    ],
  },
  {
    x: 19,
    y: 78.5,
    kant: "rb",
    titel: "Raam met raamcontact",
    tekst:
      "In het kozijn werken we een raamcontact weg; daar zie je niets van. Het huis weet dan of het raam open of dicht is.",
    lijst: [
      "Je ziet in de app welk raam nog open staat",
      "De verwarming kan omlaag zolang het raam open is",
    ],
  },
];

const meterkast: Punt[] = [
  {
    x: 20.5,
    y: 32,
    kant: "lb",
    titel: "Elke kabel een eigen klem",
    tekst:
      "Bovenin krijgt elke kabel een vaste plek. Uitbreiden of een storing zoeken gaat daardoor later een stuk sneller.",
  },
  {
    x: 22.5,
    y: 43,
    kant: "lo",
    titel: "Dimmen en schakelen",
    tekst:
      "Deze modules van Loxone dimmen en schakelen het licht. Elke groep lampen heeft hier zijn eigen uitgang.",
    lijst: ["Loxone", "Te bedienen met schakelaar, tablet en telefoon"],
  },
  {
    x: 30,
    y: 69.5,
    kant: "l",
    titel: "Beveiliging per groep",
    tekst:
      "Onderin zitten de automaten. Elke groep krijgt zijn eigen beveiliging.",
  },
];

// De keuken: alleen punten die op de foto te zien zijn.
const keuken: Punt[] = [
  {
    x: 17.5,
    y: 9,
    kant: "r",
    titel: "Spots in het plafond",
    tekst:
      "Strak in het plafond en dimbaar. Boven het werkblad genoeg licht om te koken, 's avonds zacht.",
    lijst: [
      "Per groep te regelen",
      "Te dimmen vanaf de schakelaar of je telefoon",
    ],
  },
  {
    x: 19.3,
    y: 55,
    kant: "lo",
    titel: "Eén slimme schakelaar",
    tekst:
      "De schakelaar van Loxone. Eén schakelaar met vijf drukpunten, in plaats van vijf losse schakelaars naast elkaar. Het lichtje eronder wijst in het donker de weg.",
    lijst: [
      "Eén tik: het licht aan of een andere sfeer",
      "Twee keer tikken: alles in de kamer uit",
      "Ook voor zonwering en muziek",
    ],
  },
  {
    x: 22.5,
    y: 24.6,
    kant: "r",
    // Met een zacht afbreekstreepje, zodat het woord op een smalle telefoon netjes breekt.
    titel: "Aanwezigheids\u00admelder",
    tekst:
      "Klein in het plafond. Ziet of er iemand in de keuken is: het licht gaat vanzelf aan en weer uit als de ruimte leeg is.",
  },
  {
    x: 66,
    y: 19,
    kant: "l",
    titel: "Ventilatie",
    tekst:
      "Het ventiel van de mechanische ventilatie. Voert kooklucht en vocht af, zodat de lucht in de keuken fris blijft.",
  },
  {
    x: 97,
    y: 47.5,
    kant: "l",
    titel: "Licht onder de kastjes",
    tekst:
      "Licht op het werkblad, weggewerkt onder de bovenkast. Het is gekoppeld aan het systeem en hoort bij één lichtplan voor de hele keuken.",
    lijst: [
      "Gaat mee met de sfeer die je kiest, samen met de spots",
      "Geen los knopje onder de kast",
    ],
  },
];

// De ramen: het raamcontact zit in het kozijn en is op de foto niet te zien.
const ramen: Punt[] = [
  {
    x: 17,
    y: 74,
    kant: "b",
    titel: "Ramen met raamcontact",
    tekst:
      "In het kozijn van een raam of deur kan een raamcontact; daar zie je niets van. Het huis weet dan welk raam of welke deur open staat.",
    lijst: [
      "Je ziet in de app wat nog open staat voor je weggaat",
      "De verwarming kan omlaag zolang een raam open is",
      "Te koppelen aan het alarm",
    ],
  },
  {
    x: 58,
    y: 79.5,
    kant: "r",
    titel: "Zonwering",
    tekst:
      "Jaloezieën, gordijnen en screens met een motor sluiten we aan op het huis. Dan kunnen ze vanzelf dicht als de zon op het raam staat, en daarna weer open.",
    lijst: ["Ook te bedienen met de schakelaar of je telefoon"],
  },
  {
    x: 57.5,
    y: 14,
    kant: "r",
    titel: "Spots, dim to warm",
    tekst:
      "Hoe verder je dimt, hoe warmer het licht wordt. Overdag fris, 's avonds zacht en warm.",
  },
];

const kamers: Kamer[] = [
  {
    naam: "Badkamer",
    kop: "De badkamer",
    tekst:
      "Een strak plafond met alles erin: muziek, ventilatie, licht dat meekleurt en licht dat vanzelf aangaat. Ook het raam kan meedoen.",
    src: "/images/klik/badkamer-totaal.jpg",
    alt: "Badkamer met inbouwspeaker, ventilatie en spots in het plafond, een verlichte nis in de douche en een raam",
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
    alt: "Keuken met inbouwspots, ventilatie en een melder in het plafond, een zwarte schakelaar met een lichtje eronder en licht onder de kastjes",
    punten: keuken,
    breedte: 900,
    hoogte: 1600,
  },
  {
    naam: "Ramen",
    kop: "De ramen",
    tekst:
      "Het huis kan weten welk raam open staat, en de zonwering kan meebewegen met de zon.",
    src: "/images/klik/ramen.jpg",
    alt: "Plafond met een inbouwspot en daaronder grote ramen met opgetrokken zonwering",
    punten: ramen,
    breedte: 1200,
    hoogte: 1056,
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
