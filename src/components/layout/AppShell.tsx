"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import { useAppStore } from "@/store/useAppStore";
import { cn } from "@/lib/utils";

interface AppShellProps {
  children: React.ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  const pathname = usePathname();
  const { isSidebarCollapsed } = useAppStore();

  const isAuthPage = pathname === "/login";

  // Se for página de login, renderiza layout limpo sem Sidebar e Header
  if (isAuthPage) {
    return (
      <div className="min-h-screen bg-[#090d16] text-slate-100 flex flex-col font-sans selection:bg-blue-600/30 selection:text-cyan-200">
        {/* Glow de fundo */}
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-3xl opacity-60" />
          <div className="absolute -bottom-20 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl opacity-40" />
        </div>
        <main className="relative z-10 flex-1 flex items-center justify-center p-4">
          {children}
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 flex flex-col font-sans selection:bg-blue-600/30 selection:text-cyan-200">
      {/* Background glow effects decorativos */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl opacity-50" />
        <div className="absolute top-1/3 -right-40 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl opacity-40" />
        <div className="absolute -bottom-40 left-1/3 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl opacity-30" />
      </div>

      {/* Persistent Sidebar */}
      <Sidebar />

      {/* Main Area (adapta a margem esquerda com base no colapso da Sidebar) */}
      <div
        className={cn(
          "relative z-10 flex min-h-screen flex-col transition-all duration-300 ease-in-out",
          isSidebarCollapsed ? "lg:ml-20" : "lg:ml-64"
        )}
      >
        <Header />

        {/* Container Principal */}
        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8 max-w-7xl w-full mx-auto">
          {children}
        </main>

        {/* Rodapé sutil de copyright / status */}
        <footer className="py-4 px-6 border-t border-slate-800/40 text-center text-xs text-slate-500">
          Mentor.AI © 2026 — Plataforma Inteligente de Ciclo de Estudos para Concursos Públicos
        </footer>
      </div>
    </div>
  );
}
