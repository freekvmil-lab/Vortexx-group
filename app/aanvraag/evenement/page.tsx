import AanvraagPagina from "../../components/nieuw/AanvraagPagina";

export const metadata = {
  title: "Aanvraag evenement | Vortexx Group B.V.",
  description:
    "Doe een aanvraag voor je evenement: vertel om welke dagen het gaat en wat er moet staan.",
  robots: { index: false, follow: false },
  openGraph: {
    title: "Aanvraag evenement | Vortexx Group B.V.",
    description:
      "Doe een aanvraag voor je evenement: vertel om welke dagen het gaat en wat er moet staan.",
    locale: "nl_NL",
    type: "website",
  },
};

// De vrije en volle dagen komen uit het opdrachtenprogramma: bij elk bezoek opnieuw opbouwen.
export const dynamic = "force-dynamic";

export default function Pagina() {
  return <AanvraagPagina soort="evenement" />;
}
