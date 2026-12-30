'use client'

type PredictionStatus = "exato" | "combo" | "resultado" | "um_gol" | "incorreto" | "nulo";

export interface ParticipantPrediction {
    id: string;
    name: string;
    initials: string;
    predictionHome: number | null;
    predictionAway: number | null;
    status: PredictionStatus;
    points: number;
}

interface PredictionsTableProps {
    predictions: ParticipantPrediction[];
}

const statusStyles: Record<PredictionStatus, { label: string; className: string }> = {
    exato: {
        label: "Exato",
        className: "bg-lima text-marinho",
    },
    resultado: {
        label: "Resultado",
        className: "border border-marinho text-marinho",
    },
    combo: {
        label: "Combo",
        className: "bg-marinho text-lima",
    },
    um_gol: {
        label: "Um gol",
        className: "border border-marinho/30 text-marinho",
    },
    incorreto: {
        label: "Incorreto",
        className: "border border-[#D7263D]/40 text-[#D7263D]",
    },
    nulo: {
        label: "Nulo",
        className: "border border-marinho/15 text-nevoa",
    }
};

function getPointsLabel(points: number) {
    return `${points === 0 ? "+0" : `+${points}`} pts`;
}

function PredictionStatusBadge({ status }: { status: PredictionStatus }) {
    const style = statusStyles[status];

    return (
        <span className={`inline-flex items-center justify-center px-3 py-1 font-source text-[10px] font-bold uppercase tracking-[0.12em] ${style.className}`}>
            {style.label}
        </span>
    );
}

export default function PredictionsTable({ predictions }: PredictionsTableProps) {
    return (
        <div className="flex flex-col overflow-hidden border border-marinho/15 bg-white">
            <div className="hidden min-[541px]:grid min-[541px]:grid-cols-[minmax(0,1fr)_4.5rem_5.5rem_4rem] md:grid-cols-[minmax(0,2fr)_6.5rem_7rem_5rem] gap-3 border-b border-marinho/10 bg-creme px-5 py-4 font-source text-[11px] uppercase tracking-[0.16em] text-nevoa">
                <span>Participante</span>
                <span className="text-center">Palpite</span>
                <span className="text-center">Status</span>
                <span className="text-center">Pontos</span>
            </div>

            {predictions.length > 0 ? (
                predictions.map((prediction, index) => {
                    const isLastRow = index === predictions.length - 1;
                    const hasPrediction = prediction.status !== "nulo"
                        && prediction.predictionHome !== null
                        && prediction.predictionAway !== null;
                    const predictionLabel = hasPrediction
                        ? `${prediction.predictionHome} x ${prediction.predictionAway}`
                        : "-- x --";

                    return (
                        <div
                            key={prediction.id}
                            className={`flex flex-col min-[541px]:grid min-[541px]:grid-cols-[minmax(0,1fr)_4.5rem_5.5rem_4rem] md:grid-cols-[minmax(0,2fr)_6.5rem_7rem_5rem] gap-3 px-5 py-4 min-[541px]:py-3 items-stretch min-[541px]:items-center ${!isLastRow ? "border-b border-marinho/10" : ""}`}
                        >
                            <div className="flex min-w-0 items-center gap-3">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-marinho font-oswald text-sm tracking-[0.08em] text-lima">
                                    {prediction.initials}
                                </div>
                                <div className="min-w-0 flex-1">
                                    <p className="truncate font-source text-sm font-semibold text-marinho">
                                        {prediction.name}
                                    </p>
                                    <p className="hidden font-source text-[11px] text-nevoa md:flex">
                                        Palpite registrado
                                    </p>
                                </div>
                            </div>

                            <div className="mt-2 flex items-center justify-between border-t border-marinho/10 bg-creme px-3 py-2 min-[541px]:mt-0 min-[541px]:justify-center min-[541px]:border-0 min-[541px]:bg-transparent min-[541px]:p-0">
                                <div className="text-center font-oswald text-2xl tracking-[0.06em] text-marinho tabular-nums">
                                    {predictionLabel}
                                </div>

                                <div className="flex items-center gap-3 min-[541px]:hidden">
                                    <PredictionStatusBadge status={prediction.status} />
                                    <span className={`font-source text-sm font-bold tabular-nums ${prediction.points === 9 ? "text-marinho" : "text-nevoa"}`}>
                                        {getPointsLabel(prediction.points)}
                                    </span>
                                </div>
                            </div>

                            <div className="hidden justify-center min-[541px]:flex">
                                <PredictionStatusBadge status={prediction.status} />
                            </div>

                            <div className="hidden flex-col items-center justify-center text-center min-[541px]:flex">
                                <span className={`font-source text-base font-bold tabular-nums ${prediction.points === 9 ? "text-marinho" : "text-nevoa"}`}>
                                    {getPointsLabel(prediction.points)}
                                </span>
                            </div>
                        </div>
                    );
                })
            ) : (
                <div className="px-5 py-8 text-center font-source text-sm text-nevoa">
                    Nenhum palpite foi registrado para esta partida.
                </div>
            )}
        </div>
    );
}
