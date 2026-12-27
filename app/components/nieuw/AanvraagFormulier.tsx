"use client";

import { useForm } from "@formspree/react";
import { useRef, useState, useEffect } from "react";

const MAANDEN = [
  "januari",
  "februari",
  "maart",
  "april",
  "mei",
  "juni",
  "juli",
  "augustus",
  "september",
  "oktober",
  "november",
  "december",
];
const WEEKDAGEN = ["ma", "di", "wo", "do", "vr", "za", "zo"];

// Wat je kunt aanvinken. Bij een evenement gaat het om wat er op het terrein moet staan,
// bij elektra en installatie om wat er in huis of bedrijf gemaakt moet worden.
const ONDERDELEN = {
  evenement: [
    "Netwerk",
    "Stroom",
    "Audio",
    "Licht",
    "Rigging",
    "Werktekeningen",
    "Systeemtechniek",
  ],
  installatie: [
    "Elektra en meterkast",
    "Verlichting",
    "Slimme bediening (Loxone)",
    "Wifi en netwerk",
    "Audio",
    "Ventilatie",
    "Iets anders",
  ],
};
const PANDEN = ["Woning", "Bedrijfspand", "Verbouwing of nieuwbouw"];
// Bij een evenement: welke delen van de klus erbij horen.
const FASES = ["Werkvoorbereiding", "Preppen", "Uitvoering op locatie"];
// Bij een evenement: hoe zeker de dagen bij de klant zijn.
const ZEKERHEID = ["Optie", "Definitief"];
// Bij een evenement: op welk deel van de dag we op het terrein terecht kunnen.
const DAGDELEN = ["Overdag", "’s Avonds", "’s Nachts"];
// Wat aan staat zolang de klant niets heeft aangetikt.
const STANDAARD = ["Overdag"];
// Tot zoveel dagen kun je het dagdeel per dag kiezen.
const MEESTE_DAGEN = 31;

function iso(jaar: number, maand: number, dag: number) {
  return `${jaar}-${String(maand + 1).padStart(2, "0")}-${String(dag).padStart(2, "0")}`;
}

function mooi(dag: string) {
  const [j, m, d] = dag.split("-").map(Number);
  return `${d} ${MAANDEN[m - 1]} ${j}`;
}

const MAANDEN_KORT = [
  "jan",
  "feb",
  "mrt",
  "apr",
  "mei",
  "jun",
  "jul",
  "aug",
  "sep",
  "okt",
  "nov",
  "dec",
];

// Een dag kort, met de weekdag ervoor: "di 12 jan".
function kortDag(dag: string) {
  const [j, m, d] = dag.split("-").map(Number);
  const weekdag =
    WEEKDAGEN[(new Date(Date.UTC(j, m - 1, d)).getUTCDay() + 6) % 7];
  return `${weekdag} ${d} ${MAANDEN_KORT[m - 1]}`;
}

interface Props {
  // Waar de aanvraag heen gaat: het opdrachtenprogramma. Leeg = geen programma bereikbaar;
  // dan gaat de aanvraag via het gewone formulier van de site. De kalender staat er dan ook,
  // maar zonder vrije en volle dagen: die weet alleen het programma.
  actie: string;
  soort: "evenement" | "installatie";
  vandaag: string; // jjjj-mm-dd, volgens het programma
  tot: string; // laatste dag van de kalender
  vol: string[]; // dagen waarop geen ruimte meer is
}

const veld =
  "w-full rounded-2xl border border-slate-300 bg-white px-4 py-3.5 text-slate-900 placeholder:text-slate-400 transition focus:border-orange-400 focus:outline-none focus:ring-4 focus:ring-orange-100";
const kopje = "text-sm font-bold uppercase tracking-[0.2em]";
// Hetzelfde formulier bij Formspree als het contactformulier van de site.
const FORMULIER = "xgopldrl";

// Een aanvinkknop. Wat is aangevinkt gaat als tekst mee in de aanvraag.
function Keuze({
  naam,
  aan,
  wissel,
  donker,
  rond = false,
  klein = false,
  groep,
}: {
  naam: string;
  aan: boolean;
  wissel: () => void;
  donker?: boolean;
  rond?: boolean;
  klein?: boolean; // kleinere knop, voor een rij per dag
  groep?: string; // keuzerondjes die bij elkaar horen
}) {
  const uit = donker
    ? "border-white/20 bg-white/5 text-slate-200 hover:border-white/50"
    : "border-slate-300 bg-white text-slate-700 hover:border-orange-400";
  return (
    <label
      className={`relative cursor-pointer border font-bold transition duration-200 has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-orange-400 ${
        klein
          ? "rounded-xl px-2.5 py-2 text-xs sm:px-3"
          : "rounded-2xl px-4 py-3 text-sm"
      } ${aan ? "border-orange-500 bg-orange-500 text-white shadow-md" : uit}`}
    >
      <input
        type={rond ? "radio" : "checkbox"}
        name={groep}
        value={groep ? naam : undefined}
        checked={aan}
        onChange={wissel}
        className="sr-only"
      />
      {aan ? "✓ " : ""}
      {naam}
    </label>
  );
}

// Het aanvraagformulier. Voor een evenement met de kalender (twee maanden naast elkaar, net als bij het
// boeken van een verblijf); voor elektra en installatie een eigen formulier zonder kalender.
export default function AanvraagFormulier({
  actie,
  soort,
  vandaag,
  tot,
  vol,
}: Props) {
  const [begin, setBegin] = useState("");
  const [eind, setEind] = useState("");
  const [stap, setStap] = useState(0); // hoeveel maanden vooruit gebladerd
  const [onderdelen, setOnderdelen] = useState<string[]>([]);
  const [pand, setPand] = useState("");
  const [toelichting, setToelichting] = useState("");
  const [fases, setFases] = useState<string[]>([]);
  const [zekerheid, setZekerheid] = useState(""); // optie of definitief, vanuit de klant
  // Per gekozen dag: op welk deel van de dag we op het terrein terecht kunnen.
  const [dagdelen, setDagdelen] = useState<Record<string, string[]>>({});
  // Zijn er nog geen dagen bekend, dan geldt de keuze voor de hele aanvraag. Standaard overdag.
  const [dagdeelAlgemeen, setDagdeelAlgemeen] = useState<string[]>(STANDAARD);
  // Een dag waar nog niets is aangetikt neemt de keuze voor de hele aanvraag over.
  const vanDag = (dag: string) => dagdelen[dag] ?? dagdeelAlgemeen;
  const [geenDatum, setGeenDatum] = useState(false); // "de dagen weet ik nog niet"
  const [fout, setFout] = useState("");
  const kalender = useRef<HTMLDivElement>(null);
  const evenement = soort === "evenement";
  const zonderProgramma = !actie;
  const [verzending, verstuur] = useForm(FORMULIER);
  const klaar = useRef<HTMLDivElement>(null);

  // Na het versturen is de pagina ineens veel korter: breng de bevestiging in beeld.
  useEffect(() => {
    if (verzending.succeeded && klaar.current) {
      klaar.current.scrollIntoView({ block: "center" });
      klaar.current.focus({ preventScroll: true });
    }
  }, [verzending.succeeded]);

  const [jaar0, maand0] = vandaag.split("-").map(Number);
  const laatsteStap =
    (Number(tot.slice(0, 4)) - jaar0) * 12 + Number(tot.slice(5, 7)) - maand0;
  const volleDagen = new Set(vol);

  function tik(dag: string) {
    setGeenDatum(false);
    if (!begin || eind) {
      setBegin(dag);
      setEind("");
    } else if (dag < begin) {
      setEind(begin);
      setBegin(dag);
    } else if (dag === begin) {
      setBegin("");
    } else {
      setEind(dag);
    }
  }

  function wisselFase(naam: string) {
    setFases((nu) =>
      nu.includes(naam) ? nu.filter((n) => n !== naam) : [...nu, naam],
    );
  }

  function wisselDagdeel(dag: string, naam: string) {
    setDagdelen((nu) => {
      const lijst = nu[dag] ?? dagdeelAlgemeen;
      return {
        ...nu,
        [dag]: lijst.includes(naam)
          ? lijst.filter((n) => n !== naam)
          : [...lijst, naam],
      };
    });
  }

  // Eén tik voor alle gekozen dagen. Staat het al bij elke dag aan, dan gaat het overal uit.
  function wisselAlleDagen(naam: string) {
    setDagdelen((nu) => {
      const overal = gekozenDagen.every((dag) =>
        (nu[dag] ?? dagdeelAlgemeen).includes(naam),
      );
      const straks = { ...nu };
      for (const dag of gekozenDagen) {
        const lijst = (nu[dag] ?? dagdeelAlgemeen).filter((n) => n !== naam);
        straks[dag] = overal ? lijst : [...lijst, naam];
      }
      return straks;
    });
  }

  function wisselDagdeelAlgemeen(naam: string) {
    setDagdeelAlgemeen((nu) =>
      nu.includes(naam) ? nu.filter((n) => n !== naam) : [...nu, naam],
    );
  }

  // Een evenement zonder dagen versturen kan alleen als je dat bewust aanvinkt.
  function bijVersturen(e: React.FormEvent<HTMLFormElement>) {
    if (evenement && !begin && !geenDatum) {
      e.preventDefault();
      setFout(
        "Kies eerst je dagen in de kalender, of vink aan dat je de dagen nog niet weet.",
      );
      kalender.current?.scrollIntoView({ block: "center", behavior: "smooth" });
      return;
    }
    if (zonderProgramma) verstuur(e);
  }

  function wisselOnderdeel(naam: string) {
    setOnderdelen((nu) =>
      nu.includes(naam) ? nu.filter((n) => n !== naam) : [...nu, naam],
    );
  }

  const laatste = eind || begin;

  // Alle gekozen dagen op een rij, van de eerste tot en met de laatste.
  const gekozenDagen: string[] = [];
  if (begin) {
    const [j, m, d] = begin.split("-").map(Number);
    for (
      let t = Date.UTC(j, m - 1, d);
      gekozenDagen.length < 366;
      t += 86400000
    ) {
      const dag = new Date(t).toISOString().slice(0, 10);
      if (dag > laatste) break;
      gekozenDagen.push(dag);
    }
  }
  // Per dag kiezen kan tot een maand; bij een langere periode geldt de keuze voor alle dagen.
  const perDag = gekozenDagen.length > 0 && gekozenDagen.length <= MEESTE_DAGEN;

  // Wat is aangetikt, in de vaste volgorde van de knoppen.
  function dagdeelTekst(lijst: string[]) {
    return DAGDELEN.filter((d) => lijst.includes(d))
      .join(", ")
      .toLowerCase();
  }

  let dagdeelRegel = "";
  if (evenement && perDag) {
    // Een dag waar alles is uitgezet noemen we ook, anders lijkt hij vergeten.
    const teksten = gekozenDagen.map(
      (dag) => dagdeelTekst(vanDag(dag)) || "niets aangetikt",
    );
    if (teksten.every((t) => t === teksten[0])) {
      dagdeelRegel =
        gekozenDagen.length > 1
          ? `Terrein toegankelijk, alle dagen: ${teksten[0]}`
          : `Terrein toegankelijk: ${teksten[0]}`;
    } else {
      // Dagen achter elkaar met dezelfde keuze komen op één regel: "di 12 t/m do 14 jan".
      const regels: string[] = [];
      for (let a = 0; a < gekozenDagen.length;) {
        let b = a;
        while (b + 1 < gekozenDagen.length && teksten[b + 1] === teksten[a])
          b++;
        regels.push(
          b === a
            ? `- ${kortDag(gekozenDagen[a])}: ${teksten[a]}`
            : `- ${kortDag(gekozenDagen[a])} t/m ${kortDag(gekozenDagen[b])}: ${teksten[a]}`,
        );
        a = b + 1;
      }
      dagdeelRegel = ["Terrein toegankelijk, per dag:", ...regels].join("\n");
    }
  } else if (evenement && (begin || geenDatum)) {
    dagdeelRegel = `Terrein toegankelijk: ${dagdeelTekst(dagdeelAlgemeen) || "niets aangetikt"}`;
  }
  const volInKeuze =
    begin !== "" && vol.some((dag) => dag >= begin && dag <= laatste);

  const dagenVoluit = !begin
    ? geenDatum
      ? "nog niet bekend"
      : ""
    : eind
      ? `${mooi(begin)} tot en met ${mooi(eind)}`
      : mooi(begin);

  // De naam van een maand, voor wie de kalender laat voorlezen.
  function maandNaam(s: number) {
    return `${MAANDEN[(maand0 - 1 + s) % 12]} ${jaar0 + Math.floor((maand0 - 1 + s) / 12)}`;
  }

  // Eén maand van de kalender. Stap 0 is deze maand.
  function tekenMaand(s: number) {
    const jaar = jaar0 + Math.floor((maand0 - 1 + s) / 12);
    const maand = (maand0 - 1 + s) % 12;
    const dagenInMaand = new Date(jaar, maand + 1, 0).getDate();
    const leegVooraf = (new Date(jaar, maand, 1).getDay() + 6) % 7; // maandag eerst
    return (
      <div>
        <div className="text-center text-lg font-black capitalize text-slate-950">
          {MAANDEN[maand]} {jaar}
        </div>
        <div className="mt-3 grid grid-cols-7 gap-1.5">
          {WEEKDAGEN.map((w) => (
            <div
              key={w}
              className="pb-1 text-center text-xs font-bold uppercase text-slate-400"
            >
              {w}
            </div>
          ))}
          {Array.from({ length: leegVooraf }, (_, i) => (
            <span key={`leeg-${i}`} />
          ))}
          {Array.from({ length: dagenInMaand }, (_, i) => {
            const dag = iso(jaar, maand, i + 1);
            const voorbij = dag < vandaag;
            const isVol = volleDagen.has(dag);
            const gekozen = begin !== "" && dag >= begin && dag <= laatste;
            const rand = dag === begin || dag === laatste;
            // Zonder programma weten we niet of een dag vrij of vol is: dan zeggen we dat ook niet.
            const stand = voorbij
              ? ", voorbij"
              : zonderProgramma
                ? ""
                : isVol
                  ? ", vol"
                  : ", vrij";
            return (
              <button
                key={dag}
                type="button"
                disabled={voorbij}
                onClick={() => tik(dag)}
                aria-pressed={gekozen}
                aria-label={`${i + 1} ${MAANDEN[maand]}${stand}`}
                className={`flex aspect-square items-center justify-center rounded-xl text-sm font-bold transition duration-200 ${
                  voorbij
                    ? "text-slate-300"
                    : gekozen
                      ? rand
                        ? "scale-105 bg-orange-500 text-white shadow-md shadow-orange-200"
                        : "bg-orange-100 text-orange-700"
                      : zonderProgramma
                        ? "bg-slate-100 text-slate-800 hover:scale-110 hover:bg-orange-100"
                        : isVol
                          ? "bg-slate-100 text-slate-400 line-through hover:bg-slate-200"
                          : "bg-emerald-50 text-emerald-800 hover:scale-110 hover:bg-emerald-100"
                }`}
              >
                {i + 1}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // Het programma kent één veld voor de klus. Daarin zetten we wat is aangevinkt, met de toelichting eronder.
  const werk = [
    !evenement && pand ? `Soort pand: ${pand}` : "",
    onderdelen.length ? `Onderdelen: ${onderdelen.join(", ")}` : "",
    evenement && fases.length ? `Hoort erbij: ${fases.join(", ")}` : "",
    evenement && !begin && geenDatum ? "Dagen: nog niet bekend" : "",
    evenement && begin && zekerheid
      ? `Dagen bij de klant: ${zekerheid.toLowerCase()}`
      : "",
    toelichting.trim(),
    dagdeelRegel,
  ]
    .filter(Boolean)
    .join("\n");

  const gegevens = (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold text-slate-200">
          {evenement ? "Organisatie" : "Bedrijf (of je eigen naam)"}
          <input
            name="bedrijf"
            required
            maxLength={200}
            autoComplete="organization"
            className={veld}
          />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-slate-200">
          Je naam
          <input
            name="contact"
            required
            maxLength={200}
            autoComplete="name"
            className={veld}
          />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-slate-200">
          E-mailadres
          <input
            name={zonderProgramma ? "email" : "mail"}
            type="email"
            required
            maxLength={200}
            autoComplete="email"
            className={veld}
          />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-slate-200">
          Telefoon
          <input
            name="telefoon"
            type="tel"
            maxLength={200}
            autoComplete="tel"
            className={veld}
          />
        </label>
      </div>
      {/* Vangnet tegen robots: een mens ziet dit veld niet en laat het leeg. */}
      <div className="hidden" aria-hidden="true">
        <label>
          Laat dit veld leeg
          <input
            type="text"
            name={zonderProgramma ? "_gotcha" : "website"}
            tabIndex={-1}
            autoComplete="off"
          />
        </label>
      </div>
      <input type="hidden" name="soort" value={soort} />
      {zonderProgramma && (
        <input
          type="hidden"
          name="_subject"
          value={
            evenement
              ? "Aanvraag evenement via de site"
              : "Aanvraag elektra en installatie via de site"
          }
        />
      )}
      <input type="hidden" name="werk" value={werk} />
      <input type="hidden" name="begin" value={evenement ? begin : ""} />
      <input type="hidden" name="eind" value={evenement ? eind : ""} />
      {/* In de mail van het gewone formulier staan de dagen ook voluit. */}
      {zonderProgramma && evenement && (
        <input type="hidden" name="dagen" value={dagenVoluit} />
      )}
      {verzending.errors && (
        <p
          role="alert"
          className="rounded-xl bg-orange-50 px-4 py-3 text-sm font-bold text-orange-800"
        >
          Versturen lukte niet. Probeer het nog een keer, of stuur ons een
          bericht via WhatsApp.
        </p>
      )}
      <button
        type="submit"
        disabled={verzending.submitting}
        className="mt-2 rounded-2xl bg-orange-500 px-6 py-4 text-base font-bold text-white shadow-lg shadow-orange-500/30 transition hover:scale-[1.02] disabled:opacity-60 disabled:hover:scale-100"
      >
        {verzending.submitting ? "Versturen…" : "Aanvraag versturen"}
      </button>
      <p className="text-sm text-slate-400">
        Een aanvraag is nog geen opdracht. We bekijken je aanvraag. Kunnen we
        het doen, dan krijg je een offerte met opdrachtbevestiging. We gebruiken
        wat je hier invult alleen om je aanvraag te beantwoorden.
      </p>
    </>
  );

  if (verzending.succeeded) {
    return (
      <div
        ref={klaar}
        tabIndex={-1}
        role="status"
        className="vx-pop scroll-mt-40 rounded-[2rem] bg-slate-950 p-10 text-center text-white shadow-xl outline-none"
      >
        <div className="text-4xl text-orange-400">✓</div>
        <p className="mt-4 text-2xl font-black">Aanvraag ontvangen</p>
        <p className="mx-auto mt-3 max-w-xl text-base leading-7 text-slate-300">
          We bekijken je aanvraag en nemen contact met je op. Een aanvraag is
          nog geen opdracht.
        </p>
      </div>
    );
  }

  // Zonder programma verstuurt de pagina zelf; anders gaat het formulier rechtstreeks naar het programma.
  const doel = zonderProgramma ? {} : { method: "post", action: actie };

  if (!evenement) {
    // Elektra en installatie: eerst de klus, daarna je gegevens. Geen kalender.
    return (
      <form
        {...doel}
        onSubmit={bijVersturen}
        className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]"
      >
        <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-xl lg:p-8">
          <p className={`${kopje} text-orange-500`}>Je klus</p>
          <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-950">
            Wat wil je laten maken
          </h2>

          <fieldset className="mt-6">
            <legend className="text-sm font-semibold text-slate-700">
              Waar gaat het om (meer mag)
            </legend>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {ONDERDELEN.installatie.map((naam) => (
                <Keuze
                  key={naam}
                  naam={naam}
                  aan={onderdelen.includes(naam)}
                  wissel={() => wisselOnderdeel(naam)}
                />
              ))}
            </div>
          </fieldset>

          <fieldset className="mt-6">
            <legend className="text-sm font-semibold text-slate-700">
              Waar is het
            </legend>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {PANDEN.map((naam) => (
                <Keuze
                  key={naam}
                  naam={naam}
                  aan={pand === naam}
                  wissel={() => setPand(naam)}
                  rond
                  groep="pand"
                />
              ))}
            </div>
          </fieldset>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <label className="grid gap-2 text-sm font-semibold text-slate-700">
              Plaats
              <input
                name="locatie"
                maxLength={200}
                placeholder="Bijvoorbeeld Naarden"
                className={veld}
              />
            </label>
            <label className="grid gap-2 text-sm font-semibold text-slate-700">
              Wanneer ongeveer
              <input
                name="datums"
                maxLength={200}
                placeholder="Bijvoorbeeld in het voorjaar"
                className={veld}
              />
            </label>
          </div>
          <label className="mt-4 grid gap-2 text-sm font-semibold text-slate-700">
            Vertel wat er klaar moet zijn
            <textarea
              required
              rows={5}
              maxLength={3000}
              value={toelichting}
              onChange={(e) => setToelichting(e.target.value)}
              placeholder="Bijvoorbeeld: de meterkast vervangen en in de woonkamer spots die je kunt dimmen"
              className={veld}
            />
          </label>
        </div>

        <div className="rounded-[2rem] bg-slate-950 p-6 text-white shadow-xl lg:p-8">
          <p className={`${kopje} text-orange-400`}>Je gegevens</p>
          <p className="mt-3 text-base leading-7 text-slate-300">
            Na je aanvraag nemen we contact op om de klus door te nemen.
          </p>
          <div className="mt-5 grid gap-4">{gegevens}</div>
        </div>
      </form>
    );
  }

  // Evenement: links de kalender, rechts wat er moet staan.
  return (
    <form
      {...doel}
      onSubmit={bijVersturen}
      className="grid gap-8 xl:grid-cols-[1.35fr_1fr]"
    >
      <div
        ref={kalender}
        className="scroll-mt-40 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-xl lg:p-8"
      >
        <p className={`${kopje} text-orange-500`}>Wanneer</p>
        <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-950">
          {zonderProgramma ? "Kies je dagen" : "Kijk of we ruimte hebben"}
        </h2>

        <div className="mt-6 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setStap(stap - 1)}
            disabled={stap <= 0}
            aria-label="Vorige maand"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-slate-300 text-lg font-bold transition hover:border-orange-400 hover:text-orange-600 disabled:opacity-30"
          >
            ←
          </button>
          <p className="text-center text-sm font-semibold text-slate-500">
            {!begin
              ? "Tik de eerste dag aan"
              : !eind
                ? "Meer dagen? Tik de laatste dag aan"
                : "Tik opnieuw om te wijzigen"}
          </p>
          <button
            type="button"
            onClick={() => setStap(stap + 1)}
            disabled={stap >= laatsteStap}
            aria-label="Volgende maand"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-slate-300 text-lg font-bold transition hover:border-orange-400 hover:text-orange-600 disabled:opacity-30"
          >
            →
          </button>
        </div>

        {/* Vaste plek die de maand laat voorlezen na het bladeren. */}
        <p className="sr-only" aria-live="polite">
          {maandNaam(stap)}
        </p>

        {/* Twee maanden naast elkaar; op een smal scherm één maand. */}
        <div key={stap} className="vx-pop mt-5 grid gap-8 md:grid-cols-2">
          {tekenMaand(stap)}
          {stap + 1 <= laatsteStap && (
            <div className="hidden md:block">{tekenMaand(stap + 1)}</div>
          )}
        </div>

        <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-600">
          {!zonderProgramma && (
            <>
              <span className="flex items-center gap-2">
                <span className="h-4 w-4 rounded bg-emerald-100" /> vrij
              </span>
              <span className="flex items-center gap-2">
                <span className="h-4 w-4 rounded bg-slate-200" /> vol
              </span>
            </>
          )}
          <span className="flex items-center gap-2">
            <span className="h-4 w-4 rounded bg-orange-500" /> jouw keuze
          </span>
        </div>

        <p
          role="status"
          className="mt-4 min-h-[3rem] text-base font-semibold text-slate-800"
        >
          {!begin &&
            "Tik de eerste dag aan en daarna de laatste dag, opbouw en afbouw meegerekend."}
          {begin &&
            !eind &&
            `Gekozen: ${mooi(begin)}. Tik een laatste dag aan als het meer dagen zijn.`}
          {begin && eind && `Gekozen: ${mooi(begin)} tot en met ${mooi(eind)}.`}
          {volInKeuze && (
            <span className="mt-1 block text-sm font-semibold text-orange-700">
              Op een of meer van deze dagen zitten we vol. Je kunt de aanvraag
              wel versturen; we kijken dan wat er kan.
            </span>
          )}
        </p>
        {zonderProgramma && (
          <p className="mb-4 text-sm leading-6 text-slate-600">
            We laten na je aanvraag weten of we op die dagen kunnen.
          </p>
        )}
        <label className="mt-2 flex cursor-pointer items-center gap-3 text-sm font-semibold text-slate-700">
          <input
            type="checkbox"
            checked={geenDatum}
            onChange={(e) => {
              setGeenDatum(e.target.checked);
              if (e.target.checked) {
                setBegin("");
                setEind("");
              }
              setFout("");
            }}
            className="h-5 w-5 accent-orange-600"
          />
          De dagen weet ik nog niet
        </label>
        {fout && !begin && !geenDatum && (
          <p
            role="alert"
            className="mt-3 rounded-xl bg-orange-50 px-4 py-3 text-sm font-bold text-orange-800"
          >
            {fout}
          </p>
        )}

        {begin && (
          <fieldset className="mt-6">
            <legend className="w-full border-t border-slate-200 pt-5 text-sm font-semibold text-slate-700">
              Zijn deze dagen bij jullie een optie of definitief
            </legend>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {ZEKERHEID.map((naam) => (
                <Keuze
                  key={naam}
                  naam={naam}
                  aan={zekerheid === naam}
                  wissel={() => setZekerheid(naam)}
                  rond
                  groep="zekerheid"
                />
              ))}
            </div>
          </fieldset>
        )}

        <div className="mt-6 border-t border-slate-200 pt-5">
          <h3 className="text-sm font-semibold text-slate-700">
            Wanneer kunnen we op het terrein terecht
          </h3>
          {(begin || geenDatum) && (
            <p className="mt-1 text-sm leading-6 text-slate-600">
              {perDag && gekozenDagen.length > 1
                ? "Standaard staat overdag aan. Is het op een dag anders, pas die dag dan aan. Je kunt meer dan één keuze aantikken."
                : "Standaard staat overdag aan. Je kunt meer dan één keuze aantikken."}
            </p>
          )}

          {!begin && !geenDatum && (
            <p className="mt-3 rounded-xl bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-600">
              Kies eerst je dagen. Daarna kun je dit per dag aangeven.
            </p>
          )}

          {perDag && (
            <div
              className={`mt-3 grid gap-2 ${
                gekozenDagen.length > 8 ? "max-h-96 overflow-y-auto pr-1" : ""
              }`}
            >
              {gekozenDagen.length > 1 && (
                <fieldset className="flex flex-wrap items-center gap-1.5 rounded-2xl bg-orange-50 px-3 py-2.5 sm:gap-2">
                  <legend className="float-left w-full text-sm font-bold text-slate-900 sm:w-24">
                    Alle dagen
                  </legend>
                  {DAGDELEN.map((naam) => (
                    <Keuze
                      key={naam}
                      naam={naam}
                      aan={gekozenDagen.every((dag) =>
                        vanDag(dag).includes(naam),
                      )}
                      wissel={() => wisselAlleDagen(naam)}
                      klein
                    />
                  ))}
                </fieldset>
              )}
              {gekozenDagen.map((dag) => (
                <fieldset
                  key={dag}
                  className="flex flex-wrap items-center gap-1.5 rounded-2xl bg-slate-50 px-3 py-2.5 sm:gap-2"
                >
                  <legend className="float-left w-full text-sm font-bold text-slate-800 sm:w-24">
                    {kortDag(dag)}
                  </legend>
                  {DAGDELEN.map((naam) => (
                    <Keuze
                      key={naam}
                      naam={naam}
                      aan={vanDag(dag).includes(naam)}
                      wissel={() => wisselDagdeel(dag, naam)}
                      klein
                    />
                  ))}
                </fieldset>
              ))}
            </div>
          )}

          {!perDag && (begin || geenDatum) && (
            <fieldset className="mt-3">
              <legend className="sr-only">
                Wanneer kunnen we op het terrein terecht
              </legend>
              <div className="flex flex-wrap gap-2.5">
                {DAGDELEN.map((naam) => (
                  <Keuze
                    key={naam}
                    naam={naam}
                    aan={dagdeelAlgemeen.includes(naam)}
                    wissel={() => wisselDagdeelAlgemeen(naam)}
                  />
                ))}
              </div>
              {begin && (
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Bij meer dan {MEESTE_DAGEN} dagen geldt dit voor de hele
                  periode. Is het per dag anders, zet dat dan bij ‘Vertel wat er
                  klaar moet zijn’.
                </p>
              )}
            </fieldset>
          )}

          <p className="mt-3 text-sm leading-6 text-slate-600">
            Gelden er vaste tijden op het terrein, zet die dan bij opbouw en
            afbouw.
          </p>
        </div>
      </div>

      <div className="rounded-[2rem] bg-slate-950 p-6 text-white shadow-xl lg:p-8">
        <p className={`${kopje} text-orange-400`}>Je evenement</p>
        <fieldset className="mt-4">
          <legend className="text-sm font-semibold text-slate-200">
            Wat moet er staan (meer mag)
          </legend>
          <div className="mt-3 flex flex-wrap gap-2.5">
            {ONDERDELEN.evenement.map((naam) => (
              <Keuze
                key={naam}
                naam={naam}
                aan={onderdelen.includes(naam)}
                wissel={() => wisselOnderdeel(naam)}
                donker
              />
            ))}
          </div>
        </fieldset>
        <fieldset className="mt-5">
          <legend className="text-sm font-semibold text-slate-200">
            Wat hoort erbij (meer mag)
          </legend>
          <div className="mt-3 flex flex-wrap gap-2.5">
            {FASES.map((naam) => (
              <Keuze
                key={naam}
                naam={naam}
                aan={fases.includes(naam)}
                wissel={() => wisselFase(naam)}
                donker
              />
            ))}
          </div>
        </fieldset>

        <div className="mt-5 grid gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-2 text-sm font-semibold text-slate-200">
              Evenement en locatie
              <input
                name="locatie"
                maxLength={200}
                placeholder="Naam en plaats"
                className={veld}
              />
            </label>
            <label className="grid gap-2 text-sm font-semibold text-slate-200">
              Opbouw en afbouw
              <input
                name="datums"
                maxLength={200}
                placeholder="Opbouw klaar vr 16:00, terrein leeg zo 22:00"
                className={veld}
              />
            </label>
          </div>
          <label className="grid gap-2 text-sm font-semibold text-slate-200">
            Vertel wat er klaar moet zijn
            <textarea
              required
              rows={4}
              maxLength={2400}
              value={toelichting}
              onChange={(e) => setToelichting(e.target.value)}
              placeholder="Bijvoorbeeld: netwerk en stroom op het terrein, opgebouwd en na afloop afgebouwd"
              className={veld}
            />
          </label>
          {gegevens}
        </div>
      </div>
    </form>
  );
}
