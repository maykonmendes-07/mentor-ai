"use client";

import React, { useState, useEffect } from "react";
import {
  User,
  Clock,
  Sparkles,
  Save,
  CheckCircle2,
  Shield,
  Layers,
} from "lucide-react";
import { toast } from "sonner";
import { useAppStore } from "@/store/useAppStore";
import {
  RevisionMethodSelector,
  RevisionMethod,
} from "@/components/configuracoes/RevisionMethodSelector";
import { NotificationChannelsCard } from "@/components/configuracoes/NotificationChannelsCard";
import { QuestionsIntegrationCard } from "@/components/configuracoes/QuestionsIntegrationCard";

export default function ConfiguracoesPage() {
  const { userProfile, setUserProfile } = useAppStore();

  const [nome, setNome] = useState(userProfile.nome);
  const [email, setEmail] = useState(userProfile.email);
  const [metaHoras, setMetaHoras] = useState(userProfile.metaDiariaHoras);
  const [revisionMethod, setRevisionMethod] = useState<RevisionMethod>("srs");
  const [isSaving, setIsSaving] = useState(false);

  // Carrega configurações persistidas no banco
  useEffect(() => {
    async function carregarConfig() {
      try {
        const res = await fetch("/api/configuracoes");
        if (res.ok) {
          const data = await res.json();
          if (data.usuario) {
            setNome(data.usuario.nome);
            setEmail(data.usuario.email);
            setMetaHoras(data.usuario.metaDiariaHoras);
            setUserProfile(data.usuario);
          }
          if (data.configuracoes?.revisionMethod) {
            setRevisionMethod(data.configuracoes.revisionMethod);
          }
        }
      } catch (e) {
        console.error(e);
      }
    }
    carregarConfig();
  }, [setUserProfile]);

  const handleSalvar = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);

    try {
      const res = await fetch("/api/configuracoes", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          usuario: {
            nome,
            email,
            metaDiariaHoras: Number(metaHoras),
          },
          configuracoes: {
            revisionMethod,
            metaDiariaHoras: Number(metaHoras),
          },
        }),
      });

      if (res.ok) {
        setUserProfile({
          nome,
          email,
          metaDiariaHoras: Number(metaHoras),
        });
        toast.success("Configurações salvas com sucesso!", {
          description: "Preferências, método de revisão e metas persistidos no banco de dados.",
        });
      } else {
        toast.error("Erro ao salvar configurações no banco de dados.");
      }
    } catch (err) {
      toast.error("Falha de rede ao persistir preferências.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <form onSubmit={handleSalvar} className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-semibold text-blue-400 mb-2">
            <Sparkles className="h-3 w-3 text-cyan-400" />
            <span>Preferências do Sistema & Algoritmo</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
            Configurações da Conta & Rotina
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Personalize métodos de revisão, canais de lembrete diário e integrações de questões.
          </p>
        </div>

        {/* Botão de Salvar no topo para conveniência */}
        <button
          type="submit"
          disabled={isSaving}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white text-xs sm:text-sm font-bold shadow-lg shadow-blue-500/25 transition-all hover:scale-[1.02] shrink-0"
        >
          <Save className="h-4 w-4" />
          <span>{isSaving ? "Salvando..." : "Salvar Alterações"}</span>
        </button>
      </div>

      {/* 1. SELETOR DE MÉTODOS DE REVISÃO (SRS vs Periódicas 24h/7d/30d) */}
      <RevisionMethodSelector
        selectedMethod={revisionMethod}
        onChange={setRevisionMethod}
      />

      {/* 2. CANAIS DE NOTIFICAÇÃO (WhatsApp & Telegram) */}
      <NotificationChannelsCard />

      {/* 3. INTEGRAÇÕES DE PLATAFORMAS DE QUESTÕES (APIs, Webhooks & Logs) */}
      <QuestionsIntegrationCard />

      {/* 4. PERFIL DO ALUNO & METAS DE CARGA HORÁRIA */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 p-6 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20">
              <User className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">
                Perfil do Concurseiro & Carga Horária
              </h3>
              <p className="text-xs text-slate-400">
                Informações para personalização dos relatórios e métricas de meta
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            <div>
              <label className="block text-xs font-semibold text-slate-200 mb-1.5">
                Nome Completo
              </label>
              <input
                type="text"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-200 mb-1.5">
                E-mail de Acesso
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-200 mb-1.5">
                Meta Diária de Horas Líquidas
              </label>
              <select
                value={metaHoras}
                onChange={(e) => setMetaHoras(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-blue-500"
              >
                <option value={2}>2 horas líquidas / dia (Moderado)</option>
                <option value={3}>3 horas líquidas / dia</option>
                <option value={4}>4 horas líquidas / dia (Recomendado)</option>
                <option value={6}>6 horas líquidas / dia (Intensivo)</option>
                <option value={8}>8 horas líquidas / dia (Dedicação Exclusiva)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-200 mb-1.5">
                Meta Diária de Questões
              </label>
              <select
                defaultValue="50"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-blue-500"
              >
                <option value="30">30 questões / dia</option>
                <option value="50">50 questões / dia (Padrão)</option>
                <option value="75">75 questões / dia</option>
                <option value="100">100 questões / dia</option>
              </select>
            </div>
          </div>
        </div>

        {/* Card Plano do Usuário */}
        <div className="p-6 rounded-2xl bg-gradient-to-b from-slate-900 via-slate-900 to-blue-950/40 border border-blue-500/30 shadow-lg flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400">
                Seu Plano Ativo
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold border border-emerald-500/30">
                Ativo
              </span>
            </div>

            <h4 className="text-xl font-extrabold text-white">Mentor Pro AI</h4>
            <p className="text-xs text-slate-300 mt-2 leading-relaxed">
              Acesso a upload ilimitado de editais PDF, OCR automático, sincronização de questões e alertas no WhatsApp.
            </p>

            <div className="mt-4 pt-4 border-t border-slate-800/80 space-y-2 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                <span>Parser via LLM sem limite de páginas</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                <span>Webhooks e APIs de questões ativos</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                <span>Exportação completa de relatórios</span>
              </div>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-slate-800 text-[11px] text-slate-400">
            Próxima renovação: 15/12/2026
          </div>
        </div>
      </div>

      {/* Barra Inferior com Botão Salvar Alterações */}
      <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-center justify-between shadow-xl">
        <div className="text-xs text-slate-400">
          As alterações em métodos de revisão recalculam automaticamente a fila de estudos.
        </div>

        <button
          type="submit"
          disabled={isSaving}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white text-xs sm:text-sm font-bold shadow-lg shadow-blue-500/25 transition-all hover:scale-[1.02]"
        >
          <Save className="h-4 w-4" />
          <span>{isSaving ? "Salvando..." : "Salvar Alterações"}</span>
        </button>
      </div>
    </form>
  );
}
