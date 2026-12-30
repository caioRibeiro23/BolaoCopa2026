import TitlePage from "@/src/components/ui/titlepage";
import PadraoLosangos from "@/src/components/brand/padraoLosangos";
import { CalendarClock, Goal, ListOrdered, Lock, Medal, ShieldCheck, Trophy } from "lucide-react";

const scoreRules = [
    {
        title: "Placar exato",
        points: 9,
        description: "Acertou os gols dos dois times com exatidão.",
        icon: Goal,
    },
    {
        title: "Resultado da partida",
        points: 3,
        description: "Acertou quem vence ou se termina empatado.",
        icon: ShieldCheck,
    },
    {
        title: "Gols de um time",
        points: 1,
        description: "Acertou a quantidade de gols de pelo menos um time.",
        icon: Medal,
    },
];

const extraPredictions = [
    {
        label: "Artilheiro",
        points: 9,
    },
    {
        label: "Campeão",
        points: 10,
    },
    {
        label: "Vice-campeão",
        points: 5,
    },
];

const tiebreakers = [
    { num: "1º", label: "Placares Exatos", desc: "Mais palpites de 9 pontos acumulados." },
    { num: "2º", label: "Combos", desc: "Mais acertos combinados de 5 pontos." },
    { num: "3º", label: "Resultados", desc: "Mais resultados corretos de 3 pontos." },
    { num: "4º", label: "Um dos Gols", desc: "Mais acertos de gols individuais de 1 ponto." },
    { num: "5º", label: "Menos Erros", desc: "Menor quantidade de palpites zerados (0 pts)." },
];

export default function RulesPage() {
    return (
        <div className="min-h-screen w-full bg-creme px-8 py-16 text-tinta md:px-14 md:py-16">
            <div className="flex flex-col gap-8">
                <TitlePage title="Regras do Bolão" featured />

                <section className="relative overflow-hidden bg-marinho px-6 py-8 text-creme md:px-8 md:py-10">
                    <PadraoLosangos patternId="losangos-regras" />
                    <div className="relative flex flex-col gap-6">
                        <p className="font-source text-[0.7rem] font-bold uppercase tracking-[0.22em] text-lima">
                            Bolão Brasileirão
                        </p>

                        <div className="space-y-3">
                            <h2 className="font-oswald text-4xl uppercase tracking-[0.04em] text-creme md:text-5xl">
                                Como funciona a pontuação
                            </h2>
                            <p className="max-w-3xl font-source text-sm leading-6 text-creme/75 md:text-base">
                                Cada partida pode render pontos por acerto de placar, resultado e gols por equipe.
                                Além disso, existem previsões extras de longo prazo e regras especiais para o fim da temporada.
                            </p>
                        </div>
                    </div>
                </section>

                <section className="grid gap-4 md:grid-cols-3">
                    {scoreRules.map((rule) => {
                        const Icon = rule.icon;

                        return (
                            <article
                                key={rule.title}
                                className="relative overflow-hidden border border-marinho/15 bg-white px-5 py-5"
                            >
                                <span className="absolute inset-x-0 top-0 h-1 bg-lima" aria-hidden="true" />
                                <div className="flex items-center justify-between gap-4">
                                    <div className="inline-flex h-11 w-11 items-center justify-center bg-marinho">
                                        <Icon size={20} className="text-lima" />
                                    </div>
                                    <span className="font-oswald text-4xl tracking-[0.04em] text-marinho">
                                        +{rule.points}
                                    </span>
                                </div>

                                <h3 className="mt-5 font-source text-sm font-bold uppercase tracking-[0.14em] text-marinho">
                                    {rule.title}
                                </h3>
                                <p className="mt-2 font-source text-sm leading-6 text-nevoa">
                                    {rule.description}
                                </p>
                            </article>
                        );
                    })}
                </section>

                <section className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
                    <article className="overflow-hidden border border-marinho/15 bg-white">
                        <div className="flex items-center gap-2 bg-marinho px-6 py-4">
                            <span className="h-2 w-2 rotate-45 bg-lima" aria-hidden="true" />
                            <p className="font-source text-xs font-bold uppercase tracking-[0.18em] text-creme">
                                Combos e regras especiais
                            </p>
                        </div>

                        <div className="space-y-4 px-6 py-6">
                            <div className="border border-marinho/10 bg-creme px-4 py-4">
                                <p className="font-source text-xs font-semibold uppercase tracking-[0.16em] text-nevoa">
                                    Combo
                                </p>
                                <p className="mt-2 font-source text-sm leading-6 text-tinta">
                                    Se acertar o resultado da partida e a quantidade de gols de um dos times no mesmo jogo,
                                    o palpite recebe <span className="font-bold text-marinho">+5 pontos</span> no combo.
                                </p>
                            </div>

                            <div className="border border-marinho bg-marinho px-4 py-4">
                                <p className="font-source text-xs font-semibold uppercase tracking-[0.16em] text-lima">
                                    Reta final
                                </p>
                                <p className="mt-2 font-source text-sm leading-6 text-creme/80">
                                    Cada rodada ainda pode virar o ranking. O bolão segue aberto até o último jogo da temporada.
                                </p>
                            </div>
                        </div>
                    </article>

                    <article className="overflow-hidden border border-marinho/15 bg-white">
                        <div className="flex items-center gap-2 bg-marinho px-6 py-4">
                            <CalendarClock size={16} className="text-lima" />
                            <p className="font-source text-xs font-bold uppercase tracking-[0.18em] text-creme">
                                Janela de palpites
                            </p>
                        </div>

                        <p className="px-6 py-6 font-source text-sm leading-6 text-nevoa">
                            Os usuários podem palpitar em todos os jogos da
                            <span className="mx-1 font-semibold text-marinho">rodada atual até o seu último dia.</span>
                            Faltando 2 dias para a rodada terminar, os palpites da próxima rodada serão abertos automaticamente.
                        </p>
                    </article>
                </section>

                <section className="overflow-hidden border border-marinho/15 bg-white">
                    <div className="flex items-center gap-2 bg-marinho px-6 py-4">
                        <ListOrdered size={16} className="text-lima" />
                        <p className="font-source text-xs font-bold uppercase tracking-[0.18em] text-creme">
                            Critérios de desempate
                        </p>
                    </div>
                    <div className="px-6 py-6">
                        <p className="font-source text-sm leading-6 text-nevoa">
                            Caso dois ou mais participantes terminem com a mesma pontuação geral, a classificação do ranking será definida seguindo estritamente a ordem de prioridade abaixo:
                        </p>

                        <div className="mt-5 grid w-full grid-cols-1 gap-3 bp-540:grid-cols-2 lg:grid-cols-5">
                            {tiebreakers.map((crit) => (
                                <div
                                    key={crit.num}
                                    className="flex min-w-0 w-full flex-col gap-1 border border-marinho/10 bg-creme p-4"
                                >
                                    <span className="font-oswald text-2xl tracking-[0.04em] text-marinho">
                                        {crit.num}
                                    </span>
                                    <p className="mt-1 truncate font-source text-xs font-bold uppercase tracking-[0.12em] text-marinho">
                                        {crit.label}
                                    </p>
                                    <p className="mt-1 font-source text-[11px] leading-4 text-nevoa">
                                        {crit.desc}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="w-full overflow-hidden border border-marinho/15 bg-white">
                    <div className="flex items-center gap-2 bg-marinho px-4 py-4 sm:px-6">
                        <Lock size={16} className="shrink-0 text-lima" />
                        <p className="font-source text-xs font-bold uppercase tracking-[0.18em] text-creme">
                            Pontos extras privados
                        </p>
                    </div>

                    <div className="px-4 py-5 sm:px-6 sm:py-6">
                        <p className="w-full font-source text-sm leading-6 text-nevoa">
                            Os palpites extras são individuais: cada usuário visualiza apenas os próprios extras,
                            sem acesso aos dados dos demais participantes.
                        </p>

                        <div className="mt-5 grid w-full grid-cols-1 gap-3 md:grid-cols-3">
                            {extraPredictions.map((item) => (
                                <div
                                    key={item.label}
                                    className="flex min-w-0 w-full flex-col justify-between gap-2 overflow-hidden border border-marinho/10 bg-creme p-4"
                                >
                                    <p className="font-source text-[11px] font-semibold uppercase leading-4 tracking-[0.14em] text-nevoa sm:text-xs">
                                        {item.label}
                                    </p>
                                    <div className="mt-1 flex items-center gap-2">
                                        <Trophy size={16} className="shrink-0 text-marinho" />
                                        <span className="min-w-0 font-oswald text-2xl tracking-[0.04em] text-marinho sm:text-3xl">
                                            +{item.points}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
}
