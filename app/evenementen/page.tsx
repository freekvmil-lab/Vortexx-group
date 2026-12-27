import Kop from "../components/nieuw/Kop";
import Voet from "../components/nieuw/Voet";
import KlantenBand from "../components/nieuw/KlantenBand";
import { ALLE_KLANTEN } from "../components/nieuw/merken";
import WhatsAppKeuze from "../components/nieuw/WhatsAppKeuze";
import { AANVRAAG_EVENEMENT } from "../components/nieuw/links";
import Verschijn from "../components/nieuw/Verschijn";
import Stroomlijn from "../components/nieuw/Stroomlijn";

export const metadata = {
  title: "Evenementen | Vortexx Group B.V.",
  // Nog niet in zoekmachines.
  robots: { index: false, follow: false },
  openGraph: {
    title: "Evenementen | Vortexx Group B.V.",
    locale: "nl_NL",
    type: "website",
  },
  description:
    "Techniek voor evenementen: netwerk, stroom, audio, licht, rigging, werktekeningen en systeemtechniek, van opbouw tot afbouw.",
};

const onderdelen = [
  {
    titel: "Netwerk",
    tekst:
      "Bekabeld en draadloos netwerk over het hele terrein, voor productie, kassa's en show.",
  },
  {
    titel: "Stroom",
    tekst:
      "Stroomverdeling van de bron tot het podium, veilig aangelegd en doorgemeten.",
  },
  {
    titel: "Audio",
    tekst: "Geluidssystemen opgebouwd, aangesloten en goed afgesteld.",
  },
  {
    titel: "Licht",
    tekst: "Lichtinstallaties opgehangen, aangesloten en klaar voor de show.",
  },
  {
    titel: "Rigging",
    tekst:
      "Trussen en takels voor licht en geluid, opgebouwd volgens tekening.",
  },
  {
    titel: "Werktekeningen",
    tekst:
      "Tekeningen waarmee meteen gebouwd kan worden: wat komt waar, met welke kabel.",
  },
  {
    titel: "Systeemtechniek",
    tekst:
      "Systemen opbouwen, instellen en tijdens de show in de lucht houden.",
  },
];

const stappen = [
  {
    nummer: "01",
    titel: "Aanvraag",
    tekst: "Je vertelt wat er op welk moment moet staan en werken.",
  },
  {
    nummer: "02",
    titel: "Overleg",
    tekst:
      "We bellen of komen langs, denken mee en stemmen af wat het beste past.",
  },
  {
    nummer: "03",
    titel: "Offerte",
    tekst:
      "Je krijgt een offerte met opdrachtbevestiging: wat we opleveren, wanneer en wat het kost. Na je akkoord plannen we het in.",
  },
  {
    nummer: "04",
    titel: "Uitvoering",
    tekst: "Wij bouwen op, houden het draaiend en bouwen weer af.",
  },
];

export default function Evenementen() {
  return (
    <main lang="nl" className="vx-pagina min-h-screen bg-white text-slate-900">
      <Kop actief="/evenementen" />

      <section className="relative overflow-hidden bg-slate-950 text-white">
        <div className="vx-zweef absolute -left-20 -top-20 h-96 w-96 rounded-full bg-orange-500/40 blur-3xl" />
        <div className="vx-zweef-terug absolute -right-20 top-10 h-96 w-96 rounded-full bg-sky-500/30 blur-3xl" />
        <div className="vx-zweef absolute bottom-0 left-1/2 h-72 w-72 rounded-full bg-fuchsia-500/20 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
          <p className="vx-opkomst text-sm font-bold uppercase tracking-[0.2em] text-orange-400">
            Evenementen
          </p>
          <h1
            className="vx-opkomst mt-3 max-w-3xl text-4xl font-black leading-tight tracking-tight md:text-6xl"
            style={{ animationDelay: "140ms" }}
          >
            Alles achter de show
          </h1>
          <p
            className="vx-opkomst mt-6 max-w-2xl text-lg leading-8 text-slate-300"
            style={{ animationDelay: "300ms" }}
          >
            Netwerk, stroom, audio, licht en rigging, met werktekeningen en
            systeemtechniek. Van de eerste tekening tot de laatste kabel die
            weer in de kist gaat.
          </p>
          <a
            href={AANVRAAG_EVENEMENT}
            className="vx-opkomst mt-8 inline-block rounded-2xl bg-orange-500 px-6 py-4 text-base font-bold text-white shadow-lg shadow-orange-500/30 transition hover:scale-[1.04]"
            style={{ animationDelay: "460ms" }}
          >
            Aanvraag evenement
          </a>
        </div>
        <div className="relative">
          <KlantenBand donker merken={ALLE_KLANTEN} />
        </div>
        <Stroomlijn donker />
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <Verschijn className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-500">
            Wat we doen
          </p>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">
            Zeven dingen, goed geregeld
          </h2>
        </Verschijn>
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {onderdelen.map((o, i) => (
            <Verschijn
              key={o.titel}
              vertraging={i * 110}
              className={
                i === onderdelen.length - 1 ? "md:col-span-2" : undefined
              }
            >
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
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {stappen.map((s, i) => (
              <Verschijn key={s.nummer} vertraging={i * 110}>
                <article className="h-full rounded-[1.75rem] border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">
                  <div className="text-sm font-black tracking-[0.2em] text-orange-500">
                    {s.nummer}
                  </div>
                  <h3 className="mt-4 text-2xl font-black tracking-tight text-slate-950">
                    {s.titel}
                  </h3>
                  <p className="mt-4 text-base leading-7 text-slate-600">
                    {s.tekst}
                  </p>
                </article>
              </Verschijn>
            ))}
          </div>
        </div>
      </section>

      <Voet />
      <WhatsAppKeuze pagina="evenementen" />
    </main>
  );
}
