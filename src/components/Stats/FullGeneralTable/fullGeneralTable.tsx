import { getLeaderboard } from "@/src/lib/supabase/leaderboard";
import GeneralRow from "../GeneralTable/generalRow";

export default async function FullGeneralTable({
  userId,
}: {
  userId: string;
}) {
  const players = await getLeaderboard();

  return (
    <div className="flex w-full flex-col border border-marinho/15 bg-white">

      <div className="flex w-full flex-col items-center justify-between border-b border-marinho/10 bg-creme px-6 py-4 sm:flex-row">
        <h2 className="font-oswald text-xl uppercase tracking-[0.04em] text-marinho">
          Tabela Geral Completa
        </h2>

        <span className="font-source text-xs text-nevoa">
          {players.length} jogadores
        </span>
      </div>

      {players.map((player) =>
        player.total_points !== 0 && player.total_points !== null ? (
          <GeneralRow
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
        ) : null
      )}
    </div>
  );
}