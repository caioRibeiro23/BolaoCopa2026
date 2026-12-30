import TitlePage from "@/src/components/ui/titlepage";
import ExtraPicksForm from "@/src/components/extra/extraForm";
import { Crown, Medal, Trophy } from "lucide-react";
import { getExtraPrediction } from "@/src/lib/supabase/extra-predictions";

const extraRules = [
    {
        title: "Time campeão",
        points: 10,
        description: "Palpite sobre quem levanta a taça no fim do Brasileirão.",
        icon: Crown,
    },
    {
        title: "Vice-campeão",
        points: 5,
        description: "O time que termina a temporada em segundo lugar.",
        icon: Medal,
    },
    {
        title: "Artilheiro",
        points: 9,
        description: "O jogador que mais marca gols durante todo o campeonato.",
        icon: Trophy,
    },
];

export default async function ExtraPage() {

    const prediction = await getExtraPrediction();

    return (
        <div className="min-h-screen w-full bg-creme px-8 py-16 text-tinta md:px-14 md:py-16">
            <div className="flex flex-col gap-8">
                <TitlePage title="Pontuação Extra" />

                <section className="border border-marinho/15 bg-white px-6 py-7 md:px-8 md:py-8">
                    <div className="flex flex-col gap-6">
                        <p className="font-source text-[0.7rem] font-bold uppercase tracking-[0.22em] text-marinho">
                            Pontos extras privados
                        </p>

                        <div className="space-y-3">
                            <h2 className="font-oswald text-4xl uppercase tracking-[0.04em] text-marinho md:text-5xl">
                                Para que servem esses palpites
                            </h2>
                            <p className="max-w-3xl font-source text-sm leading-6 text-nevoa md:text-base">
                                Esses palpites valem pontos extras e ficam visíveis apenas para o próprio usuário.
                                Eles ajudam a premiar previsões de longo prazo sobre o campeão, o vice e o artilheiro.
                            </p>
                        </div>

                        <div className="grid gap-3 md:grid-cols-3">
                            {extraRules.map((rule) => {
                                const Icon = rule.icon;

                                return (
                                    <article
                                        key={rule.title}
                                        className="border border-marinho/10 bg-creme px-4 py-4"
                                    >
                                        <div className="flex items-center justify-between gap-4">
                                            <div className="inline-flex h-11 w-11 items-center justify-center bg-lima">
                                                <Icon size={20} className="text-marinho" />
                                            </div>
                                            <span className="font-oswald text-3xl tracking-[0.04em] text-marinho">
                                                +{rule.points}
                                            </span>
                                        </div>

                                        <h3 className="mt-4 font-source text-sm font-bold uppercase tracking-[0.14em] text-marinho">
                                            {rule.title}
                                        </h3>
                                        <p className="mt-2 font-source text-sm leading-6 text-nevoa">
                                            {rule.description}
                                        </p>
                                    </article>
                                );
                            })}
                        </div>
                    </div>
                </section>

                <ExtraPicksForm initialPrediction={prediction} />
            </div>
        </div>
    );
}
