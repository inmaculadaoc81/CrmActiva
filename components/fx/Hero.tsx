// Portada: fondo verde oscuro con rejilla, destellos lima, titular con palabras en cursiva y el panel del CRM cortado por abajo.
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/anim/Reveal";
import PanelCRM from "./PanelCRM";

const CUADROS: [number, number][] = [[4, 3], [6, 5], [3, 8], [8, 2], [9, 7], [5, 10]];
const CUADROS_DER: [number, number][] = [[3, 4], [5, 7], [2, 2], [7, 9], [4, 11]];

export default function Hero() {
  return (
    <section id="inicio" className="fx-hero">
      <div className="fx-rejilla" aria-hidden>
        {CUADROS.map(([x, y], i) => <i key={`a${i}`} style={{ left: x * 56, top: y * 56, animationDelay: `${i * -1.7}s` }} />)}
        {CUADROS_DER.map(([x, y], i) => <i key={`b${i}`} style={{ left: `calc(100% - ${x * 56}px)`, top: y * 56, animationDelay: `${i * -2.3}s` }} />)}
      </div>
      <div className="fx-brillo i" aria-hidden /><div className="fx-brillo d" aria-hidden />
      <div className="fx-hero-in">
        <Reveal y={20} blur><p className="fx-insignia"><i /> Implementación de CRM HubSpot para pymes</p></Reveal>
        <Reveal y={26} blur delay={0.08}>
          <h1 className="fx-h1">Clientes conectados, ventas organizadas y <em>un CRM HubSpot que funciona</em></h1>
        </Reveal>
        <Reveal y={22} blur delay={0.16}>
          <p className="fx-sub">Configuramos HubSpot según tu proceso comercial, pasamos tus datos sin desorden y acompañamos a tu equipo hasta que lo usa cada día.</p>
        </Reveal>
        <Reveal y={22} blur delay={0.24}>
          <div className="fx-botones">
            <Link href="/#cita" className="fx-btn fx-lima">Agendar cita <ArrowUpRight size={16} aria-hidden /></Link>
            <Link href="/#como-funciona" className="fx-btn fx-blanco">Ver cómo trabajamos <ArrowUpRight size={16} aria-hidden /></Link>
          </div>
        </Reveal>
      </div>
      <Reveal y={60} delay={0.3} className="fx-hero-panel"><PanelCRM /></Reveal>
    </section>
  );
}
