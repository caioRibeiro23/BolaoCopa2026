"use client";

import Flag from "./iconePais/flag";
import CaixaPlacar from "./caixaPlacar/caixaPlacar";
import { getCountryAbbr } from "./iconePais/countryAbbr";
import { useState, FormEvent, useEffect } from "react";
import { createClient } from "@/src/lib/supabase/client";
import { TournamentMatchPhase } from "@/src/lib/supabase/tournament";
import { getPhaseLabel } from "@/src/utils/getPhaseLabel";

interface CardAbertasProps {
    matchId: string;
    paisCasa: string;
    paisVisitante: string;
    hora: string;
    grupo: string;
    date_time?: string;
    phase: TournamentMatchPhase;
}


export default function CardAbertas({ matchId, paisCasa, paisVisitante, hora, grupo, date_time, phase }: CardAbertasProps) {
    const [predictionHome, setPredictionHome] = useState<number | null>(null);
    const [predictionAway, setPredictionAway] = useState<number | null>(null);
    const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
    const [isSaved, setIsSaved] = useState<boolean>(false);
    const isFinal = phase === "final";

    const supabase = createClient();

    function handleHomeChange(value: number | null) {
        if (isSaved) return;
        setPredictionHome(value);
        setIsSaved(false);
    }

    function handleAwayChange(value: number | null) {
        if (isSaved) return;
        setPredictionAway(value);
        setIsSaved(false);
    }

    function handleEditPrediction() {
        if (isSubmitting) return;
        if (date_time) {
            const agora = new Date();
            const horarioJogo = new Date(date_time);

            if (agora.getTime() >= horarioJogo.getTime()) {
                alert("As apostas para esta partida já foram encerradas! Não é possível editar.");
                return;
            }
        }
        setIsSaved(false);
    }

    useEffect(() => {
        async function fetchExistingPrediction() {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) return;

            const { data, error } = await supabase
                .from("bets")
                .select("prediction_home, prediction_away")
                .eq("user_id", user.id)
                .eq("match_id", matchId)
                .maybeSingle(); // Retorna o objeto se existir, ou null se não encontrar

            if (!error && data) {
                setPredictionHome(data.prediction_home);
                setPredictionAway(data.prediction_away);
                setIsSaved(true);
            }
            if (error) {
                console.error("Erro na busca do palpite:", error.message);
            }
        }

        fetchExistingPrediction();
    }, [matchId, supabase]);

    async function handleSendPrediction(e: FormEvent) {
        e.preventDefault();
        setIsSubmitting(true);

        if (date_time) {
            const agora = new Date();
            const horarioJogo = new Date(date_time);

            if (agora.getTime() >= horarioJogo.getTime()) {
                alert("As apostas para esta partida já foram encerradas! Seu palpite não foi enviado.");
                setIsSubmitting(false);
                return;
            }
        }

        try {
        //Pega a sessão do usuário logado diretamente pelo Supabase Auth
        const { data: { user }, error: userError } = await supabase.auth.getUser();

        if (userError || !user) {
            alert("Você precisa estar logado para enviar um palpite!");
            setIsSubmitting(false);
            return;
        }

        // Faz o upsert baseado nas restrições (user_id, match_id) da sua tabela bets
        const { error } = await supabase
            .from("bets")
            .upsert({
            user_id: user.id,
            match_id: matchId,
            prediction_home: predictionHome ?? 0,
            prediction_away: predictionAway ?? 0,
            updated_at: new Date().toISOString()
            }, {
            onConflict: "user_id,match_id" // Garante o overwrite se já existir
            });

        if (error) {
            throw error;
        }

        setIsSaved(true);
        } catch (err: unknown) {
        if (err instanceof Error) {
            console.error("Erro ao salvar palpite:", err.message);
        } else {
            console.error("Erro ao salvar palpite:", err);
        }
        alert("Houve um erro técnico ao salvar seu palpite.");
        } finally {
        setIsSubmitting(false);
        }
    }
    return (
        <form
            onSubmit={handleSendPrediction}
            className={`flex w-full flex-col border bg-white ${isFinal ? "border-marinho" : "border-marinho/15"}`}
        >

            {/* Cabeçalho do Card */}
            <div className={`flex w-full justify-between border-b px-5 py-3 font-source text-xs ${isFinal ? "border-marinho bg-marinho text-lima" : "border-marinho/10 bg-creme text-marinho"}`}>
                <div className="flex w-full items-center justify-start gap-2">
                    <div className={`h-2.5 w-2.5 ${isFinal ? "bg-lima" : "bg-marinho"}`}></div>
                    <span className="font-bold uppercase tracking-[0.14em]">{isFinal ? "Final" : "Aberto"}</span> 
                    <span className={`whitespace-nowrap ${isFinal ? "text-creme/70" : "text-nevoa"}`}>{hora}</span>
                </div>
                {phase !== "group_stage" ? (
                    <div className={`w-full text-end bp-540:text-center ${isFinal ? "font-semibold text-lima" : "text-nevoa"}`}>{getPhaseLabel(phase)}</div>
                ) : 
                    <div className={`w-full text-end bp-540:text-center ${isFinal ? "font-semibold text-lima" : "text-nevoa"}`}>Grupo {grupo}</div>}
                <div className={`hidden w-full text-end font-source bp-540:block ${isFinal ? "text-lima" : "text-marinho"}`}>{isFinal ? " +18 pts cravada / +3 pt resultado" : " +9 pts placar exato / +3 pt resultado"}</div>
            </div>
    

            {/* Corpo do Card */}
            <div className="flex w-full flex-row items-center px-2 py-8 bp-540:px-6">
                <div className="flex w-full flex-col items-center gap-1 py-2 text-start font-source text-base font-bold text-tinta bp-540:flex-row bp-540:items-center bp-540:gap-3">
                    <Flag country={paisCasa} />
                    <span className="text-base tracking-[1px] text-marinho md:hidden">{getCountryAbbr(paisCasa)}</span>
                    <span className="hidden md:block">{paisCasa}</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                    <CaixaPlacar 
                        casaOuVisitante="casa" 
                        value={predictionHome} 
                        onChange={handleHomeChange}
                        disabled={isSaved}
                        isFinal={isFinal}
                    />
                    <div className="py-2">
                        <div className="px-1 pt-7 pb-3">
                            <span className="font-oswald text-2xl text-marinho">:</span>
                        </div>

                    </div>
                    <CaixaPlacar
                        casaOuVisitante="visitante"
                        value={predictionAway}
                        onChange={handleAwayChange}
                        disabled={isSaved}
                        isFinal={isFinal}
                    />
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
                <div className="flex flex-col items-center gap-3">
                    <button 
                        disabled={isSubmitting || isSaved}
                        className={`px-5 py-2.5 font-source text-sm font-bold uppercase tracking-[0.12em] transition-colors disabled:cursor-default ${isSaved ? "cursor-default bg-transparent font-normal text-marinho" : "cursor-pointer bg-marinho text-lima hover:bg-marinhoMedio"}`}
                        type="submit"
                    >
                        {isSubmitting ? "Enviando..." : isSaved ? <span>Palpite registrado</span> : "Enviar palpite"}
                    </button>

                    {isSaved && (
                        <button
                            type="button"
                            onClick={handleEditPrediction}
                            disabled={isSubmitting}
                            className="cursor-pointer border border-marinho px-5 py-2.5 font-source text-sm font-bold uppercase tracking-[0.12em] text-marinho transition-colors hover:bg-marinho hover:text-lima disabled:cursor-not-allowed disabled:opacity-70"
                        >
                            Editar palpite
                        </button>
                    )}
                </div>
            </div>
        {/* <img 
  src={`https://flagcdn.com/w40/${codCasa.toLowerCase()}.png`} 
  alt={paisCasa}
  className="w-6 h-auto rounded-sm"
/> */}
        </form>
    );
}