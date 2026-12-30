interface CardStatsProps {
    titleCard: string,
    valueCard: string | number,
}

export default function CardStats({ titleCard, valueCard }: CardStatsProps) {
    return (
        <div className="relative flex flex-col items-center justify-center overflow-hidden border border-marinho/15 bg-white px-4 py-4 md:items-start">
            <span className="absolute inset-x-0 top-0 h-1 bg-lima" aria-hidden="true" />
            <p className="font-source text-[11px] uppercase tracking-[0.16em] text-nevoa">
                {titleCard}
            </p>
            <span className="mt-2 block font-oswald text-3xl tracking-[0.04em] text-marinho">
                {valueCard}
            </span>
        </div>
    )
}
