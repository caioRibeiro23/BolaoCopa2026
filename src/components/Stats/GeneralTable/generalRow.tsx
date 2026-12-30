import UserBox from "../../ui/userBox";
import ExtraPredictionSummary from "../ExtraPredictionSummary/extraPredictionSummary";

interface GeneralRowProps {
    userId: string;
    position: number;
    name: string;
    shortName: string;
    exactScores: number;
    points: number;
    isCurrentUser?: boolean;
}

export default function generalRow({ position, name, shortName, exactScores, points, isCurrentUser, userId }: GeneralRowProps) {
    const isTopThree = position <= 3;
    const medalSymbol = position === 1 ? "🥇" : position === 2 ? "🥈" : "🥉";

    return (
        <div
            className={`flex w-full items-center gap-3 border-b border-marinho/10 px-5 py-2.5 ${isCurrentUser
                    ? "bg-lima/30"
                    : ""
                }`}
        >
            <span className={`w-8 shrink-0 text-center leading-none ${isTopThree ? "text-lg" : "font-oswald text-base tabular-nums text-marinho"}`}>
                {isTopThree ? medalSymbol : position}
            </span>
            <UserBox shortName={shortName} />
            <div className="flex w-full min-w-0 flex-col py-0.5">
                <p className="flex items-center gap-2 font-source text-sm text-marinho">
                    {name}
                    {isCurrentUser && (
                        <span className="font-source text-[10px] font-semibold uppercase tracking-[0.12em] text-marinho">(Você)</span>
                    )}
                </p>
                <p className="font-source text-[11px] text-nevoa">{exactScores} placares exatos</p>
                <ExtraPredictionSummary userId={userId} />
            </div>
            <div className="flex flex-col">
                <span className={position == 1 ? "font-oswald text-base font-bold text-marinho" : "font-oswald text-base font-bold text-marinho"}>{points}</span>
                <p className="font-source text-[10px] text-nevoa">pts</p>
            </div>
        </div>
    )
}
