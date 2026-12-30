interface ProgressBarProps {
    percentage: number
    gradientFrom: string
    gradientTo: string
}

export default function ProgressBar({ percentage, gradientFrom }: ProgressBarProps) {
    const normalizedPercentage = Math.max(0, Math.min(100, percentage))

    return (
        <div className="h-2 w-full overflow-hidden bg-marinho/10">
            <div
                className="h-full transition-all duration-500"
                style={{
                    width: `${normalizedPercentage}%`,
                    background: gradientFrom
                }}
            />
        </div>
    )
}
