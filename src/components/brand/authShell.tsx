import FaixaLosangos from "./faixaLosangos";
import LogoBolazzo from "./logoBolazzo";
import MarcaBolazzo from "./marcaBolazzo";

type AuthShellProps = {
  children: React.ReactNode;
  eyebrow: string;
  title: string;
  description: string;
};

export default function AuthShell({ children, eyebrow, title, description }: AuthShellProps) {
  return (
    <div className="relative h-dvh max-h-dvh overflow-hidden bg-marinho text-creme">
      <div className="pointer-events-none absolute inset-0 opacity-[0.12]">
        <svg className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <pattern id="auth-losangos" width="72" height="72" patternUnits="userSpaceOnUse">
              <path d="M36 4 68 36 36 68 4 36Z" fill="none" stroke="#C8FF00" strokeWidth="2" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#auth-losangos)" />
        </svg>
      </div>

      <div className="relative mx-auto flex h-full w-full max-w-6xl items-center px-3 py-3 pb-12 lg:px-10 lg:py-6 lg:pb-14">
        <div className="grid w-full items-stretch lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          <aside className="hidden min-h-0 flex-col justify-between lg:flex">
            <LogoBolazzo inverted />
            <div className="max-w-md">
              <p className="font-source text-[0.72rem] font-bold uppercase tracking-[0.28em] text-lima/80">
                {eyebrow}
              </p>
              <h1 className="mt-3 font-oswald text-5xl uppercase leading-[0.9] tracking-[0.02em] text-creme xl:text-6xl">
                {title}
              </h1>
              <p className="mt-4 font-source text-base leading-7 text-creme/75">
                {description}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <MarcaBolazzo tone="lime" className="h-14 w-14" />
              <p className="font-source text-sm leading-6 text-creme/70">
                Bolão entre amigos.
                <br />
                Palpite, acompanhe e dispute a Série A.
              </p>
            </div>
          </aside>

          <section className="flex items-center justify-center lg:justify-end">
            <div className="flex max-h-full w-full max-w-md flex-col overflow-y-auto border-t-4 border-lima bg-creme px-4 py-4 text-tinta sm:px-6 sm:py-5 md:px-8 md:py-6">
              <div className="mb-3 lg:hidden">
                <LogoBolazzo compact />
              </div>
              {children}
            </div>
          </section>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0">
        <FaixaLosangos patternId="losangos-auth" tone="lime" />
      </div>
    </div>
  );
}
