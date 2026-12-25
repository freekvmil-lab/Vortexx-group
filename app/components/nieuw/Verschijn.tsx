"use client";

import { useEffect, useRef, type ReactNode } from "react";

// Laat een blok rustig in beeld schuiven zodra je er bij het scrollen aankomt.
// Alleen wat bij het openen nog onder beeld staat wacht; wat je al ziet blijft gewoon staan.
export default function Verschijn({
  children,
  vertraging = 0,
  className = "",
}: {
  children: ReactNode;
  vertraging?: number; // milliseconden, om blokken na elkaar te laten komen
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const blok = ref.current;
    if (!blok || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (blok.getBoundingClientRect().top < window.innerHeight) return;

    blok.dataset.wacht = "ja";
    const kijker = new IntersectionObserver(
      (gezien) => {
        if (gezien.some((g) => g.isIntersecting)) {
          blok.dataset.wacht = "nee";
          kijker.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    kijker.observe(blok);
    return () => {
      kijker.disconnect();
      blok.dataset.wacht = "nee";
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`vx-verschijn ${className}`}
      style={{ transitionDelay: `${vertraging}ms` }}
    >
      {children}
    </div>
  );
}
