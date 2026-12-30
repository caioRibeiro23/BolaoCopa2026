import Link from "next/link";
import FaixaLosangos from "../brand/faixaLosangos";
import LogoBolazzo from "../brand/logoBolazzo";

export default function Footer() {
    return (
        <footer className="bg-marinho text-creme">
            <FaixaLosangos patternId="losangos-footer" />
            <div className="mx-auto grid max-w-7xl gap-8 px-8 py-10 lg:grid-cols-[1fr_auto_1fr] lg:items-center md:px-14">
                <div className="space-y-2 text-center lg:text-left">
                    <p className="font-source text-[0.7rem] font-bold uppercase tracking-[0.22em] text-lima">
                        Bolão Brasileirão
                    </p>
                    <p className="font-source text-sm text-creme/65">
                        Palpites entre amigos, rodada após rodada.
                    </p>
                </div>

                <div className="flex flex-col items-center">
                    <Link href="/" className="transition-opacity hover:opacity-80" aria-label="Ir para a home">
                        <LogoBolazzo inverted />
                    </Link>
                </div>

                <div className="space-y-2 text-center lg:text-right">
                    <p className="font-source text-[0.7rem] font-bold uppercase tracking-[0.22em] text-lima">
                        Informações úteis
                    </p>
                    <div className="flex flex-col gap-1 font-source text-sm text-creme/70">
                        <Link href="/meusTorneios" className="transition-colors hover:text-lima">
                            Meus torneios
                        </Link>
                        <Link href="/regras" className="transition-colors hover:text-lima">
                            Regras do bolão
                        </Link>
                        <Link href="/extra" className="transition-colors hover:text-lima">
                            Extras e novidades
                        </Link>
                    </div>
                </div>
            </div>

            <div className="mx-auto max-w-7xl border-t border-creme/10 px-8 py-4 text-center font-source text-xs text-creme/50 md:px-14">
                <p>Desenvolvido para organizar a competição, os palpites e a experiência dos participantes.</p>
            </div>
        </footer>
    );
}
