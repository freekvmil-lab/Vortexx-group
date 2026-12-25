import Kop from "../components/nieuw/Kop";
import Voet from "../components/nieuw/Voet";
import WhatsAppKeuze from "../components/nieuw/WhatsAppKeuze";

export const metadata = {
  title: "Webshop | Vortexx Group B.V.",
  description: "De webshop van Vortexx Group is nog niet open.",
  robots: { index: false, follow: false },
};

export default function Webshop() {
  return (
    <main lang="nl" className="vx-pagina min-h-screen bg-white text-slate-900">
      <Kop actief="/webshop" />
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-white to-slate-100" />
        <div className="vx-zweef absolute -left-16 top-6 h-72 w-72 rounded-full bg-orange-200/70 blur-3xl" />
        <div className="vx-zweef-terug absolute -right-10 top-24 h-80 w-80 rounded-full bg-slate-300/60 blur-3xl" />
        <div className="relative mx-auto max-w-4xl px-6 py-28 text-center lg:px-8">
          <p className="vx-opkomst text-sm font-bold uppercase tracking-[0.2em] text-orange-500">
            Webshop
          </p>
          <h1
            className="vx-opkomst mt-3 text-4xl font-black leading-tight tracking-tight text-slate-950 md:text-6xl"
            style={{ animationDelay: "140ms" }}
          >
            De winkel is nog niet open
          </h1>
          <p
            className="vx-opkomst mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600"
            style={{ animationDelay: "300ms" }}
          >
            Zodra de winkel open is, ga je vanaf deze pagina door naar de
            winkel.
          </p>
          <div
            className="vx-opkomst mx-auto mt-10 max-w-xl rounded-[2rem] border border-slate-200 bg-white p-8 text-left shadow-sm"
            style={{ animationDelay: "440ms" }}
          >
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-500">
              Straks te koop
            </p>
            <h2 className="mt-3 text-2xl font-black tracking-tight text-slate-950">
              De wandhouder voor je iPad
            </h2>
            <p className="mt-3 text-base leading-7 text-slate-600">
              Je scherm strak aan de muur. Eigen ontwerp.
            </p>
          </div>
        </div>
      </section>
      <Voet />
      <WhatsAppKeuze />
    </main>
  );
}
