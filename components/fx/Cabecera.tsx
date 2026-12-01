"use client";
// Barra de aviso (solo en la portada) y menú superior. El menú es transparente sobre la portada y se vuelve verde oscuro al bajar.
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, Sparkles, X } from "lucide-react";
import Logo from "@/components/cr/Logo";
import { MARCA, WA } from "@/lib/site";

const ENLACES = [
  { t: "Inicio", h: "/" },
  { t: "Servicios", h: "/#servicios" },
  { t: "Integraciones", h: "/#integraciones" },
  { t: "Proceso", h: "/#como-funciona" },
  { t: "Blog", h: "/blog" },
  { t: "Contacto", h: "/#contacto" },
];
const ALTO_BARRA = 40;

export default function Cabecera() {
  const ruta = usePathname();
  const inicio = ruta === "/";
  const [barra, setBarra] = useState(true);
  const [y, setY] = useState(0);
  const [abierto, setAbierto] = useState(false);

  useEffect(() => {
    const f = () => setY(window.scrollY);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);

  const conBarra = inicio && barra;
  const top = conBarra ? Math.max(0, ALTO_BARRA - y) : 0;
  const solida = !inicio || y > 30 || abierto;

  return (
    <>
      {conBarra && (
        <div className="fx-aviso" style={{ height: ALTO_BARRA }}>
          <Link href="/#cita"><Sparkles size={14} aria-hidden /> Servicio independiente de implantación de HubSpot CRM · Agenda una conversación de 30 minutos <ArrowUpRight size={13} aria-hidden /></Link>
          <button type="button" aria-label="Cerrar aviso" onClick={() => setBarra(false)}><X size={15} /></button>
        </div>
      )}
      <header className={`fx-nav ${solida ? "solida" : ""}`} style={{ top }}>
        <div className="fx-nav-in">
          <Link href="/" className="fx-marca" onClick={() => setAbierto(false)}>
            <Logo size={30} />
            <span>{MARCA}</span>
          </Link>
          <nav className="fx-menu" aria-label={`Menú de ${MARCA}`}>{ENLACES.map((l) => <Link key={l.h} href={l.h}>{l.t}</Link>)}</nav>
          <div className="fx-nav-der">
            <a href={WA} target="_blank" rel="noopener noreferrer" className="fx-wa">WhatsApp</a>
            <Link href="/#cita" className="fx-btn fx-contorno fx-peq" onClick={() => setAbierto(false)}>Agendar cita <ArrowUpRight size={15} aria-hidden /></Link>
            <button type="button" className="fx-burger" aria-label="Menú" aria-expanded={abierto} onClick={() => setAbierto((v) => !v)}>{abierto ? <X size={20} /> : <Menu size={20} />}</button>
          </div>
        </div>
        <AnimatePresence>
          {abierto && (
            <motion.nav initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.18 }} className="fx-movil">
              {ENLACES.map((l) => <Link key={l.h} href={l.h} onClick={() => setAbierto(false)}>{l.t}</Link>)}
              <a href={WA} target="_blank" rel="noopener noreferrer" onClick={() => setAbierto(false)}>Escribir por WhatsApp</a>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
