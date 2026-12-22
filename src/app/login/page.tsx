"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import {
  Sparkles,
  Lock,
  Mail,
  KeyRound,
  ArrowRight,
  ShieldAlert,
  CheckCircle2,
  RotateCw,
  Eye,
  EyeOff,
  Send,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const fromUrl = searchParams.get("from") || "/dashboard";
  const errorParam = searchParams.get("error");

  const [email, setEmail] = useState(
    process.env.NEXT_PUBLIC_ADMIN_EMAIL || ""
  );
  const [accessKey, setAccessKey] = useState("");
  const [showKey, setShowKey] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isMagicLinkLoading, setIsMagicLinkLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const supabase = createClient();
  const adminEmail = (process.env.NEXT_PUBLIC_ADMIN_EMAIL || "")
    .trim()
    .toLowerCase();

  // Verifica se foi redirecionado pelo middleware com erro de não autorizado
  useEffect(() => {
    if (errorParam === "unauthorized") {
      const msg = "Acesso restrito. Este sistema pertence a um usuário privado.";
      setErrorMessage(msg);
      toast.error("Acesso Negado", { description: msg });
    }
  }, [errorParam]);

  // Checagem de segurança da Whitelist
  const validateWhitelist = async (userEmail: string) => {
    if (adminEmail && userEmail.trim().toLowerCase() !== adminEmail) {
      await supabase.auth.signOut();
      const msg = "Acesso restrito. Este sistema pertence a um usuário privado.";
      setErrorMessage(msg);
      toast.error("Acesso Negado", { description: msg });
      return false;
    }
    return true;
  };

  // 1. Login com Google OAuth via Supabase
  const handleGoogleLogin = async () => {
    setIsLoading(true);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      const hasRealSupabase =
        Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL) &&
        !process.env.NEXT_PUBLIC_SUPABASE_URL?.includes("your-project");

      if (hasRealSupabase) {
        const { error } = await supabase.auth.signInWithOAuth({
          provider: "google",
          options: {
            redirectTo: `${window.location.origin}/dashboard`,
          },
        });

        if (error) throw error;
      } else {
        setErrorMessage("Configure as variáveis do Supabase para usar login com Google.");
        toast.info("Supabase não configurado", {
          description: "Use seu e-mail autorizado e a chave de acesso para entrar localmente.",
        });
        setIsLoading(false);
      }
    } catch (err: any) {
      setErrorMessage(err.message || "Erro ao iniciar autenticação com Google.");
      setIsLoading(false);
    }
  };

  // 2. Login com Magic Link por e-mail via Supabase
  const handleMagicLink = async () => {
    if (!email) {
      toast.error("Informe seu e-mail.");
      return;
    }

    if (adminEmail && email.trim().toLowerCase() !== adminEmail) {
      const msg = "Acesso restrito. Este sistema pertence a um usuário privado.";
      setErrorMessage(msg);
      toast.error("Acesso Negado", { description: msg });
      return;
    }

    setIsMagicLinkLoading(true);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      const hasRealSupabase =
        Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL) &&
        !process.env.NEXT_PUBLIC_SUPABASE_URL?.includes("your-project");

      if (hasRealSupabase) {
        const { error } = await supabase.auth.signInWithOtp({
          email: email.trim().toLowerCase(),
          options: {
            emailRedirectTo: `${window.location.origin}/dashboard`,
          },
        });

        if (error) throw error;

        setSuccessMessage("Link mágico enviado para seu e-mail! Verifique sua caixa de entrada.");
        toast.success("Magic Link Enviado!", {
          description: `Um link de acesso de 1 clique foi enviado para ${email}.`,
        });
      } else {
        setErrorMessage("Configure as variáveis do Supabase para enviar Magic Link.");
        toast.info("Supabase não configurado", {
          description: "Use seu e-mail autorizado e a chave de acesso para entrar localmente.",
        });
      }
    } catch (err: any) {
      setErrorMessage(err.message || "Erro ao disparar Magic Link.");
    } finally {
      setIsMagicLinkLoading(false);
    }
  };

  // 3. Login com Chave/Senha Direta
  const handleCredentialsLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage("");
    setSuccessMessage("");

    const targetEmail = email.trim().toLowerCase();

    // Whitelist check
    if (adminEmail && targetEmail !== adminEmail) {
      const msg = "Acesso restrito. Este sistema pertence a um usuário privado.";
      setErrorMessage(msg);
      toast.error("Acesso Negado", { description: msg });
      setIsLoading(false);
      return;
    }

    if (!accessKey.trim()) {
      const msg = "Informe a chave de acesso ou senha.";
      setErrorMessage(msg);
      toast.error("Chave obrigatória", { description: msg });
      setIsLoading(false);
      return;
    }

    try {
      const hasRealSupabase =
        Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL) &&
        !process.env.NEXT_PUBLIC_SUPABASE_URL?.includes("your-project");

      if (hasRealSupabase && accessKey) {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: targetEmail,
          password: accessKey,
        });

        if (error) {
          // Se falhar no Supabase tenta login local seguro
          await executeLocalLogin(targetEmail);
          return;
        }

        if (data.user) {
          const isAllowed = await validateWhitelist(data.user.email || "");
          if (!isAllowed) {
            setIsLoading(false);
            return;
          }
        }
      } else {
        await executeLocalLogin(targetEmail);
      }
    } catch (err: any) {
      setErrorMessage(err.message || "Erro ao conectar com o servidor.");
      setIsLoading(false);
    }
  };

  const executeLocalLogin = async (loginEmail: string) => {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: loginEmail,
        accessKey,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      const msg =
        data.error || "Acesso restrito. Este sistema pertence a um usuário privado.";
      setErrorMessage(msg);
      toast.error("Acesso bloqueado", { description: msg });
      setIsLoading(false);
      return;
    }

    setSuccessMessage("Acesso autorizado! Redirecionando para o Mentor.AI...");
    toast.success("Acesso autorizado com sucesso!", {
      description: "Bem-vindo de volta ao Mentor.AI",
    });

    setTimeout(() => {
      router.push(fromUrl);
      router.refresh();
    }, 700);
  };

  return (
    <div className="w-full max-w-md mx-auto">
      {/* Card Centralizado de Login */}
      <div className="relative overflow-hidden rounded-3xl bg-slate-900/90 border border-slate-800 p-8 sm:p-10 shadow-2xl backdrop-blur-xl">
        {/* Glow Decorativo */}
        <div className="absolute -top-16 -right-16 h-40 w-40 rounded-full bg-blue-500/15 blur-2xl pointer-events-none" />
        <div className="absolute -bottom-16 -left-16 h-40 w-40 rounded-full bg-cyan-500/10 blur-2xl pointer-events-none" />

        {/* Branding & Logo Mentor.AI */}
        <div className="flex flex-col items-center text-center space-y-3 mb-8">


          <div>
            <div className="flex items-center justify-center gap-2">
              <h1 className="text-2xl font-black tracking-tight text-white font-sans">
                Mentor<span className="text-blue-500">.AI</span>
              </h1>
              <span className="rounded bg-blue-500/10 px-2 py-0.5 text-[10px] font-bold text-blue-400 border border-blue-500/20">
                Supabase Auth
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Plataforma Inteligente de Ciclo de Estudos
            </p>
          </div>

          {/* Badge de Sistema Restrito */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950 border border-slate-800 text-[11px] text-slate-400">
            <Lock className="h-3 w-3 text-cyan-400" />
            <span>Acesso Restrito ao Proprietário</span>
          </div>
        </div>

        {/* FEEDBACK VISUAL DE ERRO (Acesso Restrito) */}
        {errorMessage && (
          <div className="mb-6 p-4 rounded-2xl bg-rose-950/40 border border-rose-500/40 text-rose-300 text-xs font-semibold flex items-start gap-3 animate-in fade-in slide-in-from-top-2">
            <ShieldAlert className="h-5 w-5 text-rose-400 shrink-0 mt-0.5" />
            <div>
              <div className="font-bold text-rose-200">Acesso Restrito</div>
              <div className="mt-0.5 text-rose-300/90 leading-relaxed">
                {errorMessage}
              </div>
            </div>
          </div>
        )}

        {/* FEEDBACK VISUAL DE SUCESSO */}
        {successMessage && (
          <div className="mb-6 p-4 rounded-2xl bg-emerald-950/40 border border-emerald-500/40 text-emerald-300 text-xs font-semibold flex items-center gap-3 animate-in fade-in">
            <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0" />
            <span>{successMessage}</span>
          </div>
        )}

        {/* Opção 1: Botão Login com Google OAuth */}
        <div className="space-y-4">
          <button
            type="button"
            onClick={handleGoogleLogin}
            disabled={isLoading}
            className="w-full flex items-center justify-center gap-3 py-3 px-4 rounded-2xl bg-slate-950 hover:bg-slate-800/80 border border-slate-800 text-xs sm:text-sm font-semibold text-slate-200 hover:text-white transition-all shadow-sm hover:border-slate-700 disabled:opacity-50"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
            <span>Login com Google OAuth</span>
          </button>

          <div className="relative flex items-center justify-center">
            <div className="w-full border-t border-slate-800"></div>
            <span className="relative bg-slate-900 px-3 text-[11px] uppercase tracking-wider text-slate-500 font-semibold">
              ou e-mail autorizado
            </span>
          </div>

          {/* Opção 2: Formulário com E-mail & Senha / Magic Link */}
          <form onSubmit={handleCredentialsLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5 flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5 text-blue-400" />
                E-mail Autorizado (Whitelist)
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seu-email@dominio.com"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
              />
              <p className="text-[10px] text-slate-500 mt-1">
                Vinculado a <code>NEXT_PUBLIC_ADMIN_EMAIL</code>.
              </p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5 flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <KeyRound className="h-3.5 w-3.5 text-cyan-400" />
                  Chave Mestra / Senha
                </span>
              </label>
              <div className="relative">
                <input
                  type={showKey ? "text" : "password"}
                  required
                  value={accessKey}
                  onChange={(e) => setAccessKey(e.target.value)}
                  placeholder="Digite a chave mestra"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 pr-10 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowKey(!showKey)}
                  className="absolute right-3 top-3 text-slate-500 hover:text-slate-300"
                >
                  {showKey ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
              {/* Botão Magic Link */}
              <button
                type="button"
                onClick={handleMagicLink}
                disabled={isMagicLinkLoading || isLoading}
                className="w-full flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-50 text-slate-200 hover:text-white text-xs font-semibold border border-slate-700 transition-all"
              >
                {isMagicLinkLoading ? (
                  <RotateCw className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Send className="h-3.5 w-3.5 text-cyan-400" />
                )}
                <span>Magic Link</span>
              </button>

              {/* Botão Entrar com Acesso Seguro */}
              <button
                type="submit"
                disabled={isLoading || isMagicLinkLoading}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white text-xs font-bold shadow-lg shadow-blue-500/25 transition-all"
              >
                {isLoading ? (
                  <RotateCw className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <>
                    <span>Entrar</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Rodapé do Card */}
        <div className="mt-8 pt-5 border-t border-slate-800 text-center">
          <p className="text-[11px] text-slate-500 leading-relaxed">
            Acesso exclusivo para o administrador. Supabase Row Level Security (RLS) habilitado.
          </p>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="flex items-center gap-2 text-slate-400 text-xs">
            <RotateCw className="h-4 w-4 animate-spin text-blue-500" />
            <span>Carregando portal seguro...</span>
          </div>
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
