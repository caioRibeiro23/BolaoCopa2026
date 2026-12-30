import Flag from "./iconePais/flag";
import CaixaPlacarFechado from "./caixaPlacar/caixaPlacarFechado";
import { getCountryAbbr } from "./iconePais/countryAbbr";
import { getPhaseLabel } from "@/src/utils/getPhaseLabel";
import type { TournamentMatchPhase } from "@/src/lib/supabase/tournament";

interface CardAoVivoProps {
    paisCasa: string;
    paisVisitante: string;
    grupo: string;
    tempo: string;
    placarCasa: number;
    placarVisitante: number;
    palpiteCasa?: number;
    palpiteVisitante?: number;
    phase: TournamentMatchPhase;
}

export default function CardAoVivo({ paisCasa, paisVisitante, grupo, tempo, placarCasa, placarVisitante, palpiteCasa, palpiteVisitante, phase }: CardAoVivoProps) {
    const isFinal = phase === "final";

    return (
        <div className={`flex w-full flex-col border bg-white ${isFinal ? "border-marinho" : "border-marinho/15"}`}>

            {/* Cabeçalho do Card */}
            <div className={`flex w-full justify-between border-b px-5 py-3 font-source text-xs ${isFinal ? "border-marinho bg-marinho text-lima" : "border-marinho/10 bg-creme text-marinho"}`}>
                <div className="flex w-full items-center justify-start gap-2">
                    <div className={`h-2.5 w-2.5 ${isFinal ? "bg-lima" : "bg-[#D7263D]"}`}></div>
                    <span className={`font-bold uppercase tracking-[0.14em] ${isFinal ? "text-lima" : "text-[#D7263D]"}`}>{isFinal ? "Final" : "Ao vivo"}</span> 
                    <span className={isFinal ? "text-creme/70" : "text-nevoa"}>{isFinal ? "FT" : `${tempo}'`}</span>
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
                        <CaixaPlacarFechado placar={palpiteCasa} />
                        <div className="py-2">
                            <div className="px-1 pt-7 pb-3">
                                <span className="font-oswald text-2xl text-marinho">:</span>
                            </div>

                        </div>
                        <CaixaPlacarFechado placar={palpiteVisitante} />
                    </div>
                    <div className="ml-2 flex flex-col items-center justify-center gap-1 px-10">
                        <h2 className="whitespace-nowrap font-source text-xs uppercase tracking-[0.16em] text-nevoa">Placar ao vivo</h2>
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
            <div className="flex w-full items-center justify-center pb-5">
                <button className="border border-marinho/20 px-4 py-2 font-source text-sm uppercase tracking-[0.12em] text-nevoa" type="submit" disabled>
                    Palpites bloqueados
                </button>
            </div>
        </div>
    );
}
