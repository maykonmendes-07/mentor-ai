"use client";

import React, { useState } from "react";
import {
  Bell,
  MessageSquare,
  Send,
  Phone,
  Clock,
  CheckCircle2,
  AlertCircle,
  Sparkles,
} from "lucide-react";

export function NotificationChannelsCard() {
  const [whatsappEnabled, setWhatsappEnabled] = useState(true);
  const [whatsappNumber, setWhatsappNumber] = useState("(11) 98765-4321");
  const [whatsappTime, setWhatsappTime] = useState("07:30");

  const [telegramEnabled, setTelegramEnabled] = useState(false);
  const [telegramUser, setTelegramUser] = useState("@maykon_concurseiro");

  const [alertOfensiva, setAlertOfensiva] = useState(true);
  const [testSent, setTestSent] = useState<"whatsapp" | "telegram" | null>(null);

  const handleTest = (channel: "whatsapp" | "telegram") => {
    setTestSent(channel);
    setTimeout(() => setTestSent(null), 3000);
  };

  return (
    <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <Bell className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">
              Canais de Notificação & Alertas Diários
            </h3>
            <p className="text-xs text-slate-400">
              Receba o briefing matinal do ciclo e lembretes para manter a ofensiva ativa
            </p>
          </div>
        </div>

        <span className="text-[11px] font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-full self-start sm:self-auto">
          Mensageria Instantânea
        </span>
      </div>

      <div className="space-y-4">
        {/* Canal 1: WhatsApp */}
        <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800/80 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-emerald-600/15 border border-emerald-500/30 text-emerald-400">
                <MessageSquare className="h-4 w-4" />
              </div>
              <div>
                <span className="text-sm font-bold text-white block">
                  Alertas via WhatsApp
                </span>
                <span className="text-xs text-slate-400">
                  Resumo matinal dos blocos do dia e lembrete de início de sessão
                </span>
              </div>
            </div>

            {/* Toggle Switch */}
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={whatsappEnabled}
                onChange={(e) => setWhatsappEnabled(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600"></div>
            </label>
          </div>

          {whatsappEnabled && (
            <div className="pt-3 border-t border-slate-800/60 grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
              <div className="sm:col-span-6">
                <label className="block text-[11px] font-medium text-slate-300 mb-1">
                  Número WhatsApp (com DDD)
                </label>
                <div className="relative">
                  <Phone className="h-3.5 w-3.5 absolute left-3 top-3 text-slate-500" />
                  <input
                    type="text"
                    value={whatsappNumber}
                    onChange={(e) => setWhatsappNumber(e.target.value)}
                    placeholder="(11) 99999-9999"
                    className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div className="sm:col-span-3">
                <label className="block text-[11px] font-medium text-slate-300 mb-1">
                  Horário do Envio
                </label>
                <div className="relative">
                  <Clock className="h-3.5 w-3.5 absolute left-3 top-3 text-slate-500" />
                  <input
                    type="time"
                    value={whatsappTime}
                    onChange={(e) => setWhatsappTime(e.target.value)}
                    className="w-full pl-9 pr-2 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div className="sm:col-span-3 flex sm:justify-end self-end">
                <button
                  type="button"
                  onClick={() => handleTest("whatsapp")}
                  className="w-full sm:w-auto px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white text-xs font-semibold border border-slate-700 transition-colors"
                >
                  {testSent === "whatsapp" ? (
                    <span className="text-emerald-400 flex items-center gap-1">
                      <CheckCircle2 className="h-3.5 w-3.5" /> Enviado!
                    </span>
                  ) : (
                    "Testar Envio"
                  )}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Canal 2: Telegram */}
        <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800/80 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-cyan-600/15 border border-cyan-500/30 text-cyan-400">
                <Send className="h-4 w-4" />
              </div>
              <div>
                <span className="text-sm font-bold text-white block">
                  Alertas via Telegram
                </span>
                <span className="text-xs text-slate-400">
                  Notificações automáticas através do bot oficial @MentorAICoachBot
                </span>
              </div>
            </div>

            {/* Toggle Switch */}
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={telegramEnabled}
                onChange={(e) => setTelegramEnabled(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan-600"></div>
            </label>
          </div>

          {telegramEnabled && (
            <div className="pt-3 border-t border-slate-800/60 grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
              <div className="sm:col-span-8">
                <label className="block text-[11px] font-medium text-slate-300 mb-1">
                  Seu @Username ou Chat ID no Telegram
                </label>
                <input
                  type="text"
                  value={telegramUser}
                  onChange={(e) => setTelegramUser(e.target.value)}
                  placeholder="@seu_usuario"
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div className="sm:col-span-4 flex sm:justify-end self-end">
                <button
                  type="button"
                  onClick={() => handleTest("telegram")}
                  className="w-full sm:w-auto px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white text-xs font-semibold border border-slate-700 transition-colors"
                >
                  {testSent === "telegram" ? (
                    <span className="text-cyan-400 flex items-center gap-1">
                      <CheckCircle2 className="h-3.5 w-3.5" /> Enviado!
                    </span>
                  ) : (
                    "Conectar Bot"
                  )}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Notificações extras */}
        <div className="pt-1">
          <label className="flex items-center gap-3 p-3 rounded-xl bg-slate-950/40 border border-slate-800/60 cursor-pointer">
            <input
              type="checkbox"
              checked={alertOfensiva}
              onChange={(e) => setAlertOfensiva(e.target.checked)}
              className="h-4 w-4 rounded border-slate-700 bg-slate-900 text-blue-600 focus:ring-blue-500"
            />
            <span className="text-xs text-slate-300">
              Disparar alerta às <strong>20h00</strong> se houver meta de horas ou questões do dia ainda não preenchida
            </span>
          </label>
        </div>
      </div>
    </div>
  );
}
