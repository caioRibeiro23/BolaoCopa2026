interface HistoryResultCardProps {
   status: "exato" | "resultado" | "errado" | "nulo" | "combo" | "um_gol" | "incorreto";
}

const statusStyles: Record<
    HistoryResultCardProps["status"], 
    { label: string; points: string; colorClass: string; bgClass: string; borderClass: string; }
> = {
    exato: {
        label: "Exato",
        points: "+9 pts",
        colorClass: "text-marinho",
        bgClass: "bg-lima",
        borderClass: "border-lima",
    },
    combo: {
        label: "Combo",
        points: "+5 pts",
        colorClass: "text-lima",
        bgClass: "bg-marinho",
        borderClass: "border-marinho",
    },
    resultado: {
        label: "Resultado",
        points: "+3 pts",
        colorClass: "text-marinho",
        bgClass: "bg-white",
        borderClass: "border-marinho",
    },
    um_gol: {
        label: "Um dos Gols",
        points: "+1 pt",
        colorClass: "text-marinho",
        bgClass: "bg-creme",
        borderClass: "border-marinho/30",
    },
    incorreto: {
        label: "Incorreto",
        points: "+0 pts",
        colorClass: "text-[#D7263D]",
        bgClass: "bg-white",
        borderClass: "border-[#D7263D]/40",
    },
    errado: {
        label: "Incorreto",
        points: "+0 pts",
        colorClass: "text-[#D7263D]",
        bgClass: "bg-white",
        borderClass: "border-[#D7263D]/40",
    },
    nulo: {
        label: "Sem Palpite",
        points: "+0 pts",
        colorClass: "text-nevoa",
        bgClass: "bg-creme",
        borderClass: "border-marinho/15",
    }
};

export default function HistoryResultCard({ status }: HistoryResultCardProps) {
    const style = statusStyles[status];

    return (
        <div className="flex w-full flex-col items-center justify-center gap-0.5 md:items-end md:gap-2">
            <div className={`w-fit min-w-18 border px-2 py-1 text-center font-source text-[10px] uppercase tracking-[0.1em] md:w-full md:px-3 md:text-xs ${style.colorClass} ${style.bgClass} ${style.borderClass}`}>
                {style.label}
            </div>
            <span className={`hidden w-full text-center font-source text-xs font-bold md:block ${style.colorClass}`}>{style.points}</span>
        </div>
    );
}
