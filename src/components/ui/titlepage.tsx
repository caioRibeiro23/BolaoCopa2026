interface TitlePageProps {
    title: string;
}

export default function TitlePage({ title }: TitlePageProps) {
    return(
        <div className="flex w-full flex-col gap-2 border-b border-marinho/15 pb-4">
            <p className="font-source text-[0.7rem] font-bold uppercase tracking-[0.24em] text-marinho/70">
                Bolão Série A
            </p>
            <h1 className="font-oswald text-3xl uppercase tracking-[0.04em] text-marinho md:text-4xl">{title}</h1>
        </div>
    )
}
