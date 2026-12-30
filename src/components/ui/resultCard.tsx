import type { StatusPontuacao } from "../../components/cards/cardEncerradas";

interface ResultCardProps {
    status: StatusPontuacao;
}

export default function ResultCard({ status }: ResultCardProps) {
    const cardConfig = {
        exato: {
            texto: "Placar exato",
            pontos: "+9 pts",
            estilo: "bg-lima text-marinho"
        },
        combo: {
            texto: "Combo",
            pontos: "+5 pts",
            estilo: "bg-marinho text-lima"
        },
        resultado: {
            texto: "Resultado correto",
            pontos: "+3 pts",
            estilo: "border border-marinho text-marinho"
        },
        um_gol: {
            texto: "Acertou um dos gols",
            pontos: "+1 pt",
            estilo: "border border-marinho/30 text-marinho"
        },
        incorreto: {
            texto: "Errou o palpite",
            pontos: "+0 pts",
            estilo: "border border-[#D7263D]/40 text-[#D7263D]"
        }
    };

    if (status === undefined) {
        return (
            <div className="flex w-full items-center justify-center pb-5">
                <button className="border border-marinho/15 px-4 py-2 font-source text-xs uppercase tracking-[0.12em] text-nevoa bp-540:text-sm" type="submit" disabled>
                    Sem palpite <span className="font-bold">+0 pts</span>
                </button>
            </div>
        );
    }

    const atual = cardConfig[status];

    return (
        <div className="flex w-full items-center justify-center pb-5">
            <button className={`px-4 py-2 font-source text-xs uppercase tracking-[0.12em] bp-540:text-sm ${atual.estilo}`} type="submit" disabled>
                {atual.texto} <span className="font-bold">{atual.pontos}</span>
            </button>
        </div>
    );
}
