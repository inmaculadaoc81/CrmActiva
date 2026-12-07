// Portada: titular corto + datos de contacto a la izquierda y formulario de consulta en marco de cristal a la derecha.
// El panel del CRM (PanelCRM) pasa a ser la primera sección justo debajo (PanelSeccion).
import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { Reveal } from "@/components/anim/Reveal";
import FormularioPortada from "@/components/FormularioPortada";
import { DIRECCION, MAPA, TELEFONO, WA, PRIVACIDAD } from "@/lib/site";
import PanelCRM from "./PanelCRM";

const CUADROS: [number, number][] = [[4, 3], [6, 5], [3, 8], [8, 2], [9, 7], [5, 10]];
const CUADROS_DER: [number, number][] = [[3, 4], [5, 7], [2, 2], [7, 9], [4, 11]];

function Fondo() {
  return (
    <>
      <div className="fx-rejilla" aria-hidden>
        {CUADROS.map(([x, y], i) => <i key={`a${i}`} style={{ left: x * 56, top: y * 56, animationDelay: `${i * -1.7}s` }} />)}
        {CUADROS_DER.map(([x, y], i) => <i key={`b${i}`} style={{ left: `calc(100% - ${x * 56}px)`, top: y * 56, animationDelay: `${i * -2.3}s` }} />)}
      </div>
      <div className="fx-brillo i" aria-hidden /><div className="fx-brillo d" aria-hidden />
    </>
  );
}

type Dato = { Icono: typeof Phone; t: string; h?: string; ancho?: boolean };
const CONTACTO: Dato[] = [
  { Icono: MessageCircle, t: "WhatsApp · 24 h · +34 696 66 05 98", h: WA },
  { Icono: Phone, t: `Atención telefónica 24 h · ${TELEFONO}`, h: "tel:+34623201011" },
  { Icono: Clock, t: "Oficina: lunes a viernes · 09:30–18:00" },
  { Icono: MapPin, t: DIRECCION, h: MAPA },
];

export default function Hero() {
  return (
    <section id="inicio" className="fx-hero hc-hero">
      <Fondo />
      <div className="hc-grid">
        <div className="hc-izq">
          <Reveal y={20} blur><p className="fx-insignia"><i /> Implementación de CRM HubSpot para pymes</p></Reveal>
          <Reveal y={26} blur delay={0.08}>
            <h1 className="fx-h1 hc-h1">
              <span className="sr-only">Clientes conectados, ventas organizadas y un CRM HubSpot que funciona</span>
              <span aria-hidden>Tu CRM HubSpot, <em>funcionando</em></span>
            </h1>
          </Reveal>
          <Reveal y={22} blur delay={0.16}>
            <p className="hc-sub">Escríbenos o reserva una llamada gratuita de 30 minutos y vemos tu proceso comercial.</p>
          </Reveal>
          <Reveal y={22} blur delay={0.24}>
            <ul className="hc-datos">
              {CONTACTO.map(({ Icono, t, h }) => {
                const dentro = <><span className="hc-icono"><Icono size={18} /></span><span>{t}</span></>;
                return (
                  <li key={t}>
                    {h
                      ? <a href={h} {...(h.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="hc-tarjeta">{dentro}</a>
                      : <div className="hc-tarjeta">{dentro}</div>}
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>
        <Reveal y={30} delay={0.2} className="hc-cristal"><FormularioPortada cita="#cita" privacidad={PRIVACIDAD} /></Reveal>
      </div>
    </section>
  );
}

/** Primera sección bajo la portada: el panel del CRM interactivo, con el mismo fondo verde, rejilla y destellos. */
export function PanelSeccion() {
  return (
    <section className="fx-hero hc-panelsec" aria-label="Panel de CRM de ejemplo">
      <Fondo />
      <Reveal y={60} className="fx-hero-panel"><PanelCRM /></Reveal>
    </section>
  );
}
