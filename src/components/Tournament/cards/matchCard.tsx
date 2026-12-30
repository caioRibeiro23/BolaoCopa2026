import Link from "next/link";
import Flag from "../../cards/iconePais/flag";
import { formatarDataBR } from "@/src/utils/formatar-data";
import { formatarHoraBR } from "@/src/utils/formatar-hora";
import { getCountryAbbr } from "../../cards/iconePais/countryAbbr";

interface MatchCardProps {
    matchId: string;
    championshipId?: string;
    paisCasa: string;
    paisVisitante: string;
    placarCasa: number | null;
    placarVisitante: number | null;
    grupo: string;
    status: "scheduled" | "live" | "finished";
    dateTime: string;
}

function getStatusLabel(status: MatchCardProps["status"]) {
    switch (status) {
        case "live":
            return "Ao vivo";
        case "finished":
            return "Encerrada";
        default:
            return "Aberta";
    }
}

function getStatusClass(status: MatchCardProps["status"]) {
    switch (status) {
        case "live":
            return "border-[#D7263D] text-[#D7263D]";
        case "finished":
            return "border-marinho/20 text-nevoa";
        default:
            return "border-marinho text-marinho";
    }
}

export default function MatchCard({ matchId, championshipId, paisCasa, paisVisitante, placarCasa, placarVisitante, grupo, status:statusOriginal, dateTime }: MatchCardProps) {
    const data = formatarDataBR(dateTime);
    const hora = formatarHoraBR(dateTime);
    const href = championshipId ? `/torneio/matches/${matchId}?championshipId=${championshipId}` : `/torneio/matches/${matchId}`;

    const tempoAtualMilissegundos = new Date().getTime();
    
    const obterTimestampGarantido = (dateTimeStr: string) => {
        let isoStr = dateTimeStr.replace(" ", "T");
        if (!isoStr.endsWith("Z") && !isoStr.includes("-03")) {
            isoStr = `${isoStr}Z`;
        }
        return new Date(isoStr).getTime();
    };

    const jogoEstorouHorario = tempoAtualMilissegundos >= obterTimestampGarantido(dateTime);

    const status = (statusOriginal === "scheduled" && jogoEstorouHorario) ? "live" : statusOriginal;
    return (
        <Link
            href={href}
            aria-label={`Ver palpites dos participantes da partida entre ${paisCasa} e ${paisVisitante}`}
            className="group block focus:outline-none focus:ring-2 focus:ring-marinho/30"
        >
            <article className="flex flex-col gap-5 border border-marinho/15 bg-white p-4 transition-colors hover:border-marinho">
                <div className="flex flex-wrap items-center justify-between gap-2 font-source text-xs uppercase tracking-[0.12em] text-nevoa">
                    <span>{grupo}</span>
                    <span className={`border px-3 py-2 ${getStatusClass(status)}`}>{getStatusLabel(status)}</span>
                </div>

                <div className="flex items-center justify-between gap-4 text-sm font-bold text-marinho">
                    <div className="flex min-w-0 flex-1 flex-col items-center gap-2 text-center">
                        <Flag country={paisCasa} />
                        <div className="hidden truncate md:flex">{paisCasa}</div>
                        <span className="font-source text-[11px] text-nevoa md:hidden">{getCountryAbbr(paisCasa)}</span>
                    </div>

                    <div className="flex min-w-24 flex-col items-center gap-2">
                        <span className="font-oswald text-4xl tracking-[0.08em] text-marinho">
                            {status!== "scheduled" ? `${placarCasa} x ${placarVisitante}` : "-- x --"}
                        </span>
                        <span className="font-source text-[11px] uppercase tracking-[0.14em] text-nevoa">
                            {data} • {hora}
                        </span>
                    </div>

                    <div className="flex min-w-0 flex-1 flex-col items-center gap-2 text-center">
                        <Flag country={paisVisitante} />
                        <div className="hidden truncate md:flex">{paisVisitante}</div>
                        <span className="font-source text-[11px] text-nevoa md:hidden">{getCountryAbbr(paisVisitante)}</span>
                    </div>
                </div>

                <div className="flex flex-col gap-3 pt-4 font-source text-xs text-nevoa">
                    <div className="h-px w-full bg-marinho/10" />
                    <span className="inline-flex items-center gap-2 font-bold uppercase tracking-[0.12em] text-marinho">
                        Ver palpites dos participantes
                        <span aria-hidden="true">→</span>
                    </span>
                </div>
            </article>
        </Link>
    )
}
