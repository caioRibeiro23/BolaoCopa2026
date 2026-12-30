interface FilterCardProps {
    text: string;
    isActive: boolean;
    onClick?: () => void;
}

export default function FilterCard({ text, isActive, onClick }: FilterCardProps) {
    const className = `inline-flex items-center justify-center border px-4 py-2 font-source text-sm transition-colors ${isActive ? "border-marinho bg-marinho text-lima" : "border-marinho/20 bg-white text-marinho hover:border-marinho hover:bg-marinho hover:text-lima"}`;

    return (
        <button type="button" aria-current={isActive ? "page" : undefined} className={className} onClick={onClick}>
            {text}
        </button>
    );
}
