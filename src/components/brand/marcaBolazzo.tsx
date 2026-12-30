type MarcaBolazzoProps = {
  className?: string;
  tone?: "navy" | "lime" | "cream";
};

export default function MarcaBolazzo({ className, tone = "navy" }: MarcaBolazzoProps) {
  const fill = tone === "lime" ? "#C8FF00" : tone === "cream" ? "#F3F5EA" : "#071833";
  const cut = tone === "navy" ? "#C8FF00" : "#071833";

  return (
    <svg
      viewBox="0 0 80 80"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path d="M40 3.5 76.5 40 40 76.5 3.5 40Z" fill={fill} />
      <path d="M40 16 64 40 40 64 16 40Z" fill={cut} />
      <circle cx="40" cy="40" r="12.5" fill={fill} />
      <circle cx="40" cy="40" r="4.2" fill={cut} />
      <path
        d="M40 27.5c2.4 2.8 2.4 6.2 0 9M40 43.5c2.4 2.8 2.4 6.2 0 9M28.8 36.2c3.2-1.8 6.6-1.8 9.8 0M41.4 43.8c3.2 1.8 6.6 1.8 9.8 0"
        fill="none"
        stroke={cut}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}
