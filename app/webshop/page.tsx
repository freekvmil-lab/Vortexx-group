import Kop from "../components/nieuw/Kop";
import Voet from "../components/nieuw/Voet";
import WhatsAppKeuze from "../components/nieuw/WhatsAppKeuze";
import Verschijn from "../components/nieuw/Verschijn";

export const metadata = {
  title: "Webshop | Vortexx Group B.V.",
  description:
    "Logo's in 3D, modelhuizen en de wandhouder voor je iPad. Op aanvraag.",
  robots: { index: false, follow: false },
};

// Wat er te koop is. Bestellen gaat op aanvraag: de klant stuurt een bericht.
const producten = [
  {
    naam: "Logo's",
    tekst: "Je logo in 3D, voor op je bureau of de balie.",
    onderwerp: "Webshop: logo",
  },
  {
    naam: "Modelhuizen",
    tekst: "Je huis of ontwerp op schaal.",
    onderwerp: "Webshop: modelhuis",
  },
  {
    naam: "Wandhouder voor je iPad",
    tekst: "Je scherm strak aan de muur. Eigen ontwerp.",
    onderwerp: "Webshop: wandhouder iPad",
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

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {producten.map((product, i) => (
              <Verschijn key={product.naam} vertraging={i * 110}>
                <article className="group flex h-full flex-col rounded-[1.75rem] border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-orange-300 hover:shadow-xl">
                  <div className="h-1 w-10 rounded-full bg-orange-500 transition-all duration-300 group-hover:w-20" />
                  <h2 className="mt-5 text-2xl font-black tracking-tight text-slate-950">
                    {product.naam}
                  </h2>
                  <p className="mt-3 text-base leading-7 text-slate-600">
                    {product.tekst}
                  </p>
                  <a
                    href={`mailto:info@vortexxgroup.nl?subject=${encodeURIComponent(product.onderwerp)}`}
                    className="mt-6 inline-block w-fit rounded-2xl bg-orange-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-orange-500/30 transition hover:scale-[1.04]"
                  >
                    Aanvragen
                  </a>
                </article>
              </Verschijn>
            ))}
          </div>
        </div>
      </section>
      <Voet />
      <WhatsAppKeuze />
    </main>
  );
}
