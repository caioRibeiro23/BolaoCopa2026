"use client";

import { useRouter } from "next/navigation";

interface BackButtonProps {
    label?: string;
    className?: string;
}

export default function BackButton({
    label = "Voltar",
    className = "",
}: BackButtonProps) {
    const router = useRouter();

    return (
        <button
            type="button"
            onClick={() => router.back()}
            className={`inline-flex items-center gap-2 border border-marinho/20 bg-white px-4 py-2 font-source text-sm font-semibold uppercase tracking-[0.12em] text-marinho transition-colors duration-200 hover:bg-marinho hover:text-lima ${className}`}
            aria-label="Voltar para a página anterior"
        >
            <span aria-hidden="true">←</span>
            {label}
        </button>
    );
}
