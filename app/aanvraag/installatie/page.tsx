import AanvraagPagina from "../../components/nieuw/AanvraagPagina";

export const metadata = {
  title: "Aanvraag elektra en installatie | Vortexx Group B.V.",
  description:
    "Vertel wat je in huis of bedrijf wilt laten maken: elektra, verlichting, slimme bediening of netwerk.",
  robots: { index: false, follow: false },
  openGraph: {
    title: "Aanvraag elektra en installatie | Vortexx Group B.V.",
    description:
      "Vertel wat je in huis of bedrijf wilt laten maken: elektra, verlichting, slimme bediening of netwerk.",
    locale: "nl_NL",
    type: "website",
  },
};

// De vrije en volle dagen komen uit het opdrachtenprogramma: bij elk bezoek opnieuw opbouwen.
export const dynamic = "force-dynamic";

export default function Pagina() {
  return <AanvraagPagina soort="installatie" />;
}
