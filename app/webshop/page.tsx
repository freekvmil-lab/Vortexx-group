import Kop from "../components/nieuw/Kop";
import Voet from "../components/nieuw/Voet";
import WhatsAppKeuze from "../components/nieuw/WhatsAppKeuze";
import Verschijn from "../components/nieuw/Verschijn";

export const metadata = {
  title: "Webshop | Vortexx Group B.V.",
  description:
    "Logo's in 3D, je huis als maquette en de wandhouder voor je iPad. Op aanvraag.",
  robots: { index: false, follow: false },
};

// Wat er te koop is. Bestellen gaat op aanvraag: de klant stuurt een bericht.
const producten = [
  {
    naam: "Logo's voor op je bureau",
    tekst: "Je logo in 3D, staand op een voet. In de kleuren van je bedrijf.",
    onderwerp: "Webshop: logo",
  },
  {
    naam: "Logo met licht",
    tekst:
      "Dezelfde voet met een ledstrip erin, op usb. Je logo licht van onderen op.",
    onderwerp: "Webshop: logo met licht",
    binnenkort: true,
  },
  {
    naam: "Je huis als maquette",
    tekst:
      "Je huis op schaal, in een glazen huis. Altijd op aanvraag. Leuk na een verbouwing, renovatie of bij een nieuw pand.",
    onderwerp: "Webshop: modelhuis",
  },
  {
    naam: "Wandhouder voor je iPad",
    tekst:
      "Je scherm strak aan de muur. In zwart of wit. Andere kleur of structuur op aanvraag.",
    onderwerp: "Webshop: wandhouder iPad",
  },
];

const stappen = [
  {
    titel: "Stuur je logo of tekening",
    tekst: "Een bestand of een foto is genoeg om mee te beginnen.",
  },
  {
    titel: "Voorbeeld en prijs",
    tekst: "Je ziet vooraf hoe het wordt en wat het kost.",
  },
  {
    titel: "Wij maken het",
    tekst: "Na je akkoord printen we het en hoor je wanneer het klaar is.",
  },
];

export default function Webshop() {
  return (
    <main lang="nl" className="vx-pagina min-h-screen bg-white text-slate-900">
      <Kop actief="/webshop" />
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-white to-slate-100" />
        <div className="vx-zweef absolute -left-16 top-6 h-72 w-72 rounded-full bg-orange-200/70 blur-3xl" />
        <div className="vx-zweef-terug absolute -right-10 top-24 h-80 w-80 rounded-full bg-slate-300/60 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
          <p className="vx-opkomst text-sm font-bold uppercase tracking-[0.2em] text-orange-500">
            Webshop
          </p>
          <h1
            className="vx-opkomst mt-3 max-w-3xl text-4xl font-black leading-tight tracking-tight text-slate-950 md:text-6xl"
            style={{ animationDelay: "140ms" }}
          >
            Op maat voor je gemaakt
          </h1>
          <p
            className="vx-opkomst mt-6 max-w-2xl text-lg leading-8 text-slate-600"
            style={{ animationDelay: "300ms" }}
          >
            Bestellen gaat op aanvraag. Stuur je logo, tekening of type iPad
            mee. Kunnen we het maken, dan hoor je wat het kost en wanneer het
            klaar is.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {producten.map((product, i) => (
              <Verschijn key={product.naam} vertraging={i * 110}>
                <article className="group flex h-full flex-col rounded-[1.75rem] border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-orange-300 hover:shadow-xl">
                  <div className="h-1 w-10 rounded-full bg-orange-500 transition-all duration-300 group-hover:w-20" />
                  {product.binnenkort && (
                    <p className="mt-4 w-fit rounded-full bg-orange-100 px-3 py-1 text-xs font-bold uppercase tracking-[0.15em] text-orange-700">
                      Binnenkort
                    </p>
                  )}
                  <h2 className="mt-5 text-2xl font-black tracking-tight text-slate-950">
                    {product.naam}
                  </h2>
                  <p className="mb-6 mt-3 text-base leading-7 text-slate-600">
                    {product.tekst}
                  </p>
                  <a
                    href={`mailto:info@vortexxgroup.nl?subject=${encodeURIComponent(product.onderwerp)}`}
                    className="mt-auto inline-block w-fit rounded-2xl bg-orange-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-orange-500/30 transition hover:scale-[1.04]"
                  >
                    Aanvragen
                  </a>
                </article>
              </Verschijn>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Verschijn className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-500">
              Bestellen
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">
              Zo werkt het
            </h2>
          </Verschijn>
          <ol className="mt-10 grid gap-6 md:grid-cols-3">
            {stappen.map((s, i) => (
              <li key={s.titel}>
                <Verschijn vertraging={i * 110} className="h-full">
                  <article className="h-full rounded-[1.75rem] border border-slate-200 bg-white p-7 shadow-sm">
                    <div className="h-1 w-10 rounded-full bg-orange-500" />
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
