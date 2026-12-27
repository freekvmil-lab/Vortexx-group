import Kop from "./Kop";
import Voet from "./Voet";
import WhatsAppKeuze from "./WhatsAppKeuze";
import { AANVRAAG_EVENEMENT, AANVRAAG_INSTALLATIE } from "./links";
import AanvraagFormulier from "./AanvraagFormulier";

// De aanvraagpagina. Twee soorten: evenement (met de kalender) en elektra en installatie.

// Het adres waar de kalender en het uitgebreide formulier vandaan komen (OPDRACHTEN_URL).
// Is dat niet ingesteld, dan staat er het gewone formulier.
const PROGRAMMA = process.env.OPDRACHTEN_URL || "";

interface Beschikbaar {
  vandaag: string;
  tot: string;
  vol: string[];
}

// De datum van vandaag in Nederland, als jjjj-mm-dd.
function vandaagHier() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Amsterdam",
  }).format(new Date());
}

// Zonder programma loopt de kalender een jaar vooruit.
function overEenJaar(vandaag: string) {
  return `${Number(vandaag.slice(0, 4)) + 1}${vandaag.slice(4)}`;
}

async function haalBeschikbaar(): Promise<Beschikbaar | null> {
  if (!PROGRAMMA) return null;
  try {
    const antwoord = await fetch(`${PROGRAMMA}/beschikbaar.json`, {
      cache: "no-store",
      signal: AbortSignal.timeout(3000),
    });
    if (!antwoord.ok) return null;
    const b = await antwoord.json();
    const dag = /^\d{4}-\d{2}-\d{2}$/;
    if (!dag.test(b?.vandaag) || !dag.test(b?.tot) || !Array.isArray(b?.vol))
      return null;
    return {
      vandaag: b.vandaag,
      tot: b.tot,
      vol: b.vol.filter((d: unknown) => typeof d === "string" && dag.test(d)),
    };
  } catch {
    return null;
  }
}

export default async function AanvraagPagina({
  soort,
}: {
  soort: "evenement" | "installatie";
}) {
  const evenement = soort === "evenement";
  const beschikbaar = await haalBeschikbaar();
  const tabs = [
    { naam: "Evenement", href: AANVRAAG_EVENEMENT, aan: evenement },
    {
      naam: "Elektra en installatie",
      href: AANVRAAG_INSTALLATIE,
      aan: !evenement,
    },
  ];

  return (
    <main lang="nl" className="vx-pagina min-h-screen bg-white text-slate-900">
      <Kop actief="/aanvraag" eerst={soort} />

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-white to-slate-100" />
        <div className="vx-zweef absolute -right-10 -top-10 h-80 w-80 rounded-full bg-orange-200/70 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-6 pb-20 pt-14 lg:px-8 lg:pt-20">
          <p className="vx-opkomst text-sm font-bold uppercase tracking-[0.2em] text-orange-500">
            Aanvraag doen
          </p>
          <h1
            className="vx-opkomst mt-3 max-w-3xl text-4xl font-black leading-tight tracking-tight text-slate-950 md:text-6xl"
            style={{ animationDelay: "140ms" }}
          >
            {evenement
              ? "Kies je dagen en vertel wat er moet staan"
              : "Vertel wat je wilt laten maken"}
          </h1>
          <p
            className="vx-opkomst mt-6 max-w-2xl text-lg leading-8 text-slate-600"
            style={{ animationDelay: "300ms" }}
          >
            {evenement && !beschikbaar
              ? "Kies je dagen in de kalender en vertel wat er moet staan. We bekijken je aanvraag en laten weten of het op die dagen kan. Kunnen we het doen, dan krijg je een offerte met opdrachtbevestiging."
              : evenement
                ? "In de kalender zie je wanneer we ruimte hebben. We bekijken je aanvraag. Kunnen we het doen, dan krijg je een offerte met opdrachtbevestiging."
                : "Elektra, verlichting, slimme bediening of netwerk in huis of bedrijf. We bekijken je aanvraag. Kunnen we het doen, dan krijg je een offerte met opdrachtbevestiging."}
          </p>

          <nav
            aria-label="Soort aanvraag"
            className="vx-opkomst mt-8 inline-flex flex-wrap gap-2 rounded-[1.25rem] border border-slate-200 bg-white p-1.5 shadow-sm"
            style={{ animationDelay: "380ms" }}
          >
            {tabs.map((tab) => (
              <a
                key={tab.naam}
                href={tab.href}
                aria-current={tab.aan ? "page" : undefined}
                className={`rounded-2xl px-5 py-3 text-sm font-bold transition ${
                  tab.aan
                    ? "bg-slate-950 text-white shadow"
                    : "text-slate-600 hover:bg-orange-50 hover:text-orange-600"
                }`}
              >
                {tab.naam}
              </a>
            ))}
          </nav>

          <div className="vx-opkomst mt-8" style={{ animationDelay: "460ms" }}>
            {/* Is er geen programma bereikbaar, dan verstuurt het formulier via het gewone formulier van de site. */}
            <AanvraagFormulier
              key={soort}
              actie={beschikbaar ? `${PROGRAMMA}/aanvraag` : ""}
              soort={soort}
              vandaag={beschikbaar ? beschikbaar.vandaag : vandaagHier()}
              tot={beschikbaar ? beschikbaar.tot : overEenJaar(vandaagHier())}
              vol={beschikbaar ? beschikbaar.vol : []}
            />
          </div>
        </div>
      </section>

      <Voet />
      <WhatsAppKeuze pagina={evenement ? "evenementen" : "klussen"} />
    </main>
  );
}
