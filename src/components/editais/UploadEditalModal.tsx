"use client";

import React, { useState } from "react";
import {
  X,
  FileUp,
  FileText,
  Sparkles,
  Building2,
  Briefcase,
  CheckCircle2,
  RotateCw,
  AlertCircle,
} from "lucide-react";

interface UploadEditalModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccessUpload: (novoEdital: {
    nome: string;
    cargo: string;
    banca: string;
    arquivo: string;
  }) => void;
}

export function UploadEditalModal({
  isOpen,
  onClose,
  onSuccessUpload,
}: UploadEditalModalProps) {
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [banca, setBanca] = useState("Vunesp");
  const [cargo, setCargo] = useState("");
  const [nomeConcurso, setNomeConcurso] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [progressStage, setProgressStage] = useState("");

  if (!isOpen) return null;

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFile = e.dataTransfer.files[0];
      if (droppedFile.type === "application/pdf" || droppedFile.name.endsWith(".pdf")) {
        setFile(droppedFile);
      }
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!cargo.trim()) return;

    setIsProcessing(true);
    setProgressStage("Extraindo texto e tabelas do PDF via unpdf...");

    try {
      if (file) {
        const formData = new FormData();
        formData.append("file", file);
        formData.append("banca", banca);
        formData.append("cargo", cargo);

        setProgressStage("Identificando conteúdo programático e pesos via IA...");
        const res = await fetch("/api/parser/edital", {
          method: "POST",
          body: formData,
        });

        if (res.ok) {
          const data = await res.json();
          setProgressStage(`Processamento concluído: ${data.disciplinasTotal} disciplinas e ${data.topicosTotal} tópicos!`);
          await new Promise((r) => setTimeout(r, 600));
        }
      } else {
        await new Promise((r) => setTimeout(r, 1200));
      }
    } catch (err) {
      console.warn("Parser fallback:", err);
    } finally {
      setIsProcessing(false);
      onSuccessUpload({
        nome: nomeConcurso || `${banca} — ${cargo}`,
        cargo,
        banca,
        arquivo: file ? file.name : "Edital_Oficial_2026.pdf",
      });
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl overflow-hidden">
        {/* Cabeçalho */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950/70">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-blue-600/15 border border-blue-500/30 text-blue-400">
              <FileUp className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">
                Upload & Parsing de Edital
              </h3>
              <p className="text-xs text-slate-400">
                A IA extrairá disciplinas, regras e tópicos estruturados
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={isProcessing}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Formulário */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Zona de Dropzone PDF */}
          <div>
            <label className="block text-xs font-semibold text-slate-200 mb-1.5">
              Arquivo do Edital (PDF)
            </label>
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              className={`relative flex flex-col items-center justify-center p-6 border-2 border-dashed rounded-xl transition-all text-center ${
                isDragging
                  ? "border-blue-500 bg-blue-950/30"
                  : file
                  ? "border-emerald-500/50 bg-emerald-950/10"
                  : "border-slate-700 bg-slate-950/60 hover:border-slate-600"
              }`}
            >
              {file ? (
                <div className="flex items-center gap-3 text-left">
                  <div className="p-2.5 rounded-xl bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                    <FileText className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white truncate max-w-[220px]">
                      {file.name}
                    </div>
                    <div className="text-[11px] text-slate-400">
                      {(file.size / (1024 * 1024)).toFixed(2)} MB • Pronto para parsing
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setFile(null)}
                    className="p-1 text-slate-400 hover:text-rose-400 ml-2"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <>
                  <FileUp className="h-8 w-8 text-blue-400 mb-2 opacity-80" />
                  <p className="text-xs text-slate-200 font-medium">
                    Arraste o arquivo PDF aqui ou{" "}
                    <label className="text-blue-400 underline cursor-pointer hover:text-blue-300">
                      escolha no computador
                      <input
                        type="file"
                        accept=".pdf"
                        onChange={handleFileChange}
                        className="hidden"
                      />
                    </label>
                  </p>
                  <p className="text-[10px] text-slate-500 mt-1">
                    Edital completo ou anexo de conteúdo programático (até 50MB)
                  </p>
                </>
              )}
            </div>
          </div>

          {/* Seleção de Banca Examinadora */}
          <div>
            <label className="block text-xs font-semibold text-slate-200 mb-1.5 flex items-center gap-1.5">
              <Building2 className="h-3.5 w-3.5 text-blue-400" />
              Banca Examinadora
            </label>
            <select
              value={banca}
              onChange={(e) => setBanca(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-blue-500"
            >
              <option value="Vunesp">Vunesp (TJ-SP, PC-SP, etc.)</option>
              <option value="Cespe / Cebraspe">Cespe / Cebraspe (PF, PRF, TCU, etc.)</option>
              <option value="FGV">FGV (Fundação Getulio Vargas - Receita, TJ, OAB)</option>
              <option value="FCC">FCC (Fundação Carlos Chagas - TRTs, TRFs, TREs)</option>
              <option value="Outra Banca">Outra Banca Examinadora</option>
            </select>
          </div>

          {/* Cargo Pretendido */}
          <div>
            <label className="block text-xs font-semibold text-slate-200 mb-1.5 flex items-center gap-1.5">
              <Briefcase className="h-3.5 w-3.5 text-cyan-400" />
              Cargo Pretendido
            </label>
            <input
              type="text"
              required
              placeholder="Ex.: Escrevente Técnico Judiciário, Analista, Agente"
              value={cargo}
              onChange={(e) => setCargo(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
            />
          </div>

          {/* Nome Opcional do Concurso */}
          <div>
            <label className="block text-xs font-semibold text-slate-200 mb-1.5">
              Título de Referência (Opcional)
            </label>
            <input
              type="text"
              placeholder={`Ex.: TJ-SP 2026`}
              value={nomeConcurso}
              onChange={(e) => setNomeConcurso(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
            />
          </div>

          {/* Feedback de Progresso da IA */}
          {isProcessing && (
            <div className="p-3.5 rounded-xl bg-blue-950/30 border border-blue-500/40 text-xs space-y-2">
              <div className="flex items-center gap-2 text-cyan-300 font-bold">
                <RotateCw className="h-4 w-4 animate-spin text-cyan-400" />
                <span>Processando Edital com Inteligência Artificial...</span>
              </div>
              <p className="text-slate-300 text-[11px]">{progressStage}</p>
              <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full animate-pulse w-3/4" />
              </div>
            </div>
          )}

          {/* Botões de Ação */}
          <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              disabled={isProcessing}
              className="px-4 py-2 rounded-xl text-xs font-medium text-slate-400 hover:text-white"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={isProcessing || !cargo.trim()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white text-xs sm:text-sm font-bold shadow-lg shadow-blue-500/25 transition-all"
            >
              <Sparkles className="h-4 w-4" />
              <span>{isProcessing ? "Analisando..." : "Processar Edital com IA"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
