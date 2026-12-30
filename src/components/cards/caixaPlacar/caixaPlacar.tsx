"use client";

interface CaixaPlacarProps {
  casaOuVisitante: "casa" | "visitante";
    value: number | null;
    onChange: (val: number | null) => void;
    disabled?: boolean;
    isFinal?: boolean;
}

export default function caixaPlacar({casaOuVisitante, value, onChange, disabled = false, isFinal = false}: CaixaPlacarProps) {
    return (
        <div className="flex flex-col items-center justify-center gap-1">
            <span className="font-source text-[0.65rem] font-bold uppercase tracking-[0.16em] text-nevoa">Palpite</span>
            <input
                type="text"
                inputMode="numeric"
                required
                name={`placar-${casaOuVisitante}`}
                value={value === null ? "" : String(value)}
                disabled={disabled}
                className={`aspect-square w-11 bg-creme text-center font-oswald text-2xl text-marinho placeholder:text-nevoa/70 focus:outline-none disabled:opacity-70 bp-540:w-13 ${isFinal ? "border-2 border-marinho" : "border border-marinho/25 focus:border-marinho"}`}
                placeholder="?"
                autoComplete="off"
                onInput={(event) => {
                    const rawValue = (event.target as HTMLInputElement).value.replace(/\D/g, "")
                    onChange(rawValue === "" ? null : parseInt(rawValue, 10));
                }}
                maxLength={2}
            />
        </div>
    );
}
