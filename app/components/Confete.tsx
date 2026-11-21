"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

// A lib de confete é puramente decorativa: fica fora do bundle inicial e só é
// baixada depois da hidratação, sem atrasar o carregamento da página.
const Confetti = dynamic(() => import("react-confetti"), { ssr: false });

export default function Confete() {
  const [tamanho, setTamanho] = useState<{ width: number; height: number } | null>(null);

  useEffect(() => {
    // Respeita quem pediu menos animação no sistema operacional.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const atualizar = () =>
      setTamanho({ width: window.innerWidth, height: window.innerHeight });
    atualizar();
    window.addEventListener("resize", atualizar, { passive: true });
    return () => window.removeEventListener("resize", atualizar);
  }, []);

  if (!tamanho) return null;

  return (
    <Confetti
      width={tamanho.width}
      height={tamanho.height}
      numberOfPieces={400}
      recycle={false}
      style={{ position: "fixed", inset: 0, pointerEvents: "none" }}
    />
  );
}
