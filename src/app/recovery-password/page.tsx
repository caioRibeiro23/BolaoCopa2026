"use client"

import AuthShell from "@/src/components/brand/authShell";
import { createClient } from "@/src/lib/supabase/client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function RecoveryPasswordPage() {

    const router = useRouter();

    useEffect(() => {
    async function checkSession() {
        const supabase = createClient();

        // If a code is present in the URL (forwarded from /auth/confirm),
        // perform the exchange in the browser so the PKCE verifier
        // (stored in localStorage) is available.
        try {
            const url = new URL(window.location.href);
            const code = url.searchParams.get('code');
            if (code) {
                console.log('[recovery-password] found code in URL, exchanging on client');
                const { error } = await supabase.auth.exchangeCodeForSession(code);
                console.log('[recovery-password] exchangeCodeForSession result', error);

                // Remove code from URL for cleanliness
                url.searchParams.delete('code');
                window.history.replaceState({}, document.title, url.pathname + url.search);
            }
        } catch (err) {
            console.error('[recovery-password] error during client exchange', err);
        }

        const {
            data: { session },
        } = await supabase.auth.getSession();

        console.log('[recovery-password] session after exchange:', session);
    }

    checkSession();
    }, []);

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        const password = formData.get("password") as string;
        const confirmPassword = formData.get("confirmPassword") as string;
        if(!password || !confirmPassword){
            alert("Por favor, preencha ambos os campos de senha.");
            return;
        }
        if(password !== confirmPassword){
            alert("As senhas não coincidem. Por favor, tente novamente.");
            return;
        }
        try{
            const supabase = createClient();
            const { data: { session } } = await supabase.auth.getSession();
            console.log('[recovery-password] session at submit:', session);

            if (!session) {
                alert("Sessão de autenticação não encontrada. Volte ao link enviado por email e tente novamente.");
                return;
            }

            console.log('[recovery-password] attempting updateUser for new password');
            const { error, data } = await supabase.auth.updateUser({ password });
            console.log('[recovery-password] updateUser result:', { error, data });
            if (error) throw new Error(error.message);

            alert("Senha redefinida com sucesso! Você pode agora fazer login com sua nova senha.");
            setTimeout(() => {
                router.push('/login')
            }, 2000)
        } catch (e) {
            console.error("Erro ao redefinir senha", e);

            const errorMessage = e instanceof Error ? e.message : "Erro desconhecido ao redefinir senha.";
            alert(errorMessage);
        }
    }

  return (
    <AuthShell
        eyebrow="Brasileirão Série A · Bolão entre amigos"
        title="Nova senha"
        description="Defina uma senha nova para voltar a acompanhar a rodada."
    >
        <div className="flex w-full flex-col items-start gap-1">
            <h2 className="font-oswald text-2xl uppercase tracking-[0.04em] text-marinho sm:text-3xl">Redefinir senha</h2>
            <p className="font-source text-sm text-nevoa">Insira sua nova senha abaixo.</p>
        </div>
        <form className="mt-4 flex w-full flex-col items-start gap-3" onSubmit={handleSubmit}>
            <div className="flex w-full flex-col items-start gap-1">
                <label className="font-source text-sm text-tinta" htmlFor="password">Senha</label>
                <input
                    id="password"
                    name="password"
                    type="password"
                    placeholder="Digite sua nova senha"
                    required
                    className="w-full border border-marinho/15 bg-white px-3 py-2.5 font-source text-sm text-tinta placeholder:text-nevoa/70 focus:border-marinho focus:outline-none"
                />
            </div>
            <div className="flex w-full flex-col items-start gap-1">
                <label className="font-source text-sm text-tinta" htmlFor="confirmPassword">Confirmar senha</label>
                <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type="password"
                    placeholder="Confirme sua nova senha"
                    required
                    className="w-full border border-marinho/15 bg-white px-3 py-2.5 font-source text-sm text-tinta placeholder:text-nevoa/70 focus:border-marinho focus:outline-none"
                />
            </div>
            <button type="submit" className="w-full bg-lima px-6 py-2.5 font-source text-sm font-bold uppercase tracking-[0.14em] text-marinho transition-colors hover:bg-marinho hover:text-lima">
                Redefinir senha
            </button>
        </form>
    </AuthShell>
  )
}
