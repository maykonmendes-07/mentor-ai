"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  Sparkles,
  Send,
  Bot,
  User,
  Lightbulb,
  CheckCircle,
  HelpCircle,
  BookOpen,
} from "lucide-react";

interface Message {
  id: string;
  sender: "mentor" | "user";
  text: string;
  time: string;
  diagnostico?: boolean;
}

export function MentorChatbox() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "msg-initial",
      sender: "mentor",
      time: "Agora",
      diagnostico: true,
      text: "Olá! Analisei integralmente o edital do TJ-SP (Escrevente) e o histórico da banca Vunesp. Priorizei Direito Constitucional (Art. 5º) e Língua Portuguesa no seu ciclo de hoje porque juntos eles compõem mais de 38% dos pontos da prova objetiva. No Art. 5º, a banca tem alta recorrência de questões literais sobre remédios constitucionais (Habeas Corpus, Mandado de Segurança) e inviolabilidade domiciliar. Estruturei 1h30 de teoria ativa com 20 questões comentadas para maximizar sua retenção imediata.",
    },
  ]);

  const [inputVal, setInputVal] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = (textToSend?: string) => {
    const text = (textToSend || inputVal).trim();
    if (!text) return;

    const userMsg: Message = {
      id: `usr-${Date.now()}`,
      sender: "user",
      text,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputVal("");
    setIsTyping(true);

    // Resposta inteligente e contextualizada do tutor
    setTimeout(() => {
      let replyText = "";
      const lower = text.toLowerCase();

      if (lower.includes("vunesp") || lower.includes("art. 5") || lower.includes("artigo 5") || lower.includes("constitucional")) {
        replyText =
          "Na Vunesp para o TJ-SP, a cobrança do Art. 5º é 90% letra de lei! Preste atenção especial em: 1) Inviolabilidade do domicílio (flagrante, desastre, socorro a qualquer hora; determinação judicial somente durante o dia); 2) Sigilo das comunicações telefônicas (exige ordem judicial, para fins de investigação criminal ou instrução processual penal). Não caia na pegadinha de processo administrativo!";
      } else if (lower.includes("ciclo") || lower.includes("horas") || lower.includes("meta")) {
        replyText =
          "O seu ciclo foi planejado para rotação de disciplinas a cada 1h a 1h30m. Isso evita a fadiga neural e garante que até a semana da prova você passe por todo o edital pelo menos 3 vezes, intercalando revisões de 24h e resolução massiva de exercícios.";
      } else if (lower.includes("português") || lower.includes("portugues") || lower.includes("crase")) {
        replyText =
          "Língua Portuguesa tem 24 questões na prova do TJ-SP. A Vunesp adora cobrar regência de verbos como aspirar, visar, preferir e crase antes de pronomes demonstrativos e palavras femininas. Recomendo fazer as 25 questões do segundo bloco logo após o intervalo!";
      } else {
        replyText =
          "Excelente pergunta! Para o edital do TJ-SP, nossa recomendação é manter foco total nas questões comentadas da Vunesp dos últimos 3 anos. Se precisar de ajuste na carga horária ou quebrar um tópico complexo em mais blocos, me avise que recalibro seu ciclo.";
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          sender: "mentor",
          text: replyText,
          time: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        },
      ]);
      setIsTyping(false);
    }, 900);
  };

  const quickQuestions = [
    "Qual a pegadinha do Art. 5º na Vunesp?",
    "Por que priorizar Português e Constitucional?",
    "Como funciona a revisão do ciclo?",
  ];

  return (
    <div className="flex flex-col h-[580px] rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl overflow-hidden">
      {/* Topo do Assistente */}
      <div className="flex items-center justify-between px-5 py-4 bg-slate-950/80 border-b border-slate-800/80">
        <div className="flex items-center gap-3">
          <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-tr from-blue-600 via-cyan-500 to-emerald-400 p-0.5 shadow-md shadow-blue-500/20">
            <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-slate-950">
              <Sparkles className="h-5 w-5 text-cyan-400" />
            </div>
            <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-slate-950" />
          </div>

          <div>
            <div className="flex items-center gap-1.5">
              <h4 className="text-sm font-bold text-white tracking-tight">
                Tutor Virtual Mentor.AI
              </h4>
              <span className="rounded bg-cyan-500/10 px-1.5 py-0.2 text-[10px] font-semibold text-cyan-400 border border-cyan-500/20">
                Online
              </span>
            </div>
            <p className="text-[11px] text-slate-400">
              Diagnóstico do Edital & Orientação Estratégica
            </p>
          </div>
        </div>
      </div>

      {/* Área de Mensagens com Scroll */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3.5 text-xs">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col ${
              msg.sender === "user" ? "items-end" : "items-start"
            }`}
          >
            {msg.sender === "mentor" && (
              <div className="flex items-center gap-1 text-[10px] font-semibold text-cyan-400 mb-1 ml-1">
                <Bot className="h-3 w-3" />
                <span>Mentor IA</span>
                {msg.diagnostico && (
                  <span className="ml-1 text-[9px] px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-300 border border-blue-500/20">
                    Diagnóstico Inicial
                  </span>
                )}
              </div>
            )}

            <div
              className={`p-3.5 rounded-2xl max-w-[92%] leading-relaxed shadow-sm ${
                msg.sender === "user"
                  ? "bg-blue-600 text-white rounded-br-none"
                  : msg.diagnostico
                  ? "bg-slate-950/80 border border-blue-500/30 text-slate-200 rounded-bl-none shadow-blue-950/20"
                  : "bg-slate-800/80 border border-slate-700/80 text-slate-200 rounded-bl-none"
              }`}
            >
              {msg.text}
            </div>

            <span className="text-[9px] text-slate-500 mt-1 px-1">
              {msg.time}
            </span>
          </div>
        ))}

        {isTyping && (
          <div className="flex items-center gap-2 text-slate-400 text-xs py-1">
            <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-slate-800">
              <Bot className="h-3.5 w-3.5 text-cyan-400" />
            </div>
            <div className="flex gap-1 py-1 px-2 rounded-xl bg-slate-800">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-bounce" />
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-bounce [animation-delay:0.2s]" />
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-bounce [animation-delay:0.4s]" />
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Sugestões de Dúvidas Rápidas */}
      <div className="px-3 py-2 bg-slate-950/40 border-t border-slate-800/60 overflow-x-auto flex gap-1.5 no-scrollbar">
        {quickQuestions.map((q, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => handleSend(q)}
            className="shrink-0 text-[11px] px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700/80 text-slate-300 hover:text-white border border-slate-700/60 transition-colors"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Input de Envio de Dúvidas */}
      <div className="p-3 bg-slate-950/90 border-t border-slate-800/80">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder="Tire dúvidas sobre o edital, tópicos ou bancas..."
            className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
          />
          <button
            type="submit"
            disabled={!inputVal.trim() || isTyping}
            aria-label="Enviar mensagem"
            className="p-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-40 disabled:hover:bg-blue-600 text-white shadow-md shadow-blue-500/20 transition-all focus:outline-none"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
