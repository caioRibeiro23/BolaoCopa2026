export default function caixaPlacarEncerrado({placar}: {placar?: number }) {
    return (
        <div className="flex flex-col items-center justify-center gap-1">
            <span className="font-source text-[0.65rem] font-bold uppercase tracking-[0.16em] text-nevoa">Palpite</span>
            <div className="flex aspect-square w-11 items-center justify-center border border-marinho/20 bg-creme text-center font-oswald text-2xl text-nevoa bp-540:w-13">
                {placar !== undefined ? placar : <span className="text-nevoa">-</span>}
            </div>
        </div>
    );
}
