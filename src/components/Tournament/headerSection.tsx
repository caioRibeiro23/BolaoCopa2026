interface HeaderTournamentSectionProps {
    leader: {
        full_name: string;
        total_points: number;
    } | null,
    tournamentName: string;
}

export default function HeaderTournamentSection({ leader, tournamentName }: HeaderTournamentSectionProps) {
    return(
        <section className="overflow-hidden border border-marinho/15 bg-white">
            <div className="flex items-center justify-between gap-4 border-b border-marinho/10 bg-creme px-6 py-4">
                <div className="flex items-center gap-2 font-source text-xs font-bold uppercase tracking-[0.18em] text-marinho">
                    <span className="h-3 w-3 bg-marinho" />
                    Visão geral do campeonato
                </div>
            </div>

            <div className="grid items-center justify-items-center gap-6 px-6 py-6 lg:grid-cols-[minmax(0,1fr)_minmax(14rem,16rem)] lg:justify-items-stretch">
                <div className="flex w-full flex-col items-start justify-center gap-5">
                    <div className="flex flex-col gap-2">
                        <p className="font-source text-xs font-bold uppercase tracking-[0.2em] text-marinho">
                            Campeonato principal
                        </p>
                        <h1 className="font-oswald text-4xl uppercase tracking-[0.04em] text-marinho md:text-5xl">
                            {tournamentName}
                        </h1>
                        <p className="max-w-2xl font-source text-sm leading-6 text-nevoa">
                            Acompanhe a classificação, os destaques do campeonato e a sequência de partidas
                            exibidas abaixo com paginação.
                        </p>
                    </div>
                </div>

                <aside className="flex w-full max-w-[16rem] flex-col items-center justify-center gap-4 bg-marinho px-6 py-5 text-center text-creme">
                    <div className="flex w-full flex-col items-center justify-center gap-4">
                        <p className="font-source text-xs font-bold uppercase tracking-[0.18em] text-lima">
                            Líder do torneio
                        </p>
                        <h2 className="break-words px-2 font-oswald text-2xl uppercase tracking-[0.04em] text-creme">
                            {leader?.full_name ?? "Sem líder definido"}
                        </h2>
                        <div className="w-full">
                            <span className="block font-oswald text-4xl tracking-[0.06em] text-lima">
                                {leader?.total_points ?? 0}
                            </span>
                            <span className="font-source text-[11px] uppercase tracking-[0.16em] text-creme/70">pontos</span>
                        </div>
                    </div>
                </aside>
            </div>
        </section>
    )
}
