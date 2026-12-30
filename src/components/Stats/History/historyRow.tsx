import { getCountryAbbr } from "../../cards/iconePais/countryAbbr";
import HistoryResultCard from "../../ui/historyResultCard";
import { t } from "../../../utils/traducaoPaises";

interface MatchWithBet {
    id: string;
    team_home: string;
    team_away: string;
    goals_home: number | null;
    goals_away: number | null;
    date_time?: string;
    group_letter: string | null;
    bets: {
        prediction_home: number;
        prediction_away: number;
        points_earned: number | null;
    }[];
}
interface HistoryRowProps {
    status: "exato" | "resultado" | "errado" | "nulo" | "combo" | "um_gol" | "incorreto";
    match: MatchWithBet;
}

export default function historyRow({ status, match }: HistoryRowProps) {
    const palpite = match.bets && match.bets.length > 0 ? match.bets[0] : null;
    
    let dataFormatada = "";
    if (match.date_time) {
        const dataJogo = new Date(match.date_time);
        const dia = dataJogo.toLocaleDateString("pt-BR", { day: "2-digit" });
        const mes = dataJogo.toLocaleDateString("pt-BR", { month: "short" }).replace(".", "");
        
        dataFormatada = `${dia} ${mes}`; // Junta os dois com um espaço simples
    }
    const infoPartida = match.group_letter 
        ? `Grupo ${match.group_letter} - ${dataFormatada}`
        : dataFormatada;
    return(
        <div className="grid w-full grid-cols-[minmax(0,1fr)_4.5rem_5.5rem] items-center gap-2 border-b border-marinho/10 px-3 py-2.5 md:grid-cols-[minmax(0,1fr)_6rem_7rem] md:gap-4 md:px-5">
            <div className="flex min-w-0 flex-col py-0.5 font-source">
                <p className="text-sm font-bold text-marinho md:hidden">{getCountryAbbr(match.team_home)} vs {getCountryAbbr(match.team_away)}</p>
                <p className="hidden text-sm font-bold text-marinho md:flex">{t(match.team_home)} vs {t(match.team_away)}</p>
                <span className="text-xs text-nevoa">{infoPartida}</span>
            </div>
            <div className="flex w-full flex-col items-center justify-center gap-0.5 p-1 md:gap-1">
                <p className="font-source text-[10px] text-nevoa md:text-xs">Seu palpite</p>
                <span className="font-oswald text-sm text-marinho md:text-base">{palpite?.prediction_home} : {palpite?.prediction_away}</span>
                <p className="font-source text-[10px] text-nevoa md:text-xs">Final: {match.goals_home} : {match.goals_away}</p>
            </div>
            <div className="w-full flex justify-center items-center">
                <HistoryResultCard status={status} />
            </div>
        </div>
    )
}