import countries from "i18n-iso-countries";
import pt from "i18n-iso-countries/langs/pt.json";

countries.registerLocale(pt);

export default function Flag({ country }: { country: string }) {
    const nomesPadronizados: Record<string, string> = {
        "Holanda": "Países Baixos",
        "Estados Unidos": "Estados Unidos da América",
        "Irã": "Irão",
        "RD Congo": "República Democrática do Congo",
        "República Tcheca": "Chéquia",
    };
    const nomeBuscado = nomesPadronizados[country] || country;
    let cod = countries.getAlpha2Code(nomeBuscado, "pt");
    if (country.toLowerCase() === "inglaterra") {
        cod = "gb-eng"; 
    }
    if (country.toLowerCase() === "escócia") {
        cod = "gb-sct"; 
    } else if (country.toLowerCase() === "rd congo" || country.toLowerCase() === "congo" || country.toLowerCase() === "república democrática do congo") {
        cod = "cd"; // 🔥 Força o código ISO correto da República Democrática do Congo
    }
    const iniciais = country
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^A-Za-z]/g, "")
        .toUpperCase()
        .slice(0, 3);

    return (
        <div className="flex h-12 w-12 items-center justify-center border border-marinho/15 bg-creme px-2">
            {cod ? (
                <img 
                    src={`https://flagcdn.com/w40/${cod.toLowerCase()}.png`} 
                    alt={country}
                    className="h-4 w-7"
                />
            ) : (
                <span className="font-oswald text-sm tracking-[0.08em] text-marinho">{iniciais || "?"}</span>
            )}
        </div>
    );
}