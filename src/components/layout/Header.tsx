"use client";

import React, { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import {
  Menu,
  Play,
  Pause,
  Bell,
  Clock,
  Sparkles,
  ChevronDown,
  Calendar,
  RotateCcw,
  Volume2,
} from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import { navItems } from "./Sidebar";
import { soundManager, sendDesktopNotification } from "@/lib/sound";
import { toast } from "sonner";

type TimerMode = "continuous" | "pomodoro_25" | "pomodoro_50";

export function Header() {
  const pathname = usePathname();
  const {
    toggleMobileMenu,
    activeConcurso,
    isStudySessionActive,
    toggleStudySession,
    setStudySessionActive,
  } = useAppStore();

  const [sessionSeconds, setSessionSeconds] = useState(0);
  const [timerMode, setTimerMode] = useState<TimerMode>("continuous");
  const [showTimerMenu, setShowTimerMenu] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Fecha o menu popup ao clicar fora
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setShowTimerMenu(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Timer para sessão ativa
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isStudySessionActive) {
      interval = setInterval(() => {
        setSessionSeconds((prev) => {
          const next = prev + 1;

          // Se for pomodoro e atingiu o limite
          const targetSeconds =
            timerMode === "pomodoro_25" ? 25 * 60 : timerMode === "pomodoro_50" ? 50 * 60 : 0;

          if (targetSeconds > 0 && next >= targetSeconds) {
            setStudySessionActive(false);
            if (!isMuted) {
              soundManager.playTimerComplete();
            }
            sendDesktopNotification("⏰ Pomodoro Concluído!", {
              body: `Excelente foco! Você completou seu bloco de ${
                timerMode === "pomodoro_25" ? "25" : "50"
              } minutos. Hora de uma pausa revigorante!`,
            });
            toast.success("⏰ Bloco de estudos finalizado!", {
              description: "Excelente foco! Registre suas questões e faça uma pausa de 5 minutos.",
            });
            return targetSeconds;
          }

          return next;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isStudySessionActive, timerMode, isMuted, setStudySessionActive]);

  const handleToggleSession = () => {
    const nextState = !isStudySessionActive;
    if (nextState) {
      if (!isMuted) soundManager.playStart();
      toast.info("Sessão iniciada", {
        description:
          timerMode === "continuous"
            ? "Cronômetro livre em andamento. Bons estudos!"
            : `Pomodoro de ${timerMode === "pomodoro_25" ? "25" : "50"}min iniciado. Foco total!`,
      });
    }
    toggleStudySession();
  };

  const resetTimer = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSessionSeconds(0);
    if (isStudySessionActive) {
      setStudySessionActive(false);
    }
    toast.info("Cronômetro zerado.");
  };

  const formatTime = (totalSeconds: number) => {
    if (timerMode !== "continuous") {
      const maxSeconds = timerMode === "pomodoro_25" ? 25 * 60 : 50 * 60;
      const remaining = Math.max(0, maxSeconds - totalSeconds);
      const minutes = Math.floor(remaining / 60);
      const seconds = remaining % 60;
      return `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
    }

    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    return `${hours.toString().padStart(2, "0")}:${minutes
      .toString()
      .padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
  };

  const currentNav = navItems.find((item) => {
    if (item.href === "/dashboard") {
      return pathname === "/" || pathname === "/dashboard";
    }
    if (item.href === "/ciclo-estudos") {
      return pathname.startsWith("/ciclo");
    }
    return pathname.startsWith(item.href);
  });

  return (
    <header className="sticky top-0 z-20 flex h-16 w-full items-center justify-between border-b border-slate-800/80 bg-slate-950/75 px-4 lg:px-8 backdrop-blur-md">
      {/* Lado Esquerdo: Mobile Hamburger & Page Title / Breadcrumb */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={toggleMobileMenu}
          aria-label="Abrir menu de navegação"
          className="lg:hidden p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 focus:outline-none"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="flex flex-col">
          <div className="flex items-center gap-2">
            <h1 className="text-base lg:text-lg font-semibold tracking-tight text-white">
              {currentNav?.name || "Dashboard"}
            </h1>
            <span className="hidden sm:inline-block text-slate-600">•</span>
            <p className="hidden sm:inline-block text-xs text-slate-400">
              {currentNav?.description || "Plataforma de Alta Performance"}
            </p>
          </div>
        </div>
      </div>

      {/* Lado Direito: Concurso em Foco + Botão Sessão de Estudo + Notificações */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Badge do Concurso em Foco */}
        {!activeConcurso ? (
          <a
            href="/editais"
            className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-blue-500/40 text-xs text-slate-400 hover:text-slate-200 transition-colors"
          >
            <Calendar className="h-3.5 w-3.5 text-blue-400" />
            <span>Nenhum foco ativo</span>
          </a>
        ) : (
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-colors">
            <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400">
              <Calendar className="h-3.5 w-3.5" />
            </div>
            <div className="text-left leading-tight">
              <div className="text-[11px] font-medium text-slate-400">
                Foco Ativo
              </div>
              <div className="text-xs font-semibold text-slate-200">
                {activeConcurso.nome}
              </div>
            </div>
            {activeConcurso.diasRestantes && (
              <span className="ml-1 rounded-full bg-cyan-500/15 border border-cyan-500/30 px-2 py-0.5 text-[10px] font-bold text-cyan-300">
                {activeConcurso.diasRestantes}d
              </span>
            )}
          </div>
        )}

        {/* Botão de Sessão Ativa / Cronômetro Pomodoro/Ciclo com Dropdown */}
        <div className="relative" ref={menuRef}>
          <div className="flex items-center rounded-xl bg-slate-900 border border-slate-800 p-0.5 shadow-sm">
            <button
              type="button"
              onClick={handleToggleSession}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                isStudySessionActive
                  ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/30 shadow-emerald-500/10"
                  : "bg-blue-600 text-white hover:bg-blue-500 shadow-blue-500/20 hover:shadow-blue-500/30"
              }`}
            >
              {isStudySessionActive ? (
                <>
                  <Pause className="h-3.5 w-3.5 fill-emerald-300" />
                  <span className="font-mono tracking-tight font-bold">{formatTime(sessionSeconds)}</span>
                  <span className="hidden xs:inline text-[10px] font-normal text-emerald-400/90">
                    {timerMode === "continuous" ? "(Livre)" : timerMode === "pomodoro_25" ? "(25m)" : "(50m)"}
                  </span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 fill-white" />
                  <span>{sessionSeconds > 0 ? formatTime(sessionSeconds) : "Iniciar Foco"}</span>
                </>
              )}
            </button>

            {/* Ações auxiliares do Timer */}
            {sessionSeconds > 0 && (
              <button
                type="button"
                onClick={resetTimer}
                title="Zerar cronômetro"
                aria-label="Zerar cronômetro"
                className="p-1.5 text-slate-400 hover:text-rose-400 hover:bg-slate-800 rounded-lg transition-colors"
              >
                <RotateCcw className="h-3 w-3" />
              </button>
            )}

            <button
              type="button"
              onClick={() => setShowTimerMenu(!showTimerMenu)}
              aria-label="Modos do Cronômetro"
              className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
            >
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Dropdown de Modos de Timer */}
          {showTimerMenu && (
            <div className="absolute right-0 mt-2 w-56 rounded-xl border border-slate-800 bg-slate-900 p-2 shadow-xl z-30">
              <div className="px-2 py-1 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                Modo do Cronômetro
              </div>
              <button
                type="button"
                onClick={() => {
                  setTimerMode("continuous");
                  setSessionSeconds(0);
                  setShowTimerMenu(false);
                }}
                className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  timerMode === "continuous"
                    ? "bg-blue-500/15 text-blue-300 font-semibold"
                    : "text-slate-300 hover:bg-slate-800"
                }`}
              >
                <span>Contínuo (Livre)</span>
                <Clock className="h-3.5 w-3.5 text-slate-400" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setTimerMode("pomodoro_25");
                  setSessionSeconds(0);
                  setShowTimerMenu(false);
                }}
                className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  timerMode === "pomodoro_25"
                    ? "bg-blue-500/15 text-blue-300 font-semibold"
                    : "text-slate-300 hover:bg-slate-800"
                }`}
              >
                <span>Pomodoro 25 min</span>
                <span className="text-[10px] text-emerald-400 font-mono">25m / 5m</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setTimerMode("pomodoro_50");
                  setSessionSeconds(0);
                  setShowTimerMenu(false);
                }}
                className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  timerMode === "pomodoro_50"
                    ? "bg-blue-500/15 text-blue-300 font-semibold"
                    : "text-slate-300 hover:bg-slate-800"
                }`}
              >
                <span>Pomodoro 50 min</span>
                <span className="text-[10px] text-cyan-400 font-mono">50m / 10m</span>
              </button>

              <div className="my-1.5 border-t border-slate-800" />

              <button
                type="button"
                onClick={() => {
                  setIsMuted(!isMuted);
                }}
                className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                <span>Sons & Alertas</span>
                <span className="text-[10px] font-bold text-slate-300">
                  {isMuted ? "Desativados" : "Ativados 🔊"}
                </span>
              </button>
            </div>
          )}
        </div>

        {/* Notificações */}
        <button
          type="button"
          onClick={() => {
            soundManager.playSuccess();
            toast.info("Central de Alertas", {
              description: "Você está em dia com a meta diária! Prova do TJ-SP a 58 dias.",
            });
          }}
          aria-label="Notificações"
          className="relative p-2 text-slate-400 hover:text-white rounded-xl hover:bg-slate-800 transition-colors focus:outline-none"
        >
          <Bell className="h-4 w-4" />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-blue-500" />
        </button>
      </div>
    </header>
  );
}
