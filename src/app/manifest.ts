import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Mentor.AI — Preparação de Alta Performance para Concursos",
    short_name: "Mentor.AI",
    description: "Sua plataforma inteligente de leitura de editais, ciclo de estudos dinâmico e revisão espaçada para concursos públicos.",
    start_url: "/",
    display: "standalone",
    background_color: "#090d16",
    theme_color: "#0f172a",
    icons: [
      {
        src: "/icons/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
