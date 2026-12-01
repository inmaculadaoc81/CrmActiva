"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

/** Número que cuenta hasta su valor cuando se ve, y vuelve a contar cuando cambia. */
export default function Cuenta({ valor, decimales = 0, sufijo = "" }: { valor: number; decimales?: number; sufijo?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const desde = useRef(0);
  const visto = useInView(ref, { once: true });
  const quieto = useReducedMotion();
  const formato = (v: number) => v.toLocaleString("es-ES", { minimumFractionDigits: decimales, maximumFractionDigits: decimales }) + sufijo;

  useEffect(() => {
    const el = ref.current;
    if (!el || !visto) return;
    const anim = animate(desde.current, valor, {
      duration: quieto ? 0 : 1.1, ease: [0.2, 0.7, 0.25, 1],
      onUpdate: (v) => { desde.current = v; el.textContent = formato(v); },
    });
    return () => anim.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- formato solo depende de decimales y sufijo
  }, [valor, visto, quieto, decimales, sufijo]);

  return <span ref={ref}>{formato(valor)}</span>;
}
