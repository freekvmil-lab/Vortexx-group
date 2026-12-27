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

// Dezelfde opzet als de evenementenpagina: vier blokken, elk met één eigen foto en één zin.
const onderdelen = [
  {
    titel: "Elektra",
    tekst:
      "Stopcontacten, leidingen en groepenkast, netjes aangelegd en doorgemeten.",
    foto: "/images/elektra-renovatie.jpeg",
    alt: "Buizen met bekabeling netjes naast elkaar tussen de balken van een plafond",
    plek: "object-center",
  },
  {
    titel: "Verlichting",
    tekst: "Spots en ledlicht, dimbaar en precies waar je het wilt.",
    foto: "/images/klik/badkamer-totaal.jpg",
    alt: "Badkamer met spots, een speaker en een regendouche in het plafond",
    plek: "object-center",
  },
  {
    titel: "Slimme bediening",
    tekst:
      "Licht, gordijnen, klimaat en muziek vanaf één schakelaar per kamer. Met Loxone.",
    foto: "/images/klik/schakelaar.jpg",
    alt: "Zwarte glazen schakelaar aan de muur",
    plek: "object-center",
  },
  {
    titel: "Klussen",
    tekst:
      "Van een extra stopcontact tot al het installatiewerk bij je verbouwing, netjes afgewerkt.",
    foto: "/images/klik/keuken-boven.jpg",
    alt: "Afgewerkte keuken met inbouwspots in het plafond en een zwarte stalen deur",
    plek: "object-center",
  },
];

const ookNog = ["Wifi en netwerk", "Ventilatie", "Werktekeningen"];

const stappen = [
  {
    titel: "Aanvraag",
    tekst: "Je vertelt wat er klaar moet zijn, in huis of bedrijf.",
  },
  {
    titel: "Offerte",
    tekst:
      "Je krijgt een offerte met opdrachtbevestiging: wat we opleveren, wanneer en wat het kost.",
  },
  {
    titel: "Akkoord",
    tekst:
      "Je geeft akkoord op de offerte. Daarna zetten we de klus in de planning.",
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
        <div className="relative mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
          <p className="vx-opkomst text-sm font-bold uppercase tracking-[0.2em] text-orange-400">
            Installatie en klussen
          </p>
          <h1
            className="vx-opkomst mt-3 max-w-3xl text-4xl font-black leading-tight tracking-tight md:text-6xl"
            style={{ animationDelay: "140ms" }}
          >
            Elektra, licht en slimme bediening
          </h1>
          <p
            className="vx-opkomst mt-6 max-w-2xl text-lg leading-8 text-slate-300"
            style={{ animationDelay: "300ms" }}
          >
            In huis en bedrijf. Van de meterkast tot het scherm aan de muur.
          </p>
          <a
            href={AANVRAAG_INSTALLATIE}
            className="vx-opkomst mt-8 inline-block rounded-2xl bg-orange-500 px-6 py-4 text-base font-bold text-white shadow-lg shadow-orange-500/30 transition hover:scale-[1.04]"
            style={{ animationDelay: "460ms" }}
          >
            Aanvraag installatie
          </a>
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
            Wat we doen
          </p>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">
            Vier dingen, goed geregeld
          </h2>
        </Verschijn>
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {onderdelen.map((o, i) => (
            <Verschijn key={o.titel} vertraging={i * 110}>
              <article className="group h-full overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:border-orange-300 hover:shadow-xl">
                <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={o.foto}
                    alt={o.alt}
                    loading="lazy"
                    className={`h-full w-full object-cover transition duration-500 group-hover:scale-105 ${o.plek}`}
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
        <Verschijn>
          <ul className="mt-8 flex flex-wrap items-center gap-2.5">
            <li className="text-sm font-bold text-slate-500">Ook:</li>
            {ookNog.map((naam) => (
              <li
                key={naam}
                className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-bold text-slate-700"
              >
                {naam}
              </li>
            ))}
          </ul>
        </Verschijn>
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
