import { Crown, Medal, Trophy } from "lucide-react";
import TitlePage from "@/src/components/ui/titlepage";
import BackButton from "@/src/components/ui/backButton";
import PadraoLosangos from "@/src/components/brand/padraoLosangos";
import { createClient } from "@/src/lib/supabase/server";
import { redirect } from "next/navigation";
import { getExtraPredictionsWithUsers } from "@/src/lib/supabase/extra-predictions";

type ExtrasSearchParams = {
  userId?: string;
};

interface ExtrasPageProps {
  searchParams?: Promise<ExtrasSearchParams>;
}

const extraCards = [
  {
    key: "champion_team",
    label: "Campeão +10pts",
    icon: Crown,
  },
  {
    key: "runner_up_team",
    label: "Vice +5pts",
    icon: Medal,
  },
  {
    key: "top_scorer",
    label: "Artilheiro +9pts",
    icon: Trophy,
  },
] as const;

export default async function ExtrasPage({ searchParams }: ExtrasPageProps) {
  const supabase = await createClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    redirect("/login");
  }

  const resolvedSearchParams = searchParams ? await searchParams : {};
  const selectedUserId = resolvedSearchParams.userId || user.id;
        const selectedPredictions = await getExtraPredictionsWithUsers(selectedUserId);
        const selectedPrediction = selectedPredictions[0] ?? null;

  return (
    <div className="w-full bg-creme px-4 py-6 pb-8 text-tinta sm:px-5 md:px-14 md:py-14">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 md:gap-8">
        <div className="flex items-start justify-start">
          <BackButton />
        </div>

        <TitlePage title="Extras da Galera" featured />

        <section className="relative overflow-hidden bg-marinho px-5 py-7 text-creme md:px-8 md:py-8">
          <PadraoLosangos patternId="losangos-extras-galera" />
          <div className="relative flex flex-col gap-4">
            <p className="font-source text-[0.7rem] font-bold uppercase tracking-[0.22em] text-lima">
              De olho no adversário
            </p>

            <div className="space-y-3">
              <h2 className="font-oswald text-3xl uppercase tracking-[0.04em] text-creme sm:text-4xl md:text-5xl">
                Palpites extras {selectedPrediction ? `de ${selectedPrediction.full_name}` : ""}
              </h2>
              <p className="max-w-3xl font-source text-sm leading-6 text-creme/75 md:max-w-full md:text-base">
                Hora de analisar a estratégia dos seus concorrentes. Descubra quem eles acham que vai levar a taça e prepare a sua secada!
              </p>
            </div>
          </div>
        </section>

        <section className="grid gap-4">
          {selectedPrediction ? (
            <article
              key={selectedPrediction.user_id}
              className="overflow-hidden border border-marinho/15 bg-white"
            >
              <div className="flex items-start justify-between gap-4 bg-marinho px-4 py-4 sm:items-center sm:px-5">
                <div className="min-w-0">
                  <p className="truncate font-source text-base font-semibold text-creme">
                    {selectedPrediction.full_name}
                  </p>
                </div>

                <span className="inline-flex h-10 w-10 items-center justify-center bg-lima font-source text-sm font-bold text-marinho">
                  {selectedPrediction.username.slice(0, 2).toUpperCase()}
                </span>
              </div>

              <div className="grid gap-2 px-4 py-4 sm:px-5 sm:py-5">
                {extraCards.map(({ key, label, icon: Icon }) => {
                  const value = selectedPrediction[key];

                  return (
                    <div
                      key={key}
                      className="flex items-center justify-between gap-3 border border-marinho/10 bg-creme px-3 py-3"
                    >
                      <div className="flex items-center gap-2">
                        <Icon size={16} className="text-marinho" />
                        <span className="font-source text-[11px] uppercase tracking-[0.14em] text-nevoa">
                          {label}
                        </span>
                      </div>
                      <span className="max-w-[55%] truncate text-right font-source text-sm font-semibold text-marinho">
                        {value || "Sem envio"}
                      </span>
                    </div>
                  );
                })}
              </div>
            </article>
          ) : (
            <div className="border border-dashed border-marinho/20 bg-white px-6 py-10 text-center font-source text-sm text-nevoa">
              Nenhum palpite extra encontrado para este usuário.
            </div>
          )}
        </section>

        <div className="md:hidden">
          <BackButton
            label="Voltar para o torneio"
            className="w-full justify-center"
          />
        </div>
      </div>
    </div>
  );
}
