import { Target, Star, Flag, Trophy } from "lucide-react";
import FaixaLosangos from "../brand/faixaLosangos";

export default function GameRules() {
  const rules = [
    {
      icon: <Target className="text-marinho" size={26} />,
      title: "Palpite o placar",
      description:
        "Insira o placar exato final de cada partida antes do pontapé inicial. Todos os palpites fecham quando a bola rolar.",
    },
    {
      icon: <Star className="text-marinho" size={26} />,
      title: "Some pontos",
      description:
        "+9 pts para placar exato • +3 pts para resultado correto • +1 pt para acertar os gols de um time • +5 pts o combo das duas anteriores • 0 pts para palpite incorreto",
    },
    {
      icon: <Flag className="text-marinho" size={26} />,
      title: "Até o último minuto",
      description:
        "A esperança é a última que morre. Cada rodada ainda pode virar o ranking. Aqui você tem chance até o último minuto.",
    },
    {
      icon: <Trophy className="text-marinho" size={26} />,
      title: "Vença o campeonato",
      description:
        "O maior pontuador no fim da temporada leva o título do bolão. Critérios de desempate: 1º Placares Exatos • 2º Combos • 3º Resultados Corretos.",
    },
  ];

  return (
    <div className="bg-marinho text-creme">
      <FaixaLosangos tone="lime" patternId="losangos-regras" />
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-12 flex items-end justify-between gap-6 border-b border-lima/30 pb-5">
          <div>
            <p className="font-source text-[0.7rem] font-bold uppercase tracking-[0.24em] text-lima">
              Como funciona
            </p>
            <h2 className="mt-2 font-oswald text-4xl uppercase tracking-[0.04em] text-creme">
              Regras do jogo
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {rules.map((rule) => (
            <article
              key={rule.title}
              className="border border-lima/20 bg-marinhoMedio p-6"
            >
              <div className="mb-5 inline-flex h-11 w-11 items-center justify-center bg-lima">
                {rule.icon}
              </div>
              <h3 className="font-oswald text-2xl uppercase tracking-[0.04em] text-creme">
                {rule.title}
              </h3>
              <p className="mt-3 font-source text-sm leading-6 text-creme/70">
                {rule.description}
              </p>
            </article>
          ))}
        </div>

        <p className="mt-10 border border-lima/20 px-4 py-4 text-center font-source text-sm text-creme/70">
          Os palpites são só para diversão. Esta é uma competição entre amigos. Jogue limpo e respeite as regras.
        </p>
      </div>
    </div>
  );
}
