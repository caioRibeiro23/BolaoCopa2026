interface CardStatsProps {
    titleCard: string,
    valueCard: string | number,
}

export default function CardStats({ titleCard, valueCard }: CardStatsProps) {
    return (
        <div className="flex flex-col items-center justify-center border border-marinho/15 bg-white px-4 py-4 md:items-start">
            <p className="font-source text-[11px] uppercase tracking-[0.16em] text-nevoa">
                {titleCard}
            </p>
            <span className="mt-2 block font-oswald text-3xl tracking-[0.04em] text-marinho">
                {valueCard}
            </span>
        </div>
    )
}
