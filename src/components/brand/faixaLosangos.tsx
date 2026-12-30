type FaixaLosangosProps = {
  className?: string;
  tone?: "navy" | "lime";
  patternId?: string;
};

export default function FaixaLosangos({
  className = "",
  tone = "navy",
  patternId,
}: FaixaLosangosProps) {
  const background = tone === "navy" ? "#071833" : "#C8FF00";
  const stroke = tone === "navy" ? "#C8FF00" : "#071833";
  const id = patternId ?? (tone === "navy" ? "losangos-navy" : "losangos-lime");

  return (
    <div className={`h-10 w-full overflow-hidden ${className}`} aria-hidden="true">
      <svg className="h-full w-full" preserveAspectRatio="none">
        <defs>
          <pattern id={id} width="56" height="40" patternUnits="userSpaceOnUse">
            <rect width="56" height="40" fill={background} />
            <path d="M28 3 53 20 28 37 3 20Z" fill="none" stroke={stroke} strokeWidth="2.4" />
            <path d="M28 11 41 20 28 29 15 20Z" fill="none" stroke={stroke} strokeWidth="1.8" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${id})`} />
      </svg>
    </div>
  );
}
