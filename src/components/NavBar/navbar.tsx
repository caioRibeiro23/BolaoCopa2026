'use client'

import { logoutAction } from "@/src/lib/supabase/auth-actions";
import { ChevronDown, Menu, User, LogOut, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import LogoBolazzo from "../brand/logoBolazzo";

const links = [
  { href: "/", label: "Home" },
  { href: "/meusTorneios", label: "Torneios" },
  { href: "/regras", label: "Regras" },
  { href: "/extra", label: "Extra" }
];

type NavBarProps = {
  userData?: {
    name?: string;
    pts?: number;
    avatarUrl?: string;
  }
}

export default function NavBar({ userData }: NavBarProps) {
  const [isNavOpen, setIsNavOpen] = useState(false);
  const toggleNav = () => setIsNavOpen(!isNavOpen);
  const [isSelectOpen, setIsSelectOpen] = useState(false);
  const currentUser = userData;
  
  const userAvatar = currentUser?.avatarUrl || "/copa.png";
  
  return (
    <header className="sticky top-0 left-0 right-0 z-20 bg-marinho">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center justify-between py-3">
          
          <Link href="/" className="flex items-center" aria-label="Ir para a home">
            <LogoBolazzo inverted compact />
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            {links.map((link) => (
              <Link href={link.href} key={link.href}>
                <span className="px-4 py-2 font-source text-sm font-semibold uppercase tracking-[0.12em] text-creme/75 transition-colors hover:text-lima">
                  {link.label}
                </span>
              </Link>
            ))}
          </div>

          <div className="lg:hidden flex items-center">
            <button 
              onClick={toggleNav} 
              aria-label={isNavOpen ? "Fechar menu" : "Abrir menu"}
              className="inline-flex items-center justify-center p-2 text-creme/80 transition-colors hover:text-lima focus:outline-none"
            >
              {isNavOpen ? (
                <X className="h-8 w-8" />
              ) : (
                <Menu className="h-8 w-8" />
              )}
            </button>
          </div>

          <div className="hidden lg:flex items-center gap-5">
            <div className="flex items-baseline gap-1.5 border border-lima/40 px-3 py-1.5">
              <span className="font-oswald text-2xl leading-none text-lima">{userData?.pts ?? 0}</span>
              <span className="font-source text-[0.65rem] font-bold uppercase tracking-[0.18em] text-creme/70">pts</span>
            </div>
            
            <div className="relative">
              <button 
                onClick={() => setIsSelectOpen(!isSelectOpen)}
                className="flex items-center gap-3 border border-creme/20 px-3 py-1.5 text-creme transition-colors hover:border-lima hover:cursor-pointer focus:outline-none"
              >
                <div className="relative h-8 w-8 shrink-0 overflow-hidden bg-creme">
                  <Image src={userAvatar} alt="Perfil" fill className="object-cover" />
                </div>
                <span className="font-source text-sm font-medium">{currentUser?.name || "Jogador"}</span>
                <ChevronDown size={16} className={`transition-transform ${isSelectOpen ? 'rotate-180' : ''}`} />
              </button>

              {isSelectOpen && (
                <div className="absolute right-0 mt-2 w-48 overflow-hidden border border-lima/25 bg-marinhoMedio">
                  <Link href="/perfil">
                    <button className="w-full px-4 py-3 text-left font-source text-sm text-creme/80 transition-colors hover:bg-lima hover:text-marinho hover:cursor-pointer">
                      Meu Perfil
                    </button>
                  </Link>
                  <form action={logoutAction}>
                    <button type="submit" className="w-full border-t border-creme/10 px-4 py-3 text-left font-source text-sm text-red-300 transition-colors hover:bg-red-500/10 hover:cursor-pointer">
                      Sair
                    </button>
                  </form>
                </div>
              )}
            </div>
          </div>
        </nav>
      </div>
      <div className="h-1.5 bg-lima" />

      {isNavOpen && (
        <div className="lg:hidden border-t border-creme/10 bg-marinho">
          <div className="flex flex-col gap-5 px-4 py-6">
            
            <div className="flex flex-col gap-4 border border-creme/15 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <div className="relative h-12 w-12 shrink-0 overflow-hidden bg-creme">
                  <Image src={userAvatar} alt="Perfil" fill className="object-cover" />
                </div>
                <div className="flex flex-col">
                  <span className="font-source text-base font-bold text-creme">{currentUser?.name || "Jogador"}</span>
                  <Link 
                    href="/perfil" 
                    onClick={() => setIsNavOpen(false)}
                    className="mt-0.5 flex items-center gap-1 font-source text-xs text-lima hover:underline"
                  >
                    <User size={12} />
                    Ver Meu Perfil
                  </Link>
                </div>
              </div>

              <div className="flex items-baseline gap-1.5 self-start border border-lima/40 px-3 py-1.5 sm:self-auto">
                <span className="font-oswald text-2xl leading-none text-lima">{userData?.pts ?? 0}</span>
                <span className="font-source text-[0.65rem] font-bold uppercase tracking-[0.18em] text-creme/70">pts</span>
              </div>
            </div>

            <div className="flex flex-col">
              {links.map((link) => (
                <Link
                  href={link.href}
                  key={link.href}
                  onClick={() => setIsNavOpen(false)}
                  className="w-full"
                >
                  <span className="flex w-full items-center justify-center border-b border-creme/10 px-4 py-3 font-source text-base font-semibold uppercase tracking-[0.12em] text-creme/80 transition-colors hover:text-lima">
                    {link.label}
                  </span>
                </Link>
              ))}
            </div>

            <form action={logoutAction} onSubmit={() => setIsNavOpen(false)}>
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 border border-red-400/30 px-4 py-3 font-source text-base font-semibold text-red-300 transition-colors hover:bg-red-500/10"
              >
                <LogOut size={18} />
                Sair da Conta
              </button>
            </form>

          </div>
        </div>
      )}
    </header>
  );
}
