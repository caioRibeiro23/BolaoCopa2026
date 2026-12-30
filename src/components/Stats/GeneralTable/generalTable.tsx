import Link from "next/link";
import GeneralRow from "./generalRow";
import { getLeaderboard } from "@/src/lib/supabase/leaderboard";
import { createClient } from "@/src/lib/supabase/server";

const PLAYERS_PER_PAGE = 10;

export default async function GeneralTable({
    userId,
    championshipId,
    currentPage = 1,
}: {
    userId: string;
    championshipId: string;
    currentPage?: number;
}) {
    const players = await getLeaderboard();
    const supabase = await createClient();
    await supabase.auth.getUser();

    // Lógica da Paginação Estrita
    const totalPages = Math.ceil(players.length / PLAYERS_PER_PAGE);
    const startIndex = (currentPage - 1) * PLAYERS_PER_PAGE;
    const endIndex = startIndex + PLAYERS_PER_PAGE;
    
    const paginatedPlayers = players.slice(startIndex, endIndex);
    const currentUserPlayer = players.find((player) => player.user_id === userId);
    const isCurrentUserVisible = paginatedPlayers.some((player) => player.user_id === userId);

    return (
        <div className="flex w-full flex-col overflow-hidden border border-marinho/15 bg-white">
            <div className="flex w-full items-center justify-between border-b border-marinho/10 bg-creme px-6 py-4">
                <h2 className="font-oswald text-xl uppercase tracking-[0.04em] text-marinho">Tabela Geral</h2>
                <span className="font-source text-xs text-nevoa">{players.length} jogadores</span>
            </div>
            
            <div className="flex flex-col divide-y divide-marinho/10">
                {paginatedPlayers.map((player) => (
                    <GeneralRow
                        key={player.user_id}
                        userId={player.user_id}
                        position={player.position}
                        name={player.full_name}
                        shortName={player.username.slice(0, 2).toUpperCase()}
                        exactScores={player.exact_scores}
                        points={player.total_points}
                        isCurrentUser={player.user_id === userId}
                    />
                ))}
            </div>

            {!isCurrentUserVisible && currentUserPlayer && (
                <div className="border-t-2 border-dashed border-marinho/20 bg-creme">
                    <GeneralRow
                        userId={currentUserPlayer.user_id}
                        position={currentUserPlayer.position}
                        name={currentUserPlayer.full_name}
                        shortName={currentUserPlayer.username.slice(0, 2).toUpperCase()}
                        exactScores={currentUserPlayer.exact_scores}
                        points={currentUserPlayer.total_points}
                        isCurrentUser={true}
                    />
                </div>
            )}

{/* 🌟 PAGINAÇÃO: APENAS NÚMERO ATUAL SUTIL */}
            {totalPages > 1 && (
                <div className="flex select-none items-center justify-between border-t border-marinho/10 bg-transparent px-6 py-2 font-source text-sm text-nevoa">
                    {/* Seta Anterior */}
                    <Link
                        href={`/torneio?championshipId=${championshipId}&page=${currentPage - 1}`}
                        scroll={false}
                        className={`p-1.5 text-nevoa transition-colors duration-200 hover:text-marinho ${
                            currentPage <= 1 ? "pointer-events-none opacity-10" : ""
                        }`}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                        </svg>
                    </Link>

                    {/* Número Central Puro */}
                    <span className="text-xs font-semibold tracking-widest text-nevoa">
                        <span className="font-bold text-marinho">{currentPage}</span>
                    </span>

                    {/* Seta Próxima */}
                    <Link
                        href={`/torneio?championshipId=${championshipId}&page=${currentPage + 1}`}
                        scroll={false}
                        className={`p-1.5 text-nevoa transition-colors duration-200 hover:text-marinho ${
                            currentPage >= totalPages ? "pointer-events-none opacity-10" : ""
                        }`}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                        </svg>
                    </Link>
                </div>
            )}

            <div className="flex items-center justify-center border-t border-marinho/10 bg-creme px-5 py-4">
                <Link href={`/torneio/fullTable?championshipId=${championshipId}`} className="font-source text-sm text-marinho hover:underline">
                    Mostrar tabela completa
                </Link>
            </div>
        </div>
    )
}