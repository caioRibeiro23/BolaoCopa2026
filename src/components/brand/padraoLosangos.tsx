type PadraoLosangosProps = {
  patternId: string;
  className?: string;
};

export default function PadraoLosangos({ patternId, className = "" }: PadraoLosangosProps) {
  return (
    <div className={`pointer-events-none absolute inset-0 opacity-[0.14] ${className}`} aria-hidden="true">
      <svg className="h-full w-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern id={patternId} width="72" height="72" patternUnits="userSpaceOnUse">
            <path d="M36 4 68 36 36 68 4 36Z" fill="none" stroke="#C8FF00" strokeWidth="2" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
}
