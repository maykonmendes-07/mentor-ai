"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  LayoutDashboard,
  RotateCw,
  BarChart3,
  FileText,
  Settings,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  LogOut,
  Flame,
  Radio,
  X,
} from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import { cn } from "@/lib/utils";

export interface NavItem {
  name: string;
  href: string;
  icon: React.ElementType;
  badge?: string;
  badgeColor?: "blue" | "emerald" | "cyan" | "amber";
  description: string;
}

export const navItems: NavItem[] = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
    description: "Visão Geral e Sessão Ativa",
  },
  {
    name: "Ciclo de Estudos",
    href: "/ciclo-estudos",
    icon: RotateCw,
    description: "Cronograma Dinâmico & Metas",
    badge: "IA",
    badgeColor: "cyan",
  },
  {
    name: "Estatísticas",
    href: "/estatisticas",
    icon: BarChart3,
    description: "Desempenho, Horas & Questões",
  },
  {
    name: "Meus Editais",
    href: "/editais",
    icon: FileText,
    description: "Upload e Processamento IA",
  },
  {
    name: "Configurações",
    href: "/configuracoes",
    icon: Settings,
    description: "Perfil, Metas & Alertas",
  },
];

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const {
    isSidebarCollapsed,
    toggleSidebar,
    isMobileMenuOpen,
    setMobileMenuOpen,
    userProfile,
    isStudySessionActive,
    activeConcurso,
  } = useAppStore();

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      toast.info("Sessão encerrada com sucesso.");
      router.push("/login");
      router.refresh();
    } catch (e) {
      router.push("/login");
    }
  };

  const isCurrentActive = (itemHref: string) => {
    if (itemHref === "/dashboard") {
      return pathname === "/" || pathname === "/dashboard";
    }
    if (itemHref === "/ciclo-estudos") {
      return pathname.startsWith("/ciclo");
    }
    return pathname.startsWith(itemHref);
  };

  const SidebarContent = (
    <div className="flex h-full flex-col justify-between overflow-y-auto overflow-x-hidden">
      {/* Top Header / Branding */}
      <div>
        <div
          className={cn(
            "flex h-16 items-center px-4 border-b border-slate-800/80 transition-all duration-300",
            isSidebarCollapsed ? "justify-center" : "justify-between"
          )}
        >
          <Link
            href="/dashboard"
            className="flex items-center gap-3 group focus:outline-none"
            onClick={() => setMobileMenuOpen(false)}
          >
            <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-tr from-blue-600 via-blue-500 to-cyan-400 p-0.5 shadow-lg shadow-blue-500/20 group-hover:shadow-blue-500/40 transition-all duration-300">
              <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-slate-950/80 backdrop-blur-sm">
                <Sparkles className="h-5 w-5 text-cyan-400 group-hover:scale-110 transition-transform duration-300" />
              </div>
              <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-500"></span>
              </span>
            </div>

            {!isSidebarCollapsed && (
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-lg tracking-tight text-white font-sans">
                    Mentor<span className="text-blue-500">.AI</span>
                  </span>
                  <span className="rounded bg-blue-500/10 px-1.5 py-0.5 text-[10px] font-semibold text-blue-400 border border-blue-500/20">
                    SaaS
                  </span>
                </div>
                <span className="text-[11px] text-slate-400 font-medium truncate max-w-[140px]">
                  {activeConcurso ? activeConcurso.nome : "Concursos Públicos"}
                </span>
              </div>
            )}
          </Link>

          {/* Mobile close button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            className="lg:hidden p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 focus:outline-none"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Status rápido de sessão / Streak no topo da navegação (quando expandido) */}
        {!isSidebarCollapsed && (
          <div className="mx-3 mt-4 mb-2 p-3 rounded-xl bg-slate-900/90 border border-slate-800/80 shadow-inner">
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="text-slate-400 font-medium flex items-center gap-1.5">
                <Flame className="h-4 w-4 text-amber-500 fill-amber-500/20" />
                Ofensiva de Estudos
              </span>
              <span className="font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20">
                12 dias
              </span>
            </div>
            {isStudySessionActive ? (
              <div className="flex items-center gap-2 text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1.5 rounded-lg font-medium">
                <Radio className="h-3.5 w-3.5 animate-pulse text-emerald-400" />
                <span>Sessão em andamento...</span>
              </div>
            ) : (
              <div className="flex items-center justify-between text-[11px] text-slate-400">
                <span>Meta diária:</span>
                <span className="font-semibold text-slate-200">
                  2.5h / {userProfile.metaDiariaHoras}h
                </span>
              </div>
            )}
          </div>
        )}

        {/* Navigation items */}
        <div className="px-3 py-3">
          <div className="space-y-1.5">
            {navItems.map((item) => {
              const active = isCurrentActive(item.href);
              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  title={isSidebarCollapsed ? `${item.name} - ${item.description}` : undefined}
                  className={cn(
                    "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200 focus:outline-none",
                    active
                      ? "bg-blue-600/15 text-blue-400 border border-blue-500/30 shadow-sm shadow-blue-500/10"
                      : "text-slate-400 hover:bg-slate-800/60 hover:text-slate-200 border border-transparent",
                    isSidebarCollapsed && "justify-center px-2"
                  )}
                >
                  <Icon
                    className={cn(
                      "h-5 w-5 shrink-0 transition-transform duration-200 group-hover:scale-110",
                      active
                        ? "text-blue-400 drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]"
                        : "text-slate-400 group-hover:text-slate-200"
                    )}
                  />

                  {!isSidebarCollapsed && (
                    <div className="flex flex-1 items-center justify-between overflow-hidden">
                      <span className="truncate tracking-wide">{item.name}</span>
                      {item.badge && (
                        <span
                          className={cn(
                            "ml-auto text-[10px] font-semibold px-2 py-0.5 rounded-full uppercase tracking-wider",
                            item.badgeColor === "cyan" &&
                              "bg-cyan-500/15 text-cyan-300 border border-cyan-500/30",
                            item.badgeColor === "emerald" &&
                              "bg-emerald-500/15 text-emerald-300 border border-emerald-500/30",
                            item.badgeColor === "amber" &&
                              "bg-amber-500/15 text-amber-300 border border-amber-500/30",
                            (!item.badgeColor || item.badgeColor === "blue") &&
                              "bg-blue-500/15 text-blue-300 border border-blue-500/30"
                          )}
                        >
                          {item.badge}
                        </span>
                      )}
                    </div>
                  )}

                  {/* Active indicator bar on collapsed mode */}
                  {isSidebarCollapsed && active && (
                    <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-blue-500 rounded-r" />
                  )}
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* Footer Area: User Profile & Collapse Toggle */}
      <div className="p-3 border-t border-slate-800/80 bg-slate-950/40">
        {/* User Card */}
        <div
          className={cn(
            "flex items-center gap-3 p-2 rounded-xl bg-slate-900/60 border border-slate-800/60 transition-all",
            isSidebarCollapsed ? "justify-center" : "justify-between"
          )}
        >
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="relative shrink-0">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-slate-800 to-slate-700 border border-slate-700 text-sm font-semibold text-white shadow-sm">
                {userProfile.nome
                  .split(" ")
                  .map((n) => n[0])
                  .slice(0, 2)
                  .join("")}
              </div>
              <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-emerald-500 border-2 border-slate-950" />
            </div>

            {!isSidebarCollapsed && (
              <div className="flex flex-col min-w-0">
                <span className="text-sm font-semibold text-slate-200 truncate">
                  {userProfile.nome}
                </span>
                <span className="text-[11px] text-cyan-400 font-medium truncate flex items-center gap-1">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-cyan-400" />
                  {userProfile.plano}
                </span>
              </div>
            )}
          </div>

          {!isSidebarCollapsed && (
            <button
              type="button"
              onClick={handleLogout}
              title="Sair da Conta (Logout)"
              className="text-slate-400 hover:text-rose-400 p-1.5 rounded-lg hover:bg-slate-800/80 transition-colors focus:outline-none"
            >
              <LogOut className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Toggle Collapse Button (Desktop Only) */}
        <div className="hidden lg:flex items-center justify-end mt-2">
          <button
            type="button"
            onClick={toggleSidebar}
            aria-label={isSidebarCollapsed ? "Expandir barra lateral" : "Recolher barra lateral"}
            className="w-full py-1.5 px-2 flex items-center justify-center gap-2 text-xs text-slate-400 hover:text-slate-200 rounded-lg hover:bg-slate-800/70 border border-transparent hover:border-slate-800 transition-colors"
          >
            {isSidebarCollapsed ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <>
                <ChevronLeft className="h-4 w-4" />
                <span>Recolher menu</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar (Persistent) */}
      <aside
        className={cn(
          "hidden lg:flex flex-col fixed top-0 bottom-0 left-0 z-30 bg-slate-900/95 backdrop-blur-xl border-r border-slate-800/80 transition-all duration-300 ease-in-out shadow-2xl shadow-black/40",
          isSidebarCollapsed ? "w-20" : "w-64"
        )}
      >
        {SidebarContent}
      </aside>

      {/* Mobile Drawer (Overlay + Drawer) */}
      <div
        className={cn(
          "fixed inset-0 z-50 lg:hidden transition-all duration-300",
          isMobileMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        )}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          onClick={() => setMobileMenuOpen(false)}
        />

        {/* Drawer container */}
        <aside
          className={cn(
            "absolute left-0 top-0 bottom-0 w-72 max-w-[85vw] bg-slate-900 border-r border-slate-800 shadow-2xl transition-transform duration-300 ease-in-out",
            isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
          )}
        >
          {SidebarContent}
        </aside>
      </div>
    </>
  );
}
