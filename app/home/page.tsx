import Kop from "../components/nieuw/Kop";
import Voet from "../components/nieuw/Voet";
import {
  AANVRAAG_EVENEMENT,
  AANVRAAG_INSTALLATIE,
} from "../components/nieuw/links";
import KlantenBand from "../components/nieuw/KlantenBand";
import { ALLE_KLANTEN } from "../components/nieuw/merken";
import WhatsAppKeuze from "../components/nieuw/WhatsAppKeuze";
import ContactForm from "../components/ContactForm";
import Verschijn from "../components/nieuw/Verschijn";
import Stroomlijn from "../components/nieuw/Stroomlijn";

// De voorpagina van de nieuwe pagina's: Vortexx in twee delen.
// Nog niet in zoekmachines.
export const metadata = {
  title: "Vortexx Group B.V. | Installatie, klussen en evenementen",
  description:
    "Installatie en klussen in huis en bedrijf, en techniek voor evenementen: netwerk, stroom, werktekeningen en systeemtechniek.",
  robots: { index: false, follow: false },
  openGraph: {
    title: "Vortexx Group B.V. | Installatie, klussen en evenementen",
    locale: "nl_NL",
    type: "website",
  },
};

const redenen = [
  "Duidelijk advies",
  "Netjes afgewerkt",
  "Slimme oplossingen",
  "Korte lijnen",
  "Klaar voor later",
];

export default function Voorstel() {
  return (
    <main lang="nl" className="vx-pagina min-h-screen bg-white text-slate-900">
      <Kop />

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-white to-slate-100" />
        <div className="vx-zweef absolute -left-16 top-6 h-72 w-72 rounded-full bg-orange-200/70 blur-3xl" />
        <div className="vx-zweef-terug absolute -right-10 top-32 h-80 w-80 rounded-full bg-slate-300/60 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-6 pb-10 pt-16 text-center lg:px-8 lg:pt-24">
          <div className="vx-opkomst mb-5 inline-flex items-center rounded-full border border-orange-200 bg-orange-50 px-4 py-2 text-sm font-semibold text-orange-700">
            Duidelijk advies • Netjes gewerkt • Slim geregeld
          </div>
          <h1 className="mx-auto max-w-4xl text-4xl font-black leading-tight tracking-tight text-slate-950 md:text-6xl">
            <span
              className="vx-opkomst block"
              style={{ animationDelay: "120ms" }}
            >
              Techniek die gewoon werkt.
            </span>
            <span
              className="vx-opkomst block text-orange-500"
              style={{ animationDelay: "280ms" }}
            >
              Thuis en op het terrein.
            </span>
          </h1>
          <p
            className="vx-opkomst mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600"
            style={{ animationDelay: "440ms" }}
          >
            Vortexx doet twee dingen: installatie en klussen in huis en bedrijf,
            en techniek voor evenementen. Kies waar je voor komt.
          </p>
        </div>

        <div
          className="vx-opkomst relative mx-auto grid max-w-7xl gap-6 px-6 pb-20 lg:grid-cols-2 lg:px-8"
          style={{ animationDelay: "600ms" }}
        >
          <a
            href="/installatie"
            className="group relative flex min-h-[440px] flex-col justify-end overflow-hidden rounded-[2rem] border border-slate-200 p-8 shadow-xl transition duration-500 hover:-translate-y-2 hover:shadow-2xl lg:p-10"
          >
            <img
              src="/images/klik/keuken-ingang.jpg"
              width={1024}
              height={1536}
              alt="Keuken met strakke afwerking en slimme verlichting"
              className="vx-kenburns absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/55 to-transparent" />
            <div className="relative text-white">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-400">
                Huis en bedrijf
              </p>
              <h2 className="mt-3 text-3xl font-black tracking-tight md:text-4xl">
                Installatie en klussen
              </h2>
              <p className="mt-4 max-w-md text-lg leading-8 text-slate-200">
                Elektra, verlichting, wifi en slimme bediening. Van meterkast
                tot tablet aan de muur.
              </p>
              <span className="mt-6 inline-block text-base font-bold text-orange-400 transition duration-300 group-hover:translate-x-2">
                Bekijk wat we maken →
              </span>
            </div>
          </a>

          <a
            href="/evenementen"
            className="group relative flex min-h-[440px] flex-col justify-end overflow-hidden rounded-[2rem] border border-slate-800 bg-slate-950 p-8 shadow-xl transition duration-500 hover:-translate-y-2 hover:shadow-2xl lg:p-10"
          >
            <div className="vx-zweef absolute -left-10 -top-10 h-64 w-64 rounded-full bg-orange-500/45 blur-3xl" />
            <div className="vx-zweef-terug absolute -right-10 top-10 h-64 w-64 rounded-full bg-sky-500/35 blur-3xl" />
            <div className="vx-zweef absolute bottom-0 left-1/3 h-48 w-48 rounded-full bg-fuchsia-500/20 blur-3xl" />
            <div className="relative text-white">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-400">
                Op het terrein
              </p>
              <h2 className="mt-3 text-3xl font-black tracking-tight md:text-4xl">
                Evenementen
              </h2>
              <p className="mt-4 max-w-md text-lg leading-8 text-slate-200">
                Netwerk en stroom op het terrein, werktekeningen en
                systeemtechniek. Van opbouw tot afbouw.
              </p>
              <span className="mt-6 inline-block text-base font-bold text-orange-400 transition duration-300 group-hover:translate-x-2">
                Bekijk wat we doen →
              </span>
            </div>
          </a>
        </div>
      </section>
      <div className="bg-white pt-8">
        <KlantenBand merken={ALLE_KLANTEN} />
      </div>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <Verschijn className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-4 shadow-sm">
            <img
              src="/images/klik/badkamer.jpg"
              width={1200}
              height={1600}
              loading="lazy"
              decoding="async"
              alt="Badkamerplafond met inbouwspeaker en spots"
              className="h-full max-h-[520px] min-h-[420px] w-full rounded-[1.5rem] object-cover object-center"
            />
          </Verschijn>
          <Verschijn
            vertraging={150}
            className="rounded-[2rem] bg-slate-50 p-8 lg:p-10"
          >
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-500">
              Waarom Vortexx
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">
              Niet alleen netjes gemaakt, maar ook technisch doordacht
            </h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">
              Dezelfde aanpak in een woning als op een festivalterrein: eerst
              goed kijken en tekenen, dan netjes uitvoeren en doormeten.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {redenen.map((reden) => (
                <div
                  key={reden}
                  className="rounded-2xl border border-slate-200 bg-white px-5 py-4 text-base font-semibold text-slate-800 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-orange-300 hover:shadow-md"
                >
                  {reden}
                </div>
              ))}
            </div>
          </Verschijn>
        </div>
      </section>

      <Stroomlijn />

      <section
        id="contact"
        className="relative scroll-mt-28 overflow-hidden bg-slate-950 py-20 text-white"
      >
        <div className="vx-zweef absolute -left-24 top-10 h-72 w-72 rounded-full bg-orange-500/20 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[1fr_0.95fr] lg:px-8">
          <Verschijn>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-400">
              Aanvraag
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-tight md:text-5xl">
              Een klus of een evenement?
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
              Vertel wat er klaar moet zijn en wanneer. We bekijken je aanvraag.
              Kunnen we het doen, dan krijg je een offerte met
              opdrachtbevestiging.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={AANVRAAG_EVENEMENT}
                className="rounded-2xl bg-orange-500 px-6 py-4 text-center text-base font-bold text-white shadow-lg shadow-orange-500/30 transition hover:scale-[1.03]"
              >
                Aanvraag evenement →
              </a>
              <a
                href={AANVRAAG_INSTALLATIE}
                className="rounded-2xl border border-white/30 px-6 py-4 text-center text-base font-bold text-white transition hover:border-white"
              >
                Aanvraag elektra en installatie →
              </a>
            </div>
            <p className="mt-6 text-sm text-slate-400">
              Liever eerst een vraag stellen? Gebruik het formulier op deze
              pagina.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <div className="text-sm text-slate-400">E-mail</div>
                <div className="mt-2 text-lg font-bold">
                  info@vortexxgroup.nl
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <div className="text-sm text-slate-400">Waarvoor</div>
                <div className="mt-2 text-lg font-bold">
                  Installatie, klussen en evenementen
                </div>
              </div>
            </div>
          </Verschijn>
          <Verschijn vertraging={150}>
            <ContactForm />
          </Verschijn>
        </div>
      </section>

      <Voet />
      <WhatsAppKeuze />
    </main>
  );
}
