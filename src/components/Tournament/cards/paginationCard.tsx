interface PaginationCardProps {
    number: string | number;
    isActive?: boolean;
    disabled?: boolean;
    isEllipsis?: boolean;
    onClick?: () => void;
}

export default function PaginationCard({ number, isActive, disabled, isEllipsis, onClick }: PaginationCardProps) {
    if (isEllipsis) {
        return (
            <span className="inline-flex h-12 min-w-12 items-center justify-center border border-transparent font-source text-sm text-nevoa">
                {number}
            </span>
        );
    }

    const className = `inline-flex h-12 w-12 items-center justify-center border font-source text-sm transition-colors ${isActive ? "border-marinho bg-marinho text-lima" : "border-marinho/20 bg-white text-marinho hover:border-marinho hover:bg-marinho hover:text-lima"} ${disabled ? "pointer-events-none opacity-40" : ""}`;

    return (
        <button type="button" aria-current={isActive ? "page" : undefined} className={className} onClick={onClick} disabled={disabled}>
            {number}
        </button>
    );
}
