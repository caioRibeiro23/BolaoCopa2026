"use client";

import { Loader2, Trophy } from "lucide-react";
import { useState } from "react";
import { TeamAutocomplete } from "../ui/teamAutoComplete";
import { clubesBrasileirao } from "@/src/utils/traducaoPaises";
import { saveExtraPrediction } from "@/src/lib/supabase/extra-predictions";

interface ExtraPicksFormProps {
    initialPrediction?: {
        champion_team: string;
        runner_up_team: string;
        top_scorer: string;
    } | null;
}


export default function ExtraPicksForm({ initialPrediction }: ExtraPicksFormProps) {
    const [pending, setPending] = useState(false);
    const [feedback, setFeedback] = useState({
        campea: initialPrediction?.champion_team ?? "",
        vice: initialPrediction?.runner_up_team ?? "",
        artilheiro: initialPrediction?.top_scorer ?? "",
    });

    const DEADLINE = new Date("2026-06-18T00:00:00-03:00");
    const isClosed = new Date() >= DEADLINE;

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if(isClosed) {
             return;
        }

        try{
            const formData = new FormData(event.currentTarget);
            const campea = String(formData.get("campea") ?? "").trim();
            const artilheiro = String(formData.get("artilheiro") ?? "").trim();
            const vice = String(formData.get("vice") ?? "").trim();

            await saveExtraPrediction({
                championTeam: campea,
                runnerUpTeam: vice,
                topScorer: artilheiro,
            });

            setPending(true);
            setFeedback({ campea, artilheiro, vice });

            window.setTimeout(() => {
                setPending(false);
            }, 400);
        } catch (error) {
            console.error(error);
        } finally {
            setPending(false);
        }
    }

    return (
        <section className="overflow-hidden border border-marinho/15 bg-white">
            <div className="flex items-center gap-2 bg-marinho px-6 py-4">
                <Trophy size={16} className="text-lima" />
                <p className="font-source text-xs font-bold uppercase tracking-[0.18em] text-creme">
                    Formulário de pontuação extra
                </p>
            </div>

            <div className="px-6 py-6">
            <p className="max-w-2xl font-source text-sm leading-6 text-nevoa">
                Escolha seus palpites e deixe o formulário pronto para o envio.
                Cada campo representa uma previsão individual do bolão.
            </p>

            <div className="mt-5 grid gap-3 md:grid-cols-[1.1fr_0.9fr]">
                <div className="border border-marinho/10 bg-creme px-4 py-4">
                    <p className="font-source text-xs font-semibold uppercase tracking-[0.16em] text-marinho">
                        Janela privada
                    </p>
                    <p className="mt-2 font-source text-sm leading-6 text-tinta">
                        Apenas você consegue ver esta informação dentro da sua conta.
                    </p>
                </div>

                <div className="border border-marinho bg-marinho px-4 py-4">
                    <p className="font-source text-xs font-semibold uppercase tracking-[0.16em] text-lima">
                        Data limite de envio
                    </p>
                    <p className="mt-2 font-source text-sm leading-6 text-creme/80">
                        O formulário pode ser enviado até o fim da primeira rodada, em 17 de junho.
                    </p>
                </div>
            </div>

            {isClosed && (
                <div className="mt-5 border border-[#D7263D]/30 bg-white px-4 py-3">
                    <p className="font-source text-sm font-medium text-[#D7263D]">
                        O prazo para envio dos palpites extras foi encerrado.
                    </p>
                </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
                <TeamAutocomplete
                    label="Time campeão"
                    name="campea"
                    placeholder="Ex: Flamengo"
                    teams={clubesBrasileirao}
                    disabled={isClosed}
                />

                <TeamAutocomplete
                    label="Time vice-campeão"
                    name="vice"
                    placeholder="Ex: Palmeiras"
                    teams={clubesBrasileirao}
                    disabled={isClosed}
                />

                <label className="flex flex-col gap-2">
                    <span className="font-source text-sm font-semibold text-marinho">
                        Artilheiro do Brasileirão
                    </span>
                    <div className="relative">
                        <input
                            name="artilheiro"
                            type="text"
                            placeholder="Ex: Pedro"
                            required
                            className="w-full border border-marinho/20 bg-creme px-4 py-3 font-source text-marinho placeholder:text-nevoa focus:border-marinho focus:outline-none"
                            disabled={isClosed}
                        />
                    </div>
                </label>

                <div className="border border-marinho/10 bg-creme px-4 py-4">
                    <p className="font-source text-xs font-semibold uppercase tracking-[0.16em] text-nevoa">
                        Último envio registrado
                    </p>
                    <div className="mt-3 flex w-full flex-col gap-2 font-source text-sm text-marinho">
                        <span className="w-full truncate md:w-auto">Campeão: {feedback.campea || "-"}</span>
                        <span className="w-full truncate md:w-auto">Vice-campeão: {feedback.vice || "-"}</span>
                        <span className="w-full truncate md:w-auto">Artilheiro: {feedback.artilheiro || "-"}</span>
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={isClosed || pending}
                    className="mt-2 inline-flex cursor-pointer items-center justify-center gap-2 bg-marinho px-6 py-3 font-source text-sm font-bold uppercase tracking-[0.14em] text-lima transition-colors hover:bg-marinhoMedio disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {pending && <Loader2 size={18} className="animate-spin" />}
                    {
                        isClosed
                            ? "Prazo encerrado"
                            : pending
                                ? "Preparando envio..."
                                : "Salvar palpites"
                    }
                </button>
            </form>
            </div>
        </section>
    );
}
