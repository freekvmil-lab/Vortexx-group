import "./nieuw.css";
import AanvraagKnop from "./AanvraagKnop";
import { CONTACT, HOME } from "./links";

const menu = [
  { naam: "Installatie en klussen", href: "/installatie" },
  { naam: "Evenementen", href: "/evenementen" },
  { naam: "Webshop", href: "/webshop" },
  { naam: "Contact", href: CONTACT },
];

export default function Kop({
  actief,
  eerst,
}: {
  actief?: string;
  eerst?: "evenement" | "installatie"; // welke aanvraag bovenaan staat in de knop
}) {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <a href={HOME} className="flex items-center gap-2 md:gap-3">
          <img
            src="/images/klik/icoon.png"
            width={192}
            height={192}
            alt="Vortexx Group icoon"
            className="h-10 w-auto object-contain md:h-16"
          />
          <div className="text-sm font-black tracking-tight md:text-lg">
            Vortexx Group B.V.
          </div>
        </a>
        <nav
          aria-label="Hoofdmenu"
          className="hidden items-center gap-7 text-sm font-medium lg:flex"
        >
          {menu.map((m) => (
            <a
              key={m.href}
              href={m.href}
              aria-current={actief === m.href ? "page" : undefined}
              className={`vx-link transition hover:text-orange-500 ${actief === m.href ? "text-orange-500" : ""}`}
            >
              {m.naam}
            </a>
          ))}
        </nav>
        <AanvraagKnop
          eerst={
            eerst ?? (actief === "/installatie" ? "installatie" : "evenement")
          }
        />
      </div>
      <nav
        aria-label="Hoofdmenu"
        className="flex gap-5 overflow-x-auto border-t border-slate-100 px-6 py-3 text-sm font-medium lg:hidden"
      >
        {menu.map((m) => (
          <a
            key={m.href}
            href={m.href}
            aria-current={actief === m.href ? "page" : undefined}
            className={`whitespace-nowrap ${actief === m.href ? "font-bold text-orange-500" : ""}`}
          >
            {m.naam}
          </a>
        ))}
      </nav>
      <div
        className="vx-voortgang absolute inset-x-0 bottom-0"
        aria-hidden="true"
      />
    </header>
  );
}
