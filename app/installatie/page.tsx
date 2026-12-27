import Kop from "../components/nieuw/Kop";
import Voet from "../components/nieuw/Voet";
import KlantenBand from "../components/nieuw/KlantenBand";
import { CERTIFICATEN } from "../components/nieuw/merken";
import WhatsAppKeuze from "../components/nieuw/WhatsAppKeuze";
import { AANVRAAG_INSTALLATIE } from "../components/nieuw/links";
import Verschijn from "../components/nieuw/Verschijn";
import Stroomlijn from "../components/nieuw/Stroomlijn";
import SlimHuis from "../components/nieuw/SlimHuis";
import { BreinIcoon, BreinLijn } from "../components/nieuw/Brein";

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
    "Een slim huis met één brein: licht, gordijnen, klimaat, muziek en energie in één systeem. Met de elektra erbij.",
};

// Wat het brein aanstuurt. Dezelfde namen als in de tekening bovenaan.
const slim = [
  {
    titel: "Licht",
    tekst: "Gaat vanzelf aan waar je bent en dimt mee met de avond.",
  },
  {
    titel: "Gordijnen en zonwering",
    tekst: "Gaan automatisch mee met de zon en het moment van de dag.",
  },
  {
    titel: "Klimaat en ventilatie",
    tekst: "Per kamer de juiste temperatuur en genoeg frisse lucht.",
  },
  {
    titel: "Muziek",
    tekst: "In het hele huis. Spotify per ruimte, of in alle ruimtes tegelijk.",
  },
  {
    titel: "Energie",
    tekst: "Je zonnepanelen, accu en warmtepomp in één overzicht.",
  },
  {
    titel: "Deurbel en toegang",
    tekst: "Zien wie er staat, vanaf het scherm aan de muur.",
  },
];

// De basis eronder, elk met één eigen foto en één zin.
const basis = [
  {
    titel: "Elektra",
    tekst:
      "Stopcontacten, leidingen en groepenkast, netjes aangelegd en doorgemeten.",
    foto: "/images/elektra-renovatie.jpeg",
    alt: "Buizen met bekabeling netjes naast elkaar tussen de balken van een plafond",
  },
  {
    titel: "Verlichting",
    tekst: "Spots en ledlicht, dimbaar en precies waar je het wilt.",
    foto: "/images/klik/badkamer-totaal.jpg",
    alt: "Badkamer met spots, een speaker en een regendouche in het plafond",
  },
  {
    titel: "Klussen",
    tekst:
      "Van een extra stopcontact tot al het installatiewerk bij je verbouwing, netjes afgewerkt.",
    foto: "/images/klik/keuken-boven.jpg",
    alt: "Afgewerkte keuken met inbouwspots in het plafond en een zwarte stalen deur",
  },
];

// Twee dingen die er altijd bij horen, elk met één zin.
const ookNog = [
  {
    titel: "Wifi en netwerk",
    tekst: "Overal goed bereik, bekabeld waar het kan. Met UniFi.",
  },
  {
    titel: "Werktekeningen",
    tekst: "Eerst op tekening: wat komt waar, met welke kabel.",
  },
];

const stappen = [
  {
    titel: "Aanvraag",
    tekst: "Je vertelt wat er klaar moet zijn, in huis of bedrijf.",
  },
  {
    titel: "Overleg",
    tekst:
      "We bellen of komen langs, denken mee en stemmen af wat het beste past.",
  },
  {
    titel: "Offerte",
    tekst:
      "Je krijgt een offerte met opdrachtbevestiging: wat we opleveren, wanneer en wat het kost. Na je akkoord plannen we het in.",
  },
  {
    titel: "Uitvoering",
    tekst: "Wij leggen aan, stellen in en leveren werkend op.",
  },
];

export default function Installatie() {
  return (
    <main lang="nl" className="vx-pagina min-h-screen bg-white text-slate-900">
      <Kop actief="/installatie" />

      <section className="relative overflow-hidden bg-slate-950 text-white">
        <div className="vx-zweef absolute -left-20 -top-20 h-96 w-96 rounded-full bg-orange-500/40 blur-3xl" />
        <div className="vx-zweef-terug absolute -right-20 top-10 h-96 w-96 rounded-full bg-sky-500/30 blur-3xl" />
        <div className="vx-zweef absolute bottom-0 left-1/2 h-72 w-72 rounded-full bg-lime-400/15 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 lg:grid-cols-2 lg:px-8 lg:py-20">
          <div>
            <p className="vx-opkomst text-sm font-bold uppercase tracking-[0.2em] text-orange-400">
              Installatie en klussen
            </p>
            <h1
              className="vx-opkomst mt-3 text-4xl font-black leading-tight tracking-tight md:text-6xl"
              style={{ animationDelay: "140ms" }}
            >
              Eén brein voor je hele huis
            </h1>
            <p
              className="vx-opkomst mt-6 max-w-xl text-lg leading-8 text-slate-300"
              style={{ animationDelay: "300ms" }}
            >
              Licht, gordijnen, klimaat, muziek en energie in één slim systeem.
              Wij leggen de elektra aan en laten alles samenwerken.
            </p>
            <a
              href={AANVRAAG_INSTALLATIE}
              className="vx-opkomst mt-8 inline-block rounded-2xl bg-orange-500 px-6 py-4 text-base font-bold text-white shadow-lg shadow-orange-500/30 transition hover:scale-[1.04]"
              style={{ animationDelay: "460ms" }}
            >
              Aanvraag installatie
            </a>
          </div>
          <div
            className="vx-opkomst mx-auto w-full max-w-2xl"
            style={{ animationDelay: "300ms" }}
          >
            {/* Smal scherm: alleen het huis. Breder: met de schuur erbij. */}
            <div className="sm:hidden">
              <SlimHuis />
            </div>
            <div className="hidden sm:block">
              <SlimHuis schuur />
            </div>
          </div>
        </div>
        <div className="relative">
          <p className="px-6 text-center text-xs font-bold uppercase tracking-[0.2em] text-slate-400">
            Opleidingen en certificaten
          </p>
          <KlantenBand donker merken={CERTIFICATEN} />
        </div>
        <Stroomlijn donker />
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <Verschijn className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-500">
            Slim huis
          </p>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">
            Alles werkt samen
          </h2>
        </Verschijn>
        <div className="mt-10">
          <BreinLijn />
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {slim.map((o, i) => (
            <Verschijn key={o.titel} vertraging={i * 90}>
              <article className="group h-full rounded-[1.75rem] border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-orange-300 hover:shadow-xl">
                <div className="h-1 w-10 rounded-full bg-orange-500 transition-all duration-300 group-hover:w-20" />
                <h3 className="mt-5 text-2xl font-black tracking-tight text-slate-950">
                  {o.titel}
                </h3>
                <p className="mt-4 text-base leading-7 text-slate-600">
                  {o.tekst}
                </p>
              </article>
            </Verschijn>
          ))}
        </div>
      </section>

      <section className="bg-slate-950 py-20 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-2 lg:px-8">
          <Verschijn>
            <BreinIcoon className="vx-brein-klop mb-6 h-16 w-16" />
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-400">
              Loxone Silver Partner
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-tight md:text-5xl">
              Het brein zit in de meterkast
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
              Eén systeem stuurt alles aan. Veel gaat vanzelf, de rest bedien je
              met een schakelaar of een scherm aan de muur. Jij kiest wat erin
              komt.
            </p>
          </Verschijn>
          <Verschijn vertraging={120}>
            <div className="grid grid-cols-5 gap-4">
              <figure className="col-span-5 overflow-hidden rounded-[1.5rem] bg-slate-900 sm:col-span-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/klik/kast-brein.jpg"
                  alt="Binnenkant van een meterkast met een rij aansluitklemmen en daaronder de modules van Loxone"
                  width={730}
                  height={305}
                  loading="lazy"
                  className="vx-toon h-full w-full object-cover"
                />
              </figure>
              <figure className="col-span-5 overflow-hidden rounded-[1.5rem] bg-slate-900 sm:col-span-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/klik/schakelaar-dicht.jpg"
                  alt="Zwarte glazen schakelaar aan de muur"
                  width={480}
                  height={360}
                  loading="lazy"
                  className="vx-toon h-full w-full object-cover"
                />
              </figure>
            </div>
          </Verschijn>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <Verschijn className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-500">
            De basis
          </p>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">
            Eerst goed aangelegd
          </h2>
        </Verschijn>
        <div className="mt-10">
          <BreinLijn />
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {basis.map((o, i) => (
            <Verschijn key={o.titel} vertraging={i * 110}>
              <article className="group h-full overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:border-orange-300 hover:shadow-xl">
                <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={o.foto}
                    alt={o.alt}
                    loading="lazy"
                    className="vx-toon h-full w-full object-cover object-center transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-7">
                  <div className="h-1 w-10 rounded-full bg-orange-500 transition-all duration-300 group-hover:w-20" />
                  <h3 className="mt-5 text-2xl font-black tracking-tight text-slate-950">
                    {o.titel}
                  </h3>
                  <p className="mt-4 text-base leading-7 text-slate-600">
                    {o.tekst}
                  </p>
                </div>
              </article>
            </Verschijn>
          ))}
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {ookNog.map((o, i) => (
            <Verschijn key={o.titel} vertraging={i * 110}>
              <article className="group h-full rounded-[1.75rem] border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-orange-300 hover:shadow-xl">
                <div className="h-1 w-10 rounded-full bg-orange-500 transition-all duration-300 group-hover:w-20" />
                <h3 className="mt-5 text-2xl font-black tracking-tight text-slate-950">
                  {o.titel}
                </h3>
                <p className="mt-4 text-base leading-7 text-slate-600">
                  {o.tekst}
                </p>
              </article>
            </Verschijn>
          ))}
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Verschijn className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-500">
              Werkwijze
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">
              Zo werkt een aanvraag
            </h2>
          </Verschijn>
          <ol className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {stappen.map((s, i) => (
              <li key={s.titel}>
                <Verschijn vertraging={i * 110} className="h-full">
                  <article className="group h-full rounded-[1.75rem] border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">
                    <div className="h-1 w-10 rounded-full bg-orange-500 transition-all duration-300 group-hover:w-20" />
                    <h3 className="mt-5 text-2xl font-black tracking-tight text-slate-950">
                      {s.titel}
                    </h3>
                    <p className="mt-4 text-base leading-7 text-slate-600">
                      {s.tekst}
                    </p>
                  </article>
                </Verschijn>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Voet />
      <WhatsAppKeuze />
    </main>
  );
}
