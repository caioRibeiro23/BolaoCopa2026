import Link from "next/link";

interface CardTournamentProps {
    championship: {
        championship_id: string;
        championship_name: string;
        position: number | null;
        total_points: number | null;
    };
}

export default function CardTournament({ championship }: CardTournamentProps) {
    return (
        <Link
            key={championship.championship_id}
            href={`/torneio?championshipId=${championship.championship_id}`}
            className="group relative flex flex-col overflow-hidden border border-marinho/15 bg-white p-5 transition-colors duration-200 hover:border-marinho"
        >
            <span
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-1 origin-top scale-y-0 bg-lima transition-transform duration-200 group-hover:scale-y-100"
            />

            <div className="flex items-start justify-between gap-4">
                <div>
                    <p className="flex items-center gap-2 font-source text-xs uppercase tracking-[0.18em] text-nevoa">
                        <span
                            aria-hidden="true"
                            className="inline-block h-1.5 w-1.5 rotate-45 bg-lima opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                        />
                        Torneio
                    </p>

                    <h3 className="mt-1 font-oswald text-2xl uppercase tracking-[0.04em] text-marinho">
                        {championship.championship_name}
                    </h3>
                </div>

                <span className="hidden border border-marinho bg-transparent px-3 py-1 font-source text-xs font-semibold uppercase tracking-[0.12em] text-marinho transition-colors duration-200 group-hover:bg-marinho group-hover:text-lima md:flex">
                    Ver detalhes
                </span>
            </div>

            <div className="mt-6 hidden items-center gap-3 font-source text-sm text-nevoa md:flex">
                <span className="bg-creme px-3 py-2 transition-colors duration-200 group-hover:bg-lima/40 group-hover:text-marinho">
                    Sua Posição: #{championship.position}
                </span>

                <span className="bg-creme px-3 py-2 transition-colors duration-200 group-hover:bg-lima/40 group-hover:text-marinho">
                    {championship.championship_name === "Classificação Geral" ? 'Todos os Jogadores' : championship.total_points + ' pts'}
                </span>
            </div>

            <div className="mt-6 md:hidden">
                <span className="inline-flex w-full items-center justify-center bg-marinho px-4 py-3 font-source text-sm font-semibold uppercase tracking-[0.12em] text-lima transition-colors duration-200 group-hover:bg-lima group-hover:text-marinho">
                    Ver detalhes
                </span>
            </div>
        </Link>
    )
}
