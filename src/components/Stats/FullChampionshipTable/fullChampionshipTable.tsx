import { getChampionshipLeaderboard } from "@/src/lib/supabase/leaderboard";
import ChampionshipRow from "../ChampionshipTable/championshipRow";

const CHAMPIONSHIP_ID = "9f949a87-0b94-48ee-ae3d-aa65bd3478da";

export default async function FullChampionshipTable({
  userId,
}: {
  userId: string;
}) {
  const players = await getChampionshipLeaderboard(CHAMPIONSHIP_ID);

  return (
    <div className="flex w-full flex-col border border-marinho/15 bg-white">

      <div className="flex w-full items-center justify-between border-b border-marinho/10 bg-creme px-6 py-4">
        <h2 className="font-oswald text-xl uppercase tracking-[0.04em] text-marinho">
          Campeonato Completo
        </h2>

        <span className="font-source text-xs text-nevoa">
          {players.length} jogadores
        </span>
      </div>

      {/* ROWS */}
      {players.map((player) => (
        <ChampionshipRow
          key={player.user_id}
          userId={player.user_id}
          position={player.position}
          name={player.full_name}
          shortName={(player.username || "US")
            .slice(0, 2)
            .toUpperCase()}
          exactScores={player.exact_scores}
          points={player.total_points}
          isCurrentUser={player.user_id === userId}
        />
      ))}
    </div>
  );
}