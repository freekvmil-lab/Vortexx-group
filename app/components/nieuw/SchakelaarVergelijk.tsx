import KlikFoto, { Punt } from "./KlikFoto";

// Echte foto van de schakelaar. De punten wijzen aan wat hij doet en meet.
const PUNTEN: Punt[] = [
  {
    x: 69.4,
    y: 52,
    titel: "Licht",
    tekst:
      "Het grote vlak in het midden. Eén tik: het licht aan of een andere sfeer. Twee keer tikken: alles in de kamer uit.",
  },
  {
    x: 61,
    y: 37,
    titel: "Zonwering",
    tekst: "De twee vlakken links: gordijnen of screens open en dicht.",
  },
  {
    x: 78,
    y: 37,
    titel: "Muziek",
    tekst: "De twee vlakken rechts: de muziek harder en zachter.",
  },
  {
    x: 84.5,
    y: 54,
    titel: "Metingen",
    tekst:
      "De schakelaar meet temperatuur en luchtvochtigheid. Zo kan het huis verwarming, airco en ventilatie regelen, als die zijn aangesloten.",
  },
  {
    x: 70,
    y: 82,
    titel: "Looplicht in het donker",
    tekst:
      "Een zacht lichtje onder de schakelaar wijst in het donker de weg. Kies hierboven bij de foto's Keuken: daar zie je het branden.",
  },
];

const METINGEN = [
  { naam: "Temperatuur", voor: "voor verwarming en airco" },
  { naam: "Luchtvochtigheid", voor: "voor de ventilatie" },
  {
    naam: "CO2",
    voor: "voor frisse lucht, in de uitvoering met CO2-meter",
  },
];

export default function SchakelaarVergelijk() {
  return (
    <div>
      <KlikFoto
        src="/images/klik/schakelaar.jpg"
        alt="Een schakelaar van Loxone aan de wand, naast een gordijn"
        punten={PUNTEN}
        breedte={768}
        hoogte={576}
        lui
      />
      <p className="mt-4 text-sm leading-6 text-slate-500">
        Op de foto staat een eerder model; het huidige ziet er iets anders uit.
        Dit is de gebruikelijke indeling. We stellen hem in zoals jij het wilt.
      </p>
      <h3 className="mt-10 text-sm font-bold uppercase tracking-[0.2em] text-orange-500">
        Wat de schakelaar meet
      </h3>
      <ul className="mt-4 grid gap-4 sm:grid-cols-3">
        {METINGEN.map((meting) => (
          <li
            key={meting.naam}
            className="rounded-2xl border border-slate-200 bg-white p-5"
          >
            <p className="text-lg font-black text-slate-950">{meting.naam}</p>
            <p className="mt-1 text-base leading-7 text-slate-600">
              {meting.voor}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
