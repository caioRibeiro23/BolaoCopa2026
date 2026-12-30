interface TitlePageProps {
    title: string;
    featured?: boolean;
}

export default function TitlePage({ title, featured = false }: TitlePageProps) {
    return(
        <div className={`flex w-full flex-col gap-2 pb-4 ${featured ? "" : "border-b border-marinho/15"}`}>
            <p className="font-source text-[0.7rem] font-bold uppercase tracking-[0.24em] text-marinho/70">
                Bolão Série A
            </p>
            <h1 className="font-oswald text-3xl uppercase tracking-[0.04em] text-marinho md:text-4xl">{title}</h1>
            {featured && <span className="mt-1 h-1 w-16 bg-lima" aria-hidden="true" />}
        </div>
    )
}
