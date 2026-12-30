import Flag from "./iconePais/flag";
import CaixaPlacarEncerrado from "./caixaPlacar/caixaPlacarEncerrado";
import { getCountryAbbr } from "./iconePais/countryAbbr";
import ResultCard from "../ui/resultCard";
import { getPhaseLabel } from "@/src/utils/getPhaseLabel";
import type { TournamentMatchPhase } from "@/src/lib/supabase/tournament";

interface CardAoVivoProps {
    paisCasa: string;
    paisVisitante: string;
    grupo: string;
    placarCasa: number;
    placarVisitante: number;
    palpiteCasa?: number;
    palpiteVisitante?: number;
    phase: TournamentMatchPhase;
}

export type StatusPontuacao = "exato" | "combo" | "resultado" | "um_gol" | "incorreto" | undefined;

export default function CardEncerradas({ paisCasa, paisVisitante, grupo, placarCasa, placarVisitante, palpiteCasa, palpiteVisitante, phase }: CardAoVivoProps) {
    let status: StatusPontuacao = undefined;
    const isFinal = phase === "final";
    if (palpiteCasa !== undefined && palpiteVisitante !== undefined) {
        const acertouGolCasa = palpiteCasa === placarCasa;
        const acertouGolVisitante = palpiteVisitante === placarVisitante;
        
        const saldoPalpite = palpiteCasa - palpiteVisitante;
        const saldoReal = placarCasa - placarVisitante;
        const acertouVencedor = Math.sign(saldoPalpite) === Math.sign(saldoReal);

        // 🧠 Árvore de Decisão do Front (Espelhando o seu banco de dados)
        if (acertouGolCasa && acertouGolVisitante) {
            status = "exato"; // 9 pontos
        } else if (acertouVencedor && (acertouGolCasa || acertouGolVisitante)) {
            status = "combo"; // 5 pontos
        } else if (acertouVencedor) {
            status = "resultado"; // 3 pontos
        } else if (acertouGolCasa || acertouGolVisitante) {
            status = "um_gol"; // 1 ponto
        } else {
            status = "incorreto"; // 0 pontos
        }
    }
    return (
        <div className={`flex w-full flex-col border bg-white ${isFinal ? "border-marinho" : "border-marinho/15"}`}>

            {/* Cabeçalho do Card */}
            <div className={`flex w-full justify-between border-b px-5 py-3 font-source text-xs ${isFinal ? "border-marinho bg-marinho text-lima" : "border-marinho/10 bg-creme text-nevoa"}`}>
                <div className="flex w-full items-center justify-start gap-2">
                    <div className={`h-2.5 w-2.5 ${isFinal ? "bg-lima" : "bg-marinho/35"}`}></div>
                    <span className={`font-bold uppercase tracking-[0.14em] ${isFinal ? "text-lima" : "text-nevoa"}`}>Encerrada</span> 
                    <span className={isFinal ? "text-creme/70" : "text-nevoa"}>FT</span>
                </div>
                {phase !== "group_stage" ? (
                    <div className={`w-full text-end bp-540:text-center ${isFinal ? "font-semibold text-lima" : "text-nevoa"}`}>{getPhaseLabel(phase)}</div>
                ) : (
                    <div className={`w-full text-end bp-540:text-center ${isFinal ? "font-semibold text-lima" : "text-nevoa"}`}>Grupo {grupo}</div>
                )}
                <div className={`hidden w-full text-end font-source bp-540:block ${isFinal ? "text-lima" : "text-marinho"}`}>{isFinal ? " +18 pts cravada / +3 pt resultado" : " +9 pts placar exato / +3 pt resultado"}</div>
            </div>

            {/* Corpo do Card */}
            <div className="flex w-full flex-row items-center px-6 py-5">
                <div className="flex w-full flex-col items-center gap-1 py-2 text-start font-source text-base font-bold text-tinta bp-540:flex-row bp-540:items-center bp-540:gap-3">
                    <Flag country={paisCasa} />
                    <span className="text-base tracking-[1px] text-marinho md:hidden">{getCountryAbbr(paisCasa)}</span>
                    <span className="hidden md:block">{paisCasa}</span>
                </div>
                <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-center gap-2">
                        <CaixaPlacarEncerrado placar={palpiteCasa} />
                        <div className="py-2">
                            <div className="px-1 pt-7 pb-3">
                                <span className="font-oswald text-2xl text-marinho">:</span>
                            </div>

                        </div>
                        <CaixaPlacarEncerrado placar={palpiteVisitante} />
                    </div>
                    <div className="ml-2 flex flex-col items-center justify-center gap-1 px-10">
                        <h2 className="whitespace-nowrap font-source text-xs uppercase tracking-[0.16em] text-nevoa">Placar final</h2>
                        <p className="font-oswald text-4xl tracking-[0.08em] text-marinho"> {placarCasa} : {placarVisitante}</p>
                    </div>
                </div>
                <div className="flex w-full flex-col items-center justify-end gap-1 py-2 text-end font-source text-base font-bold text-tinta bp-540:flex-row bp-540:items-center bp-540:gap-3">
                    <span className="hidden md:block">{paisVisitante}</span>
                    <span className="hidden text-base tracking-[1px] text-marinho bp-540:block md:hidden">{getCountryAbbr(paisVisitante)}</span>
                    <Flag country={paisVisitante} />
                    <span className="text-base tracking-[1px] text-marinho bp-540:hidden">{getCountryAbbr(paisVisitante)}</span>
                </div>

            </div>

            {/* Rodapé do Card */}
            <ResultCard status={status} />
        </div>
    );
}