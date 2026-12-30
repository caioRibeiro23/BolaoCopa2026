'use client'

import { loginWithGoogle } from "@/src/lib/supabase/auth-actions"
import AuthShell from "@/src/components/brand/authShell"
import { LockKeyhole, MailIcon, Eye, EyeOff, Loader2 } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useActionState, useState } from "react"

type AuthActionState = {
  error: string
}

type LoginFormProps = {
  action: (previousState: AuthActionState, formData: FormData) => Promise<AuthActionState>
  registered?: boolean
}

const initialState: AuthActionState = { error: "" }

export default function LoginForm({ action, registered }: LoginFormProps) {
  const [showPassword, setShowPassword] = useState(false)
  const [state, formAction, pending] = useActionState(action, initialState)

  return (
    <AuthShell
      eyebrow="Brasileirão Série A · Bolão entre amigos"
      title="Entre na rodada"
      description="Acesse sua conta para registrar os placares, acompanhar os jogos e disputar o ranking."
    >
      <div className="flex flex-col items-start gap-1">
        <h2 className="font-oswald text-2xl uppercase tracking-[0.04em] text-marinho sm:text-3xl">Entrar</h2>
        <p className="font-source text-sm text-nevoa">Bem-vindo de volta. Faça login para continuar.</p>
      </div>

      {registered && (
        <div className="mt-5 w-full border border-marinho/15 bg-lima/25 px-3 py-2">
          <p className="font-source text-xs text-marinho">Conta criada com sucesso. Faça login para continuar.</p>
        </div>
      )}

      {state.error && (
        <div className="mt-5 w-full border border-red-300 bg-red-50 px-3 py-2">
          <p className="font-source text-xs text-red-700">{state.error}</p>
        </div>
      )}

      <form action={loginWithGoogle} className="mt-4 w-full">
        <button type="submit" className="flex w-full cursor-pointer items-center justify-center gap-3 border border-marinho/20 bg-white px-6 py-2.5 transition-colors hover:border-marinho">
          <Image
            src="google-logo.svg"
            alt="Google"
            className="h-5 w-5"
            width={20}
            height={20}
          />
          <span className="font-source font-medium text-marinho">
            Entrar com Google
          </span>
        </button>
      </form>

      <div className="mt-3 flex w-full items-center gap-3">
        <div className="h-px flex-1 bg-marinho/10" />
        <span className="font-source text-xs uppercase tracking-[0.16em] text-nevoa">ou</span>
        <div className="h-px flex-1 bg-marinho/10" />
      </div>

      <form action={formAction} className="mt-3 flex w-full flex-col items-start gap-3">
        <div className="flex w-full flex-col items-start gap-1">
          <label className="font-source text-sm text-tinta" htmlFor="email">E-mail</label>
          <div className="relative w-full">
            <MailIcon className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-nevoa" />
            <input
              id="email"
              name="email"
              type="email"
              placeholder="seuemail@exemplo.com"
              required
              className="w-full border border-marinho/15 bg-white py-2.5 pl-12 pr-3 font-source text-tinta placeholder:text-nevoa/70 focus:border-marinho focus:outline-none"
            />
          </div>
        </div>

        <div className="flex w-full flex-col items-start gap-1">
          <div className="flex w-full items-center justify-between">
            <label className="font-source text-sm text-tinta" htmlFor="password">Senha</label>
            <Link href="/recovery-acess" className="font-source text-xs font-semibold text-marinho hover:underline">
              Esqueci minha senha
            </Link>
          </div>
          <div className="relative w-full">
            <LockKeyhole className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-nevoa" />
            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="Digite sua senha"
              required
              className="w-full border border-marinho/15 bg-white py-2.5 pl-12 pr-12 font-source text-tinta placeholder:text-nevoa/70 focus:border-marinho focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-nevoa transition-colors hover:text-marinho"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={pending}
          className="mt-1 flex w-full cursor-pointer items-center justify-center gap-2 bg-lima px-6 py-2.5 font-source text-sm font-bold uppercase tracking-[0.14em] text-marinho transition-colors hover:bg-marinho hover:text-lima disabled:cursor-not-allowed disabled:opacity-50"
        >
          {pending && <Loader2 size={20} className="animate-spin" />}
          {pending ? "Entrando..." : "Entrar no bolão"}
        </button>
      </form>

      <p className="mt-4 w-full text-center font-source text-sm text-nevoa">
        Ainda não tem uma conta? <Link href="/register" className="font-semibold text-marinho hover:underline">Cadastre-se</Link>
      </p>
    </AuthShell>
  )
}
