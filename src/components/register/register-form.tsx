'use client'

import AuthShell from "@/src/components/brand/authShell"
import { LockKeyhole, MailIcon, Eye, EyeOff, Loader2, User } from "lucide-react"
import Link from "next/link"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { translateSupabaseError } from "../../utils/supabase-errors"
import { createClient } from "@/src/lib/supabase/client"

const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&.#_-])[A-Za-z\d@$!%*?&.#_-]{8,}$/

export default function RegisterForm() {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [error, setError] = useState("")
  const [pending, setPending] = useState(false)
  const router = useRouter()

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError("")
    setPending(true)

    const form = new FormData(e.currentTarget)
    const fullName = (form.get("fullName") as string) || ""
    const email = (form.get("email") as string) || ""
    const password = (form.get("password") as string) || ""
    const confirmPassword = (form.get("confirmPassword") as string) || ""

    if (!fullName) {
      setError("Nome completo é obrigatório.")
      setPending(false)
      return
    }

    if (!email || !password || !confirmPassword) {
      setError("Preencha todos os campos para criar a conta.")
      setPending(false)
      return
    }

    if (password.length < 8 || !passwordRegex.test(password)) {
      setError(
        "A senha deve ter no mínimo 8 caracteres, incluindo letras maiúsculas, minúsculas, números e caracteres especiais."
      )
      setPending(false)
      return
    }

    if (password !== confirmPassword) {
      setError("As senhas não coincidem.")
      setPending(false)
      return
    }

    try {
      const supabase = createClient()
      const { error: supaError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { full_name: fullName },
        },
      })

      if (supaError) {
        setError(translateSupabaseError(supaError))
        setPending(false)
        return
      }

      router.push('/login?registered=true')
    } catch (err) {
      setError('Ocorreu um erro inesperado.')
      console.error(err)
      setPending(false)
    }
  }

  return (
    <AuthShell
      eyebrow="Brasileirão Série A · Bolão entre amigos"
      title="Entre no bolão"
      description="Crie sua conta, escolha seus placares e dispute a temporada com a sua turma."
    >
      <div className="flex w-full flex-col items-start gap-1">
        <h2 className="font-oswald text-2xl uppercase tracking-[0.04em] text-marinho sm:text-3xl">Criar conta</h2>
        <p className="font-source text-sm text-nevoa">Junte-se ao bolão do Brasileirão.</p>
      </div>

      <form onSubmit={handleSubmit} className="mt-3 flex w-full flex-col items-start gap-2.5">
        {error && (
          <div className="flex w-full items-center gap-3 border border-red-300 bg-red-50 px-4 py-3">
            <p className="font-source text-sm leading-relaxed text-red-700">{error}</p>
          </div>
        )}

        <div className="flex w-full flex-col items-start gap-1">
          <label className="font-source text-sm text-tinta" htmlFor="fullName">Nome completo</label>
          <div className="relative w-full">
            <User className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-nevoa" />
            <input
              id="fullName"
              name="fullName"
              type="text"
              placeholder="Seu nome completo"
              required
              className="w-full border border-marinho/15 bg-white py-2 pl-12 pr-3 font-source text-tinta placeholder:text-nevoa/70 focus:border-marinho focus:outline-none"
            />
          </div>
        </div>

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
              className="w-full border border-marinho/15 bg-white py-2 pl-12 pr-3 font-source text-tinta placeholder:text-nevoa/70 focus:border-marinho focus:outline-none"
            />
          </div>
        </div>

        <div className="flex w-full flex-col items-start gap-2">
          <label className="font-source text-sm text-tinta" htmlFor="password">Senha</label>
          <div className="relative w-full">
            <LockKeyhole className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-nevoa" />
            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="Crie uma senha segura"
              required
              className="w-full border border-marinho/15 bg-white py-2 pl-12 pr-12 font-source text-tinta placeholder:text-nevoa/70 focus:border-marinho focus:outline-none"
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

        <div className="flex w-full flex-col items-start gap-1">
          <label className="font-source text-sm text-tinta" htmlFor="confirmPassword">Confirmar senha</label>
          <div className="relative w-full">
            <LockKeyhole className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-nevoa" />
            <input
              id="confirmPassword"
              name="confirmPassword"
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Confirme sua senha"
              required
              className="w-full border border-marinho/15 bg-white py-2 pl-12 pr-12 font-source text-tinta placeholder:text-nevoa/70 focus:border-marinho focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-nevoa transition-colors hover:text-marinho"
            >
              {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={pending}
          className="mt-1 flex w-full cursor-pointer items-center justify-center gap-2 bg-lima px-6 py-2.5 font-source text-sm font-bold uppercase tracking-[0.14em] text-marinho transition-colors hover:bg-marinho hover:text-lima disabled:cursor-not-allowed disabled:opacity-50"
        >
          {pending && <Loader2 size={20} className="animate-spin" />}
          {pending ? "Criando conta..." : "Criar minha conta"}
        </button>
      </form>

      <p className="mt-3 w-full text-center font-source text-sm text-nevoa">
        Já tem uma conta?{" "}
        <Link href="/login" className="font-semibold text-marinho hover:underline">
          Faça login
        </Link>
      </p>
    </AuthShell>
  )
}
