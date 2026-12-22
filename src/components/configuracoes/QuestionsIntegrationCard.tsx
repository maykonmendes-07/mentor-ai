"use client";

import React, { useState } from "react";
import { toast } from "sonner";
import {
  Link2,
  Database,
  UploadCloud,
  CheckCircle2,
  RefreshCw,
  ExternalLink,
  KeyRound,
  FileSpreadsheet,
  Layers,
} from "lucide-react";

export function QuestionsIntegrationCard() {
  const [activePlatform, setActivePlatform] = useState<"tec" | "qc" | "gran" | "custom">("tec");
  const [apiKey, setApiKey] = useState("sk_live_mentor_99a8b7c6d5e4");
  const [webhookUrl, setWebhookUrl] = useState("https://api.mentor.ai/v1/webhooks/questions/usr_38491");
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncSuccess, setSyncSuccess] = useState(false);

  const handleSync = async () => {
    setIsSyncing(true);
    await new Promise((r) => setTimeout(r, 1200));
    setIsSyncing(false);
    setSyncSuccess(true);
    toast.success("84 questões sincronizadas com sucesso!", {
      description: "Caderno de exercícios integrado ao histórico de acertos do ciclo.",
    });
    setTimeout(() => setSyncSuccess(false), 3000);
  };

  return (
    <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20">
            <Link2 className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">
              Integrações de Questões (APIs & Webhooks)
            </h3>
            <p className="text-xs text-slate-400">
              Sincronize automaticamente cadernos resolvidos, taxas de acerto e erros
            </p>
          </div>
        </div>

        <span className="text-[11px] font-semibold text-purple-400 bg-purple-500/10 border border-purple-500/20 px-2.5 py-0.5 rounded-full self-start sm:self-auto">
          Conexão Ativa
        </span>
      </div>

      {/* Plataformas Suportadas */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {[
          { id: "tec", nome: "Tec Concursos", status: "Conectado", statusColor: "emerald" },
          { id: "qc", nome: "QConcursos", status: "Pronto", statusColor: "cyan" },
          { id: "gran", nome: "Gran Questões", status: "Disponível", statusColor: "slate" },
          { id: "custom", nome: "Webhook Custom", status: "Ativo", statusColor: "emerald" },
        ].map((plat) => (
          <button
            key={plat.id}
            type="button"
            onClick={() => setActivePlatform(plat.id as any)}
            className={`p-3 rounded-xl border text-left transition-all ${
              activePlatform === plat.id
                ? "bg-purple-950/20 border-purple-500/50 shadow-md ring-1 ring-purple-500/30"
                : "bg-slate-950/50 border-slate-800/80 hover:border-slate-700"
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-bold text-white">{plat.nome}</span>
              <span
                className={`text-[9px] font-semibold px-1.5 py-0.2 rounded-full ${
                  plat.statusColor === "emerald"
                    ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                    : plat.statusColor === "cyan"
                    ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/30"
                    : "bg-slate-800 text-slate-400 border border-slate-700"
                }`}
              >
                {plat.status}
              </span>
            </div>
            <span className="text-[10px] text-slate-400 block truncate">
              {plat.id === "tec" ? "Última sincronia: Hoje 15:40" : "Sincronização em tempo real"}
            </span>
          </button>
        ))}
      </div>

      {/* Configuração da Plataforma Selecionada */}
      <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800/80 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-[11px] font-medium text-slate-300 mb-1 flex items-center gap-1.5">
              <KeyRound className="h-3 w-3 text-purple-400" />
              Chave de API / Token do Usuário
            </label>
            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white font-mono focus:outline-none focus:border-purple-500"
            />
          </div>

          <div>
            <label className="block text-[11px] font-medium text-slate-300 mb-1 flex items-center gap-1.5">
              <UploadCloud className="h-3 w-3 text-cyan-400" />
              Webhook URL (Entrada de Dados)
            </label>
            <input
              type="text"
              readOnly
              value={webhookUrl}
              className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300 font-mono select-all focus:outline-none"
            />
          </div>
        </div>

        {/* Importação Manual de Arquivo de Logs */}
        <div className="pt-2 border-t border-slate-800/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-slate-300">
            <FileSpreadsheet className="h-4 w-4 text-emerald-400" />
            <span>Importação manual de caderno de erros ou resolução (.CSV ou .JSON)</span>
          </div>

          <label className="cursor-pointer inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-colors shrink-0">
            <span>Importar Arquivo</span>
            <input type="file" accept=".csv,.json" className="hidden" />
          </label>
        </div>
      </div>

      {/* Sincronização Manual */}
      <div className="flex items-center justify-between pt-1">
        <div className="text-xs text-slate-400">
          {syncSuccess ? (
            <span className="text-emerald-400 font-semibold flex items-center gap-1">
              <CheckCircle2 className="h-3.5 w-3.5" /> 84 questões sincronizadas com o ciclo de hoje!
            </span>
          ) : (
            "A sincronização automática roda a cada 30 minutos em background."
          )}
        </div>

        <button
          type="button"
          onClick={handleSync}
          disabled={isSyncing}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white text-xs font-bold shadow-md shadow-purple-600/20 transition-all"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${isSyncing ? "animate-spin" : ""}`} />
          <span>{isSyncing ? "Sincronizando..." : "Sincronizar Agora"}</span>
        </button>
      </div>
    </div>
  );
}
