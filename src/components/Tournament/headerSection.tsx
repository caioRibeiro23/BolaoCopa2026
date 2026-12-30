import PadraoLosangos from "../brand/padraoLosangos";

interface HeaderTournamentSectionProps {
    leader: {
        full_name: string;
        total_points: number;
    } | null,
    tournamentName: string;
}

export default function HeaderTournamentSection({ leader, tournamentName }: HeaderTournamentSectionProps) {
    return(
        <section className="relative overflow-hidden bg-marinho text-creme">
            <PadraoLosangos patternId="losangos-torneio-header" />

            <div className="relative grid items-center justify-items-center gap-6 px-6 py-7 lg:grid-cols-[minmax(0,1fr)_minmax(14rem,16rem)] lg:justify-items-stretch lg:px-8 lg:py-8">
                <div className="flex w-full flex-col items-start justify-center gap-5">
                    <div className="flex flex-col gap-2">
                        <p className="font-source text-xs font-bold uppercase tracking-[0.2em] text-lima">
                            Visão geral do campeonato
                        </p>
                        <h1 className="font-oswald text-4xl uppercase tracking-[0.04em] text-creme md:text-5xl">
                            {tournamentName}
                        </h1>
                        <p className="max-w-2xl font-source text-sm leading-6 text-creme/75">
                            Acompanhe a classificação, os destaques do campeonato e a sequência de partidas
                            exibidas abaixo com paginação.
                        </p>
                    </div>
                </div>

                <aside className="flex w-full max-w-[16rem] flex-col items-center justify-center gap-4 border-t-4 border-lima bg-marinhoMedio px-6 py-5 text-center text-creme">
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
