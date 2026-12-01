// Pie claro, con columnas de enlaces como en la plantilla de referencia.
import Link from "next/link";
import Logo from "@/components/cr/Logo";
import { DIRECCION, MARCA, PRIVACIDAD, REDES, TELEFONO, WA } from "@/lib/site";

const COLUMNAS: [string, [string, string][]][] = [
  ["Inicio", [["Servicios", "/#servicios"], ["Cómo funciona", "/#como-funciona"], ["Integraciones", "/#integraciones"], ["Cómo empezar", "/#empezar"]]],
  ["CrmActiva", [["Nosotros", "/#nosotros"], ["Preguntas", "/#preguntas"], ["Agendar cita", "/#cita"], ["Contacto", "/#contacto"]]],
  ["Recursos", [["Blog", "/blog"], ["WhatsApp", WA], ["Llamar", "tel:+34623201011"]]],
];

export default function Pie() {
  return (
    <footer className="fx-pie">
      <div className="fx-pie-in">
        <div className="fx-pie-top">
          <div className="fx-pie-marca">
            <p className="fx-marca oscuro"><Logo size={30} claro /><span>{MARCA}</span></p>
            <p>Implementación de HubSpot CRM para pymes. Servicio independiente del Grupo N8nLabs; no afirmamos ser un servicio oficial de HubSpot.</p>
            <p className="datos">{TELEFONO}<br />{DIRECCION}</p>
          </div>
          {COLUMNAS.map(([t, l]) => (
            <nav key={t} aria-label={t}>
              <h3>{t}</h3>
              <ul>{l.map(([n, h]) => <li key={n}>{h.startsWith("http") || h.startsWith("tel:") ? <a href={h} target={h.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">{n}</a> : <Link href={h}>{n}</Link>}</li>)}</ul>
            </nav>
          ))}
        </div>
        <ul className="fx-redes" aria-label="Redes sociales">{REDES.map(([n, h]) => <li key={n}><a href={h} target="_blank" rel="noopener noreferrer">{n}</a></li>)}</ul>
        <div className="fx-pie-base">
          <a href={PRIVACIDAD} target="_blank" rel="noopener noreferrer">Política de privacidad</a>
          <p>© {new Date().getFullYear()} {MARCA}. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
