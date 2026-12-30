"use client"

import AuthShell from "@/src/components/brand/authShell";
import { sendEmailRecoveryPasswordAction } from "@/src/lib/supabase/recovery-password";
import { MailIcon } from "lucide-react";
import Link from "next/link";

export default function RecoveryAccessPage() {

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        const email = formData.get("email") as string;

        if(!email){
            alert("Por favor, insira um e-mail válido.");
            return;
        }

        try{
            await sendEmailRecoveryPasswordAction(email);
            alert("Instruções de recuperação de senha enviadas para seu e-mail.");  
        } catch (e) {
            console.error("Erro ao enviar email de recuperação", e);
            const errorMessage = e instanceof Error ? e.message : "Erro desconhecido ao enviar email.";
            alert(errorMessage);
        }
    }

    return (
        <AuthShell
            eyebrow="Brasileirão Série A · Bolão entre amigos"
            title="Recupere o acesso"
            description="Informe o e-mail da conta para receber as instruções e voltar a palpitar."
        >
            <div className="flex w-full flex-col items-start gap-1">
                <h2 className="font-oswald text-2xl uppercase tracking-[0.04em] text-marinho sm:text-3xl">Recuperar acesso</h2>
                <p className="font-source text-sm text-nevoa">Insira seu e-mail para receber as instruções de recuperação de senha.</p>
            </div>
            <form className="mt-4 flex w-full flex-col items-start gap-3" onSubmit={handleSubmit}>
                <div className="flex w-full flex-col items-start gap-1">
                    <label className="font-source text-sm text-tinta" htmlFor="email">E-mail</label>
                    <div className="relative w-full">
                        <MailIcon className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-nevoa" />
                        <input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="Seu e-mail"
                            required
                            className="w-full border border-marinho/15 bg-white py-2.5 pl-12 pr-3 font-source text-tinta placeholder:text-nevoa/70 focus:border-marinho focus:outline-none"
                        />
                    </div>
                </div>
                <button type="submit" className="w-full bg-lima px-6 py-2.5 font-source text-sm font-bold uppercase tracking-[0.14em] text-marinho transition-colors hover:bg-marinho hover:text-lima">
                    Enviar instruções
                </button>
            </form>
            <p className="mt-4 w-full text-center font-source text-sm text-nevoa">
                Lembrou a senha? <Link href="/login" className="font-semibold text-marinho hover:underline">Voltar ao login</Link>
            </p>
        </AuthShell>
    )
}
