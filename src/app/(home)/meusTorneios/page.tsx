import CardTournament from "@/src/components/Leaderboard/card/cardTournament";
import TitlePage from "@/src/components/ui/titlepage";
import {
  getLeaderboard,
  getUserChampionships,
} from "@/src/lib/supabase/leaderboard";
import { createClient } from "@/src/lib/supabase/server";
import Link from "next/link";
import { redirect } from "next/navigation";

export default async function MYTournamentsPage() {
  const supabase = await createClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    redirect("/login");
  }

  const championshipByUser = await getUserChampionships(user.id);
  const generalLeaderboard = await getLeaderboard();
  const currentUserGeneralPosition =
    generalLeaderboard.find((player) => player.user_id === user.id)?.position ??
    null;

  return (
    <div className="flex min-h-screen w-full flex-col gap-8 bg-creme px-8 py-16 text-tinta md:px-14 md:py-16">
      <TitlePage title="Meus Torneios" />

      <CardTournament championship={{ championship_name: 'Classificação Geral', position: currentUserGeneralPosition, total_points: null, championship_id: 'general' }} />

      {championshipByUser.length > 0 ? (
        <div className="flex flex-col gap-4">
          {championshipByUser.map((championship) => (
            <CardTournament key={championship.championship_id} championship={{ championship_name: championship.championship_name, position: championship.position, total_points: championship.total_points, championship_id: championship.championship_id }} />
          ))}
        </div>
      ) : (
        <section className="border border-marinho/15 bg-white p-6 md:p-8">
          <div className="flex flex-col items-center space-y-6 text-center md:items-start md:text-left">
            <p className="font-source text-[0.7rem] font-bold uppercase tracking-[0.22em] text-marinho">
              Liga Premiada
            </p>

            <div className="space-y-3">
              <h2 className="max-w-3xl font-oswald text-4xl uppercase tracking-[0.04em] text-marinho md:text-5xl">
                Ainda não participa de nenhum torneio?
              </h2>

              <p className="max-w-2xl font-source text-sm leading-6 text-nevoa md:text-base">
                As inscrições para a Liga Premiada estão abertas! Com uma
                entrada única de <strong>R$ 15</strong>, você concorre a uma
                premiação que pode chegar a até{" "}
                <strong>R$ 10 × o número de participantes</strong>.
              </p>

              <p className="max-w-2xl font-source text-sm leading-6 text-nevoa md:text-base">
                Para participar, basta preencher o formulário de inscrição e
                enviar seu comprovante de pagamento.
              </p>
            </div>

            <div className="grid w-full gap-4 md:grid-cols-2">
              <div className="border border-marinho/15 bg-creme p-4">
                <p className="font-source text-sm font-semibold text-marinho">
                  Entrada única
                </p>
                <p className="mt-1 font-source text-nevoa">
                  Apenas R$ 15 para participar da Liga Premiada.
                </p>
              </div>

              <div className="border border-marinho bg-marinho p-4">
                <p className="font-source text-sm font-semibold text-lima">
                  Premiação
                </p>
                <p className="mt-1 font-source text-creme/80">
                  Até R$ 10 multiplicado pelo total de participantes.
                </p>
              </div>
            </div>

            <div className="w-full border border-marinho/15 bg-creme p-4">
              <p className="font-source font-semibold text-marinho">
                Inscrições abertas até sábado, dia 13
              </p>
              <p className="mt-1 font-source text-sm text-nevoa">
                Garanta sua vaga antes do encerramento das inscrições.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:justify-center md:justify-start">
              <Link
                href="https://forms.gle/6drStjfACv2wGtEcA"
                target="_blank"
                className="inline-flex items-center justify-center bg-marinho px-6 py-3 font-source text-sm font-bold uppercase tracking-[0.12em] text-lima transition-colors hover:bg-marinhoMedio"
              >
                Participar da Liga Premiada
              </Link>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
