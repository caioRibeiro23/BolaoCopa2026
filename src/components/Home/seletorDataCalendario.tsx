"use client";

import { Calendar } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { formatarExtensoBR } from "@/src/utils/formatar-data-extenso";

const DIAS_SEMANA = ["D", "S", "T", "Q", "Q", "S", "S"];

type SeletorDataCalendarioProps = {
  dataSelecionada: Date;
  podeSelecionar: (data: Date) => boolean;
  onSelecionar: (data: Date) => void;
};

function zerarHorario(data: Date) {
  return new Date(data.getFullYear(), data.getMonth(), data.getDate(), 0, 0, 0, 0);
}

function mesmoDia(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export default function SeletorDataCalendario({
  dataSelecionada,
  podeSelecionar,
  onSelecionar,
}: SeletorDataCalendarioProps) {
  const [aberto, setAberto] = useState(false);
  const [mesVisivel, setMesVisivel] = useState(
    () => new Date(dataSelecionada.getFullYear(), dataSelecionada.getMonth(), 1)
  );
  const containerRef = useRef<HTMLDivElement>(null);
  const hoje = zerarHorario(new Date());

  useEffect(() => {
    if (aberto) {
      setMesVisivel(new Date(dataSelecionada.getFullYear(), dataSelecionada.getMonth(), 1));
    }
  }, [aberto, dataSelecionada]);

  useEffect(() => {
    function fecharAoClicarFora(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setAberto(false);
      }
    }

    function fecharComEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setAberto(false);
      }
    }

    document.addEventListener("mousedown", fecharAoClicarFora);
    document.addEventListener("keydown", fecharComEscape);

    return () => {
      document.removeEventListener("mousedown", fecharAoClicarFora);
      document.removeEventListener("keydown", fecharComEscape);
    };
  }, []);

  const primeiroDiaDoMes = new Date(mesVisivel.getFullYear(), mesVisivel.getMonth(), 1);
  const inicioGrade = new Date(primeiroDiaDoMes);
  inicioGrade.setDate(1 - primeiroDiaDoMes.getDay());

  const dias = Array.from({ length: 42 }, (_, index) => {
    const dia = new Date(inicioGrade);
    dia.setDate(inicioGrade.getDate() + index);
    return zerarHorario(dia);
  });

  const nomeMes = mesVisivel.toLocaleDateString("pt-BR", { month: "long", year: "numeric" });

  return (
    <div ref={containerRef} className="relative flex min-w-0 flex-1 justify-center">
      <button
        type="button"
        onClick={() => setAberto((valor) => !valor)}
        className="flex max-w-full cursor-pointer items-center justify-center gap-2 px-2 py-1 text-center transition-colors hover:text-lima"
        aria-haspopup="dialog"
        aria-expanded={aberto}
        aria-label="Abrir calendário para escolher a data"
      >
        <Calendar size={18} className="shrink-0 text-lima" />
        <span className="font-oswald text-lg uppercase tracking-[0.06em] text-creme md:text-3xl">
          {formatarExtensoBR(dataSelecionada)}
        </span>
      </button>

      {aberto && (
        <div
          role="dialog"
          aria-label="Calendário de palpites"
          className="absolute top-[calc(100%+0.75rem)] z-30 w-[min(20rem,calc(100vw-2.5rem))] border border-marinho/15 bg-white p-3 text-tinta shadow-[0_12px_30px_rgba(7,24,51,0.18)]"
        >
          <div className="mb-3 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setMesVisivel(new Date(mesVisivel.getFullYear(), mesVisivel.getMonth() - 1, 1))}
              className="cursor-pointer px-2 py-1 font-oswald text-lg text-marinho hover:text-lima"
              aria-label="Mês anterior"
            >
              &lt;
            </button>
            <p className="font-oswald text-sm uppercase tracking-[0.08em] text-marinho">
              {nomeMes}
            </p>
            <button
              type="button"
              onClick={() => setMesVisivel(new Date(mesVisivel.getFullYear(), mesVisivel.getMonth() + 1, 1))}
              className="cursor-pointer px-2 py-1 font-oswald text-lg text-marinho hover:text-lima"
              aria-label="Próximo mês"
            >
              &gt;
            </button>
          </div>

          <div className="mb-1 grid grid-cols-7 gap-1">
            {DIAS_SEMANA.map((dia, index) => (
              <span
                key={`${dia}-${index}`}
                className="py-1 text-center font-source text-[10px] font-bold uppercase tracking-[0.12em] text-nevoa"
              >
                {dia}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1">
            {dias.map((dia) => {
              const foraDoMes = dia.getMonth() !== mesVisivel.getMonth();
              const selecionado = mesmoDia(dia, dataSelecionada);
              const ehHoje = mesmoDia(dia, hoje);
              const liberado = podeSelecionar(dia);

              return (
                <button
                  key={dia.toISOString()}
                  type="button"
                  disabled={!liberado}
                  onClick={() => {
                    onSelecionar(dia);
                    setAberto(false);
                  }}
                  className={`h-8 font-source text-sm transition-colors ${
                    selecionado
                      ? "bg-marinho text-lima"
                      : liberado
                        ? "cursor-pointer text-marinho hover:bg-lima/40"
                        : "cursor-default text-nevoa/40"
                  } ${foraDoMes && !selecionado ? "opacity-45" : ""} ${
                    ehHoje && !selecionado ? "outline outline-1 outline-marinho/30" : ""
                  }`}
                >
                  {dia.getDate()}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
