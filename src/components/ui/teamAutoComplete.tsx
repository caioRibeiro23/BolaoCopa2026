import { useEffect, useMemo, useRef, useState } from "react";

interface TeamAutocompleteProps {
  label: string;
  name: string;
  placeholder: string;
  teams: string[];
  disabled?: boolean;
}

export function TeamAutocomplete({
  label,
  name,
  placeholder,
  teams,
  disabled = false,
}: TeamAutocompleteProps) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const filteredTeams = useMemo(() => {
    return teams.filter((team) =>
      team.toLowerCase().includes(query.toLowerCase())
    );
  }, [query, teams]);

  return (
    <div ref={containerRef} className="flex flex-col gap-2">
  <span className="font-source text-sm font-semibold text-marinho">
    {label}
  </span>

  <div className="relative">
    <input
      name={name}
      value={query}
      onChange={(e) => {
        setQuery(e.target.value);
        setOpen(true);
      }}
      onFocus={() => setOpen(true)}
      placeholder={placeholder}
      autoComplete="off"
      className="w-full border border-marinho/20 bg-creme px-4 py-3 font-source text-marinho placeholder:text-nevoa focus:border-marinho focus:outline-none"
      disabled={disabled}
    />

    {open && filteredTeams.length > 0 && (
      <div className="absolute z-50 mt-2 max-h-60 w-full overflow-y-auto border border-marinho/15 bg-white">
        {filteredTeams.map((team) => (
          <button
            key={team}
            type="button"
            onClick={() => {
              setQuery(team);
              setOpen(false);
            }}
            className="block w-full px-4 py-3 text-left font-source text-marinho hover:bg-creme"
          >
            {team}
          </button>
        ))}
      </div>
    )}
  </div>
</div>);
}
