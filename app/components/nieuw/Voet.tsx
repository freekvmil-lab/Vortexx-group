import Stroomlijn from "./Stroomlijn";
import {
  AANVRAAG_EVENEMENT,
  AANVRAAG_INSTALLATIE,
  FOTO_CONTACT,
  HOME,
  WHATSAPP,
} from "./links";

const paginas = [
  { naam: "Installatie en klussen", href: "/installatie" },
  { naam: "Evenementen", href: "/evenementen" },
  { naam: "Webshop", href: "/webshop" },
  { naam: "Aanvraag evenement", href: AANVRAAG_EVENEMENT },
  { naam: "Aanvraag elektra en installatie", href: AANVRAAG_INSTALLATIE },
];

// De voet van de nieuwe pagina's.
export default function Voet() {
  return (
    <footer className="bg-slate-950 text-slate-400">
      <Stroomlijn donker />
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 md:grid-cols-3 lg:px-8">
        <div>
          <a href={HOME} className="text-lg font-black text-white">
            Vortexx Group B.V.
          </a>
          <p className="mt-3 max-w-xs text-sm leading-6">
            Installatie en klussen in huis en bedrijf, en techniek voor
            evenementen.
          </p>
          <p className="mt-3 text-sm">Naarden</p>
        </div>
        <nav aria-label="Pagina's" className="grid content-start gap-2 text-sm">
          <div className="mb-1 text-xs font-bold uppercase tracking-[0.2em] text-orange-400">
            Pagina&apos;s
          </div>
          {paginas.map((p) => (
            <a
              key={p.href}
              href={p.href}
              className="w-fit transition hover:text-orange-400"
            >
              {p.naam}
            </a>
          ))}
        </nav>
        <div className="grid content-start gap-2 text-sm">
          <div className="mb-1 text-xs font-bold uppercase tracking-[0.2em] text-orange-400">
            Contact
          </div>
          <div className="mb-2 flex items-center gap-3">
            {FOTO_CONTACT ? (
              <img
                src={FOTO_CONTACT}
                alt="Freek van Mil"
                width={56}
                height={56}
                loading="lazy"
                className="h-14 w-14 rounded-full object-cover ring-2 ring-orange-400/60"
              />
            ) : null}
            <div>
              <p className="font-bold text-white">Freek van Mil</p>
              <p>Je spreekt mij zelf</p>
            </div>
          </div>
          <a
            href="mailto:info@vortexxgroup.nl"
            className="w-fit transition hover:text-orange-400"
          >
            info@vortexxgroup.nl
          </a>
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className="w-fit transition hover:text-orange-400"
          >
            WhatsApp
          </a>
          <a
            href="/algemene-voorwaarden"
            className="w-fit transition hover:text-orange-400"
          >
            Algemene voorwaarden
          </a>
        </div>
      </div>
    </footer>
  );
}
