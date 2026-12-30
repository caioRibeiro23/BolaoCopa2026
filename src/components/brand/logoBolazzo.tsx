import MarcaBolazzo from "./marcaBolazzo";

type LogoBolazzoProps = {
  inverted?: boolean;
  compact?: boolean;
};

export default function LogoBolazzo({ inverted = false, compact = false }: LogoBolazzoProps) {
  const titleClass = inverted ? "text-creme" : "text-marinho";
  const subtitleClass = inverted ? "text-lima" : "text-marinho/70";

  return (
    <span className="flex items-center gap-2.5">
      <MarcaBolazzo
        tone={inverted ? "lime" : "navy"}
        className={compact ? "h-9 w-9" : "h-11 w-11"}
      />
      <span className="flex flex-col leading-none">
        <span className={`font-oswald text-[1.65rem] tracking-[0.08em] ${titleClass}`}>
          BOLAZZO
        </span>
        <span className={`font-source text-[0.62rem] font-semibold uppercase tracking-[0.22em] ${subtitleClass}`}>
          Bolão Série A
        </span>
      </span>
    </span>
  );
}
