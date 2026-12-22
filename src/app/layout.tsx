import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AppShell } from "@/components/layout/AppShell";
import { Toaster } from "sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mentor.AI - Plataforma Inteligente de Ciclo de Estudos",
  description:
    "Extração de editais via IA, ciclo de estudos dinâmico e metas inteligentes para concurseiros de alta performance.",
  keywords: [
    "concursos",
    "ciclo de estudos",
    "edital esquematizado",
    "mentor ia",
    "estudos para concurso",
  ],
  icons: {
    icon: "/icons/icon.svg",
    apple: "/icons/icon.svg",
  },
};

export const viewport = {
  themeColor: "#090d16",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} dark antialiased`}
    >
      <body className="min-h-full bg-[#090d16] text-slate-100 font-sans">
        <AppShell>{children}</AppShell>
        <Toaster
          theme="dark"
          richColors
          closeButton
          position="top-right"
          toastOptions={{
            style: {
              background: "#0f172a",
              borderColor: "#1e293b",
              color: "#f8fafc",
            },
          }}
        />
      </body>
    </html>
  );
}
