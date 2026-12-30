interface UserBoxProps {
    shortName: string;
}

export default function UserBox({ shortName }: UserBoxProps) {
    return(
        <div className="flex h-10 aspect-square items-center justify-center bg-marinho px-1.5 py-2 font-oswald text-sm tracking-[0.08em] text-lima">{shortName}</div>
    )
}
