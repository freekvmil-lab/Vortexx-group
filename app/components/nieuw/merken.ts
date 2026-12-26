// De namen in de banden, op één plek. Staat er bij een naam een logo, dan toont de band het logo;
// anders de naam als tekst.
export interface Merk {
  naam: string;
  logo?: string; // pad onder /public, met doorzichtige achtergrond
  hoog?: boolean; // logo dat hoger dan breed is: iets groter tonen
  bij?: string; // korte tekst achter het logo, bijvoorbeeld de naam van het certificaat
}

// Festivals.
export const FESTIVALS: Merk[] = [
  { naam: "Awakenings", logo: "/images/logos/awakenings.svg" },
  { naam: "Tomorrowland", logo: "/images/logos/tomorrowland.png", hoog: true },
  { naam: "Q-dance", logo: "/images/logos/q-dance.png", hoog: true },
  { naam: "Defqon.1", logo: "/images/logos/defqon1.svg", hoog: true },
];

// Klanten.
export const KLANTEN: Merk[] = [
  { naam: "HWM TV & Events" },
  { naam: "JUR", logo: "/images/logos/jur.svg" },
  { naam: "Bijman" },
  { naam: "Smart Intel" },
  { naam: "Kooijman Elektrotechniek" },
  { naam: "TOC Productions" },
  { naam: "Leenders Rental" },
  { naam: "2 inspire" },
  { naam: "AVL Rent" },
  { naam: "Wlan 4 Rent" },
  { naam: "For Live" },
  { naam: "Aggreko" },
  { naam: "Stand2gether" },
  { naam: "YES Productions" },
  { naam: "Mansveld Expotech" },
  { naam: "Linked" },
  { naam: "Infra Elektrotechniek" },
];

// Door elkaar, zodat festivals en klanten elkaar afwisselen.
export const ALLE_KLANTEN: Merk[] = FESTIVALS.flatMap((f, i) =>
  KLANTEN[i] ? [f, KLANTEN[i]] : [f],
).concat(KLANTEN.slice(FESTIVALS.length));

// Opleidingen en certificaten.
export const CERTIFICATEN: Merk[] = [
  { naam: "VCA" },
  { naam: "Hoogwerker" },
  { naam: "NEN 3140" },
  { naam: "NEN 1010" },
  {
    naam: "UniFi Full Stack Professional",
    logo: "/images/logos/unifi.svg",
    bij: "Full Stack Professional",
  },
  { naam: "Loxone Silver Partner" },
  { naam: "Mbo AV-productie, lichttechnicus" },
  { naam: "Mbo Medewerker ICT" },
];
