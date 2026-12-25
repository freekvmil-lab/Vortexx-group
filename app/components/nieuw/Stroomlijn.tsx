// Een kabel over de breedte van de pagina, met een lichtje dat erdoorheen loopt.
export default function Stroomlijn({ donker = false }: { donker?: boolean }) {
  const kabel =
    "M0 20 C 120 2, 240 38, 360 20 S 600 2, 720 20 S 960 38, 1080 20 S 1320 2, 1440 20";
  return (
    <div aria-hidden="true" className={donker ? "bg-slate-950" : "bg-white"}>
      <svg
        viewBox="0 0 1440 40"
        preserveAspectRatio="none"
        className="block h-12 w-full overflow-visible"
      >
        <path
          d={kabel}
          fill="none"
          stroke={donker ? "rgba(255,255,255,0.16)" : "#e2e8f0"}
          strokeWidth="3"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d={kabel}
          pathLength={1000}
          className="vx-stroom"
          fill="none"
          stroke="#f97316"
          strokeWidth="4"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d={kabel}
          pathLength={1000}
          className="vx-stroom vx-stroom-2"
          fill="none"
          stroke="#fbbf24"
          strokeWidth="4"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}
