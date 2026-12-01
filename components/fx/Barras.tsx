"use client";
// Gráfico de barras sencillo: las barras crecen al verse. Los datos son de ejemplo.
import { motion } from "framer-motion";

export type Barra = { l: string; v: number; c?: "n" | "l" | "p"; r?: boolean };

export default function Barras({ datos, alto = 150, pct = false, className = "" }: { datos: Barra[]; alto?: number; pct?: boolean; className?: string }) {
  const max = Math.max(...datos.map((d) => d.v));
  return (
    <div className={`fx-barras ${className}`} style={{ height: alto + (pct ? 44 : 26) }} role="img" aria-label="Gráfico de ejemplo">
      {datos.map((d, i) => (
        <div key={i} className="fx-barra-col" title={`${d.l}: ${d.v}${pct ? " %" : ""}`}>
          {pct && <small>{d.v < 10 ? `0${d.v}` : d.v}%</small>}
          <motion.i
            className={`fx-b ${d.c ?? "p"} ${d.r ? "resalta" : ""}`}
            style={{ height: Math.max(8, (d.v / max) * alto), originY: 1 }}
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, delay: i * 0.05, ease: [0.2, 0.7, 0.25, 1] }}
          />
          {d.l && <em>{d.l}</em>}
        </div>
      ))}
    </div>
  );
}
