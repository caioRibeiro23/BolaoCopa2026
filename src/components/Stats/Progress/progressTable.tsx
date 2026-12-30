import { createClient } from "@/src/lib/supabase/client";
import ProgressBar from "./progressBar"

const supabase = createClient();

interface ProgressTableProps {
  userId: string; 
}

interface StatRecord {
    total_points: number;
    exact_scores: number;
    correct_results: number;
    total_bets: number;
}

interface LeaderboardEntry {
    user_id: string;
}

interface ProgressItem {
    label: string;
    value: number;
    gradientFrom: string;
    gradientTo: string;
}


export default async function ProgressTable({ userId }: ProgressTableProps) {
    const [statsResponse, matchesResponse, rankingResponse]: [
        { data: StatRecord | null },
        { count: number | null },
        { data: LeaderboardEntry[] | null }
    ] = await Promise.all([
    // Busca os dados acumulados do usuário específico
        supabase
            .from("user_stats")
            .select("total_points, exact_scores, correct_results, total_bets")
            .eq("user_id", userId)
            .single(),

        // Busca a contagem total de partidas do Brasileirão cadastradas
        supabase
            .from("matches")
            .select("id", { count: "exact", head: true })
            .eq("status", "finished")
            .gt("date_time", new Date(2026, 4, 22).toISOString()), // Considera apenas partidas após o dia 22 de maio
        

        // Busca o ranking ordenado para descobrir a posição real dele
        supabase
            .from("leaderboard")
            .select("user_id")
            ]);

    const stats: StatRecord = statsResponse.data || { total_points: 0, exact_scores: 0, correct_results: 0, total_bets: 0 };
    const totalMatches = matchesResponse.count || 0;

    const leaderboardIds: LeaderboardEntry[] = rankingResponse.data || [];
    const userPositionIndex: number = leaderboardIds.findIndex((player: LeaderboardEntry) => player.user_id === userId);
    const currentPosition = userPositionIndex !== -1 ? userPositionIndex + 1 : "-";

    const missedBets = Math.max(0, totalMatches - stats.total_bets);
    const progressItems: ProgressItem[] = [
        {
            label: "Placares Exatos",
            value: stats.exact_scores,
            gradientFrom: "#071833",
            gradientTo: "#071833"
        },
        {
            label: "Resultados Certos",
            value: stats.correct_results,
            gradientFrom: "#0D2448",
            gradientTo: "#0D2448"
        },
        {
            label: "Sem Palpites",
            value: missedBets,
            gradientFrom: "#5A6A80",
            gradientTo: "#5A6A80"
        }
    ]

    return(
        <div className="flex w-full flex-col border border-marinho/15 bg-white">
            <div className="flex w-full items-center justify-between border-b border-marinho/10 bg-creme px-6 py-4">
                <h2 className="font-oswald text-xl uppercase tracking-[0.04em] text-marinho">Meu Progresso</h2>
            </div>
            <div className="flex flex-col gap-4 px-6 py-4 w-full">
                {progressItems.map((item) => {
                    const percentage = Math.round((item.value / totalMatches) * 100)

                    return (
                        <div key={item.label} className="flex flex-col gap-2 w-full">
                            <div className="flex w-full items-center justify-between font-source text-xs">
                                <p className="text-nevoa">{item.label}</p>
                                <span className="font-bold text-marinho">{item.value}/{totalMatches} ({percentage}%)</span>
                            </div>
                            <ProgressBar
                                percentage={percentage}
                                gradientFrom={item.gradientFrom}
                                gradientTo={item.gradientTo}
                            />
                        </div>
                    )
                })}
                    </div>
            <div className="grid w-full grid-cols-3 gap-3 border-t border-marinho/10 bg-creme px-5 py-1">
                <div className="flex flex-col items-center justify-center gap-2 border-r border-marinho/10 p-4">
                    <span className="font-oswald text-2xl text-marinho">{stats.total_points}</span>
                    <p className="text-center font-source text-xs text-nevoa">Pontos Totais</p>
                </div>
                <div className="flex flex-col items-center justify-center gap-2 border-r border-marinho/10 p-4">
                    <span className="font-oswald text-2xl text-marinho">{stats.exact_scores}</span>
                    <p className="text-center font-source text-xs text-nevoa">Placares Exatos</p>
                </div>
                <div className="flex flex-col items-center justify-center gap-2 p-4">
                    <span className="font-oswald text-2xl text-marinho">{currentPosition}</span>
                    <p className="text-center font-source text-xs text-nevoa">Posição</p>
                </div>
            </div>
        </div> 
    )
}