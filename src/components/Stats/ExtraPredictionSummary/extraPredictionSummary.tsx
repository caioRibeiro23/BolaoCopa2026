import Link from "next/link";
interface ExtraPredictionSummaryProps {
  userId?: string;
}

export default function ExtraPredictionSummary({ userId }: ExtraPredictionSummaryProps) {
  const href = userId
    ? `/torneio/extras?userId=${encodeURIComponent(userId)}`
    : "/torneio/extras";

  return (
    <Link
      href={href}
      className="mt-1 inline-flex w-fit items-center gap-1 font-source text-xs text-nevoa transition-colors duration-200 hover:text-marinho"
    >
      Ver extras
      <span className="text-[10px] leading-none">→</span>
    </Link>
  );
}