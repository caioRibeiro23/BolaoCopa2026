import Link from "next/link";
import FaixaLosangos from "../brand/faixaLosangos";
import MarcaBolazzo from "../brand/marcaBolazzo";

export default function HeroSection() {
    return (
        <>
            <section className="relative overflow-hidden bg-lima text-marinho">
                <div className="pointer-events-none absolute inset-0 opacity-[0.12]">
                    <svg className="h-full w-full" preserveAspectRatio="xMidYMid slice">
                        <defs>
                            <pattern id="hero-losangos" width="72" height="72" patternUnits="userSpaceOnUse">
                                <path d="M36 4 68 36 36 68 4 36Z" fill="none" stroke="#071833" strokeWidth="2" />
                            </pattern>
                        </defs>
                        <rect width="100%" height="100%" fill="url(#hero-losangos)" />
                    </svg>
                </div>

                <div className="relative mx-auto grid w-full max-w-7xl gap-10 px-6 py-12 md:grid-cols-[1.15fr_0.85fr] md:items-center md:px-14 md:py-16">
                    <div className="flex flex-col items-start gap-5">
                        <p className="font-source text-[0.72rem] font-bold uppercase tracking-[0.28em] text-marinho/70">
                            Brasileirão Série A · Bolão entre amigos
                        </p>
                        <h1 className="font-oswald text-5xl uppercase leading-[0.9] tracking-[0.02em] text-marinho md:text-7xl">
                            Palpite
                            <span className="block">a rodada</span>
                        </h1>
                        <p className="max-w-xl font-source text-base leading-7 text-marinho/80 md:text-lg">
                            Acompanhe os jogos, registre o placar antes do apito inicial e dispute o ranking com a sua turma.
                        </p>
                        <div className="flex w-full flex-col gap-3 pt-2 sm:w-auto sm:flex-row">
                            <Link
                                href="/regras"
                                aria-label="Ver Regras"
                                className="inline-flex items-center justify-center bg-marinho px-6 py-3 font-source text-sm font-bold uppercase tracking-[0.14em] text-lima transition-colors hover:bg-marinhoMedio"
                            >
                                Ver regras
                            </Link>
                            <Link
                                href="/meusTorneios"
                                aria-label="Ver Torneios"
                                className="inline-flex items-center justify-center border-2 border-marinho px-6 py-3 font-source text-sm font-bold uppercase tracking-[0.14em] text-marinho transition-colors hover:bg-marinho hover:text-lima"
                            >
                                Ver torneios
                            </Link>
                        </div>
                    </div>

                    <div className="relative hidden md:block">
                        <div className="ml-auto flex w-full max-w-sm flex-col bg-marinho px-8 py-9 text-creme">
                            <MarcaBolazzo tone="lime" className="h-28 w-28" />
                            <p className="mt-6 font-oswald text-4xl uppercase tracking-[0.08em] text-lima">
                                Série A
                            </p>
                            <p className="mt-2 font-source text-sm leading-6 text-creme/75">
                                Um campeonato de pontos corridos, um bolão de placar e um ranking para fechar a temporada.
                            </p>
                            <div className="mt-6 h-px w-16 bg-lima" />
                            <p className="mt-4 font-source text-[0.7rem] font-bold uppercase tracking-[0.24em] text-lima">
                                Palpites da rodada abertos
                            </p>
                        </div>
                    </div>
                </div>
            </section>
            <FaixaLosangos patternId="losangos-hero" />
        </>
    );
}
