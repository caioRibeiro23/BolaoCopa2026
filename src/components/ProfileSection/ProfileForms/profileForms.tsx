'use client'

import { useState } from "react";
import Image from "next/image";
import { Camera, Loader2, User } from "lucide-react";
import { createClient } from "@/src/lib/supabase/client";
import { useRouter } from "next/navigation";

type ProfileFormProps = {
  initialData: {
    id: string;
    name: string;
    pts: number;
    avatarUrl: string;
  };
};

export default function ProfileForm({ initialData }: ProfileFormProps) {
  const [name, setName] = useState(initialData.name);
  const [isUpdating, setIsUpdating] = useState(false);
  const [previewUrl, setPreviewUrl] = useState(initialData.avatarUrl);
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  
  const supabase = createClient();
  const router = useRouter();

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setAvatarFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsUpdating(true);

    try {
      let currentAvatarUrl = previewUrl;

      // 1. Upload do Avatar para o Storage (Se houver novo arquivo)
      if (avatarFile) {
        const fileExt = avatarFile.name.split('.').pop();
        const fileName = `${initialData.id}-${Math.random()}.${fileExt}`;
        const filePath = `${fileName}`;

        const { error: uploadError } = await supabase.storage
          .from("avatars")
          .upload(filePath, avatarFile, { upsert: true });

        if (uploadError) throw uploadError;

        const { data: { publicUrl } } = supabase.storage
          .from("avatars")
          .getPublicUrl(filePath);

        currentAvatarUrl = publicUrl;
      }

      // 2. Sincroniza os Metadados do Auth (Mantém consistência no estado da sessão)
      const { error: authError } = await supabase.auth.updateUser({
        data: { 
          full_name: name,
          avatar_url: currentAvatarUrl
        }
      });
      if (authError) throw authError;

      // 3. 🔥 A CORREÇÃO: Faz o update explícito na tabela física do seu Banco de Dados
      const { error: dbError } = await supabase
        .from("user_profiles")
        .update({
          full_name: name,           // Atualiza o Caio de Alvarenga Ribeiro completo
          avatar_url: currentAvatarUrl
        })
        .eq("id", initialData.id);   // Filtra pelo UUID do usuário logado

      if (dbError) throw dbError;

      setAvatarFile(null);
      alert("Perfil atualizado com sucesso!");
      
      // Força o Next.js a revalidar os dados do servidor (initialData virá atualizado)
      router.refresh();

    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : String(error);
      console.error("Erro ao salvar:", error);
      alert(`Erro ao salvar: ${errorMessage}`);
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    // Removido max-w-md e adicionado w-full para o card esticar por completo horizontalmente
    <div className="flex w-full flex-col overflow-hidden border border-marinho/15 bg-white">
      
      <div className="flex w-full items-center justify-between border-b border-marinho/10 bg-creme px-6 py-4">
        <h2 className="font-oswald text-xl uppercase tracking-[0.04em] text-marinho">Editar Perfil</h2>
        
        <div className="flex items-baseline gap-1.5 border border-marinho/20 px-3 py-1.5">
          <span className="font-oswald text-xl leading-none text-marinho">{initialData.pts}</span>
          <span className="font-source text-[0.65rem] font-bold uppercase tracking-[0.16em] text-nevoa">pts</span>
        </div>
      </div>

      {/* md:flex-row divide o card em colunas horizontais em telas maiores */}
      <form onSubmit={handleSave} className="flex flex-col md:flex-row items-center md:items-end justify-between gap-8 p-6 w-full">
        
        {/* Lado Esquerdo: Foto de Perfil */}
        <div className="flex flex-col items-center md:items-start gap-2 shrink-0">
          <div className="group relative h-24 w-24 cursor-pointer overflow-hidden border-2 border-marinho/20 bg-creme">
            <Image src={previewUrl} alt="Perfil" fill className="object-cover" unoptimized={!!avatarFile} />
            <label className="absolute inset-0 flex cursor-pointer flex-col items-center justify-center gap-1 bg-marinho/70 text-xs font-semibold text-creme opacity-0 transition-opacity group-hover:opacity-100">
              <Camera size={16} className="text-lima" />
              Alterar Foto
              <input type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
            </label>
          </div>
          <span className="font-source text-[10px] uppercase tracking-[0.14em] text-nevoa md:pl-2">Foto do Avatar</span>
        </div>

        {/* Centro: Nome do Jogador (Cresce dinamicamente ocupando o espaço alongado) */}
        <div className="flex flex-col gap-2 w-full md:flex-1">
          <label className="flex items-center gap-2 font-source text-xs font-bold uppercase tracking-[0.14em] text-nevoa">
            <User size={14} className="text-marinho" />
            Nome do Jogador
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border border-marinho/20 bg-creme px-4 py-2.5 font-source text-sm font-medium text-marinho transition-colors focus:border-marinho focus:outline-none"
            required
          />
        </div>

        {/* Lado Direito: Botão de Salvar (Ajustado para o fluxo horizontal) */}
        <div className="w-full md:w-auto shrink-0">
          <button
            type="submit"
            disabled={isUpdating}
            className="flex w-full cursor-pointer items-center justify-center gap-2 bg-marinho py-2.5 font-source text-sm font-semibold uppercase tracking-[0.12em] text-lima transition-colors hover:bg-marinhoMedio disabled:opacity-50 md:w-44"
          >
            {isUpdating ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                <span>Salvando...</span>
              </>
            ) : (
              "Salvar Alterações"
            )}
          </button>
        </div>

      </form>

      {/* Rodapé */}
      <div className="border-t border-marinho/10 bg-creme px-6 py-3">
        <p className="text-center font-source text-[11px] text-nevoa md:text-left">
          Seu nome ficará visível no ranking geral do campeonato.
        </p>
      </div>

    </div>
  );
}