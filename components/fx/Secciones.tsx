/* eslint-disable @next/next/no-img-element -- logos pequeños y fijos */
// Secciones de la portada, con el estilo de la plantilla de referencia: etiqueta, titular con cursiva serif y tarjetas suaves.
import type { ReactNode } from "react";
import Link from "next/link";
import {
  ArrowUpRight, Asterisk, Blocks, Check, Clock, FileSpreadsheet, GraduationCap, Layers, MapPin, Plug, Plus, Sparkles, Workflow,
  Filter, MessageCircle, Phone, UserRound, Search, Repeat2, FolderCheck, Eye,
} from "lucide-react";
import { Reveal } from "@/components/anim/Reveal";
import Cuenta from "@/components/cr/Cuenta";
import Logo from "@/components/cr/Logo";
import Barras, { type Barra } from "./Barras";
import { DIRECCION, MAPA, TELEFONO, WA } from "@/lib/site";

/* ───────── piezas comunes ───────── */
export function Titulo({ etiqueta, children, sub, className = "" }: { etiqueta: string; children: ReactNode; sub?: string; className?: string }) {
  return (
    <Reveal y={26} blur className={`fx-titulo ${className}`}>
      <p className="fx-pildora"><i />{etiqueta}</p>
      <h2 className="fx-h2">{children}</h2>
      {sub && <p className="fx-sub2">{sub}</p>}
    </Reveal>
  );
}

/* ───────── cifras ───────── */
export function Cifras() {
  const DATOS: [number, string][] = [[6, "Servicios de implantación"], [4, "Pasos hasta la puesta en marcha"], [30, "Minutos de primera conversación"]];
  return (
    <section className="fx-cifras">
      <Reveal y={20} blur className="fx-cifras-in">
        <div className="fx-cifras-texto"><span><Asterisk size={20} aria-hidden /></span><p>Un CRM pensado para pymes, implantado por personas.</p></div>
        <ul>{DATOS.map(([n, t]) => <li key={t}><b><Cuenta valor={n} /></b><small>{t}</small></li>)}</ul>
      </Reveal>
    </section>
  );
}

/* ───────── cómo trabajamos ───────── */
const PASOS = [
  { Icono: Search, t: "Conocemos tu proceso", d: "Revisamos cómo captas, gestionas y atiendes a tus clientes." },
  { Icono: Layers, t: "Definimos la configuración", d: "Diseñamos campos, etapas, permisos e integraciones necesarias." },
  { Icono: Check, t: "Implantamos y probamos", d: "Configuramos HubSpot y comprobamos los recorridos principales." },
  { Icono: GraduationCap, t: "Formamos al equipo", d: "Explicamos el uso y revisamos los ajustes tras la puesta en marcha." },
];
export function Pasos() {
  return (
    <section id="como-funciona" className="fx-seccion">
      <Titulo etiqueta="Cómo funciona" sub="Partimos de tu forma de trabajar y avanzamos con una configuración útil para tu equipo.">
        Del primer contacto a <em>un CRM bien implantado</em>
      </Titulo>
      <ol className="fx-pasos">
        {PASOS.map(({ Icono, t, d }, i) => (
          <Reveal as="li" key={t} y={30} blur delay={(i % 2) * 0.1}>
            <div className="fx-paso">
              <Asterisk className="fx-marca-agua" size={150} strokeWidth={1.2} aria-hidden />
              <span className="fx-icono"><Icono size={19} aria-hidden /></span>
              <h3>{t}</h3>
              <p>{d}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

/* ───────── servicios, cada uno con su dibujo ───────── */
const Mini = ({ children, className = "" }: { children: ReactNode; className?: string }) => <div className={`fx-mini ${className}`} aria-hidden>{children}</div>;

const SERVICIOS: { t: string; d: string; v: ReactNode }[] = [
  {
    t: "Implementación de HubSpot CRM", d: "Organizamos propiedades, contactos, empresas y negocios para adaptar el CRM a tu pyme.",
    v: <Mini><p className="cab">Campos del contacto</p>{["Nombre y empresa", "Origen del contacto", "Etapa del negocio", "Responsable"].map((c, i) => <p key={c} className="fila"><span>{c}</span><i className={i === 3 ? "" : "on"} /></p>)}</Mini>,
  },
  {
    t: "Migración de contactos y empresas", d: "Preparamos e importamos datos desde hojas de cálculo y otras herramientas, revisando formatos y duplicados.",
    v: <Mini><p className="cab"><FileSpreadsheet size={14} /> clientes.xlsx → CRM</p>{[["Marta López", "ok"], ["Marta Lopez", "dup"], ["Hotel Brisa", "ok"]].map(([n, e]) => <p key={n} className="fila"><span>{n}</span><b className={e}>{e === "ok" ? "Importado" : "Duplicado"}</b></p>)}</Mini>,
  },
  {
    t: "Embudo y seguimiento comercial", d: "Configuramos etapas, tareas y vistas para que el equipo conozca el estado de cada oportunidad.",
    v: <Mini><p className="cab">Negocios por etapa</p>{[["Nuevo", 100], ["Contactado", 74], ["Propuesta", 46], ["Ganado", 24]].map(([n, w]) => <p key={n} className="emb"><span>{n}</span><i style={{ width: `${w}%` }} /></p>)}</Mini>,
  },
  {
    t: "Automatización de procesos CRM", d: "Diseñamos avisos, asignaciones y acciones recurrentes según las funciones disponibles en tu plan.",
    v: <Mini className="flujo">{[[UserRound, "Entra un formulario"], [Workflow, "Se asigna responsable"], [Clock, "Aviso de seguimiento"]].map(([I, n], i) => { const Ic = I as typeof Clock; return <p key={n as string}><span><Ic size={15} /></span>{n as string}</p>; })}</Mini>,
  },
  {
    t: "Integraciones de herramientas", d: "Conectamos formularios, correo y otras aplicaciones para reducir la entrada manual de información.",
    v: <Mini className="orbita">{["gmail", "whatsapp", "hubspot", "slack", "sheets"].map((n) => <span key={n}><img src={`/herramientas/${n}.png`} alt="" width={24} height={24} /></span>)}</Mini>,
  },
  {
    t: "Formación y acompañamiento", d: "Preparamos a tu equipo para registrar actividad, consultar informes y mantener los datos actualizados.",
    v: <Mini><p className="cab">Uso del CRM por el equipo</p><svg viewBox="0 0 220 90" preserveAspectRatio="none"><path d="M0 78 C30 70 50 74 80 56 S130 40 160 28 S200 14 220 10" fill="none" stroke="#0a5a41" strokeWidth="2.5" /><path d="M0 84 C34 78 60 66 90 62 S140 50 170 40 S205 30 220 26" fill="none" stroke="#a9e84a" strokeWidth="2.5" /></svg></Mini>,
  },
];
export function Servicios() {
  return (
    <section id="servicios" className="fx-seccion">
      <Titulo etiqueta="Nuestros servicios" sub="Configuramos HubSpot CRM según tu proceso comercial, conectamos los datos y ayudamos a tu equipo a utilizarlo en el día a día.">
        ¿Quieres conocer <em>lo que hacemos</em>?
      </Titulo>
      <ul className="fx-servicios">
        {SERVICIOS.map((s, i) => (
          <Reveal as="li" key={s.t} y={34} blur delay={(i % 3) * 0.09}>
            <article className="fx-servicio">
              <div className="fx-servicio-vista">{s.v}</div>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </article>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

/* ───────── herramientas ───────── */
const LOGOS: [string, string][] = [
  ["hubspot", "HubSpot"], ["gmail", "Gmail"], ["outlook", "Outlook"], ["excel", "Excel"], ["sheets", "Google Sheets"], ["calendar", "Google Calendar"], ["whatsapp", "WhatsApp"], ["teams", "Microsoft Teams"], ["slack", "Slack"], ["zoom", "Zoom"], ["meet", "Google Meet"],
  ["drive", "Google Drive"], ["mailchimp", "Mailchimp"], ["wordpress", "WordPress"], ["shopify", "Shopify"], ["woocommerce", "WooCommerce"], ["stripe", "Stripe"], ["n8n", "n8n"], ["zapier", "Zapier"], ["salesforce", "Salesforce"], ["airtable", "Airtable"], ["trello", "Trello"],
];
export function Marcas() {
  const filas = [LOGOS.slice(0, 11), LOGOS.slice(11)];
  return (
    <section className="fx-marcas" aria-label="Herramientas">
      <Reveal y={20} blur><h3 className="fx-marcas-t">HubSpot y las herramientas con las que lo conectamos o de las que migramos datos</h3></Reveal>
      <div className="fx-cintas">
        {filas.map((fila, f) => (
          <div key={f} className="fx-cinta-ventana">
            <div className={`fx-cinta ${f ? "inversa" : ""}`}>
              {[0, 1].map((c) => (
                <ul key={c} aria-hidden={c === 1}>
                  {fila.map(([id, n]) => <li key={id}><img src={`/herramientas/${id}.png`} alt={n} height={28} width={28} decoding="async" /><span>{n}</span></li>)}
                </ul>
              ))}
            </div>
          </div>
        ))}
      </div>
      <Reveal y={22} blur>
        <div className="fx-trio">
          <h3>Trabajamos con las herramientas que ya usas.</h3>
          <div><p className="fx-aviso-mini"><Sparkles size={14} aria-hidden /> Servicio independiente · Grupo N8nLabs</p><strong>No somos un servicio oficial de HubSpot: lo configuramos a tu medida.</strong></div>
          <p>Podemos migrar datos desde hojas de cálculo, correo u otras aplicaciones, según cada caso, y conectar lo que ya utilizas para que no tengas que escribir todo dos veces.</p>
        </div>
      </Reveal>
    </section>
  );
}

/* ───────── dos bloques grandes con su panel ───────── */
const CONTACTOS: Barra[] = [
  { l: "Ene", v: 30 }, { l: "Feb", v: 55, r: true }, { l: "Mar", v: 45 }, { l: "Abr", v: 23 }, { l: "May", v: 10 }, { l: "Jun", v: 5 },
];
const SEGUIMIENTO: Barra[] = [
  { l: "", v: 22, c: "n" }, { l: "", v: 34, c: "n" }, { l: "", v: 36, c: "n" }, { l: "", v: 20, c: "n" },
  { l: "", v: 26, c: "l" }, { l: "", v: 44, c: "l" }, { l: "", v: 38, c: "l" }, { l: "", v: 52, c: "l" }, { l: "", v: 46, c: "l" }, { l: "", v: 58, c: "l" }, { l: "", v: 40, c: "l" },
  { l: "", v: 36, c: "p" }, { l: "", v: 28, c: "p" }, { l: "", v: 22, c: "p" }, { l: "", v: 30, c: "p" },
];
function Mitad({ inverso = false, etiqueta, children, p, panel }: { inverso?: boolean; etiqueta: string; children: ReactNode; p: string; panel: ReactNode }) {
  return (
    <div className={`fx-mitad ${inverso ? "inverso" : ""}`}>
      <Reveal y={36} blur className="fx-mitad-texto">
        <p className="fx-pildora clara"><i />{etiqueta}</p>
        <h2 className="fx-h2 izq">{children}</h2>
        <p>{p}</p>
        <Link href="/#cita" className="fx-btn fx-verde">Agendar cita <ArrowUpRight size={16} aria-hidden /></Link>
      </Reveal>
      <Reveal y={46} blur delay={0.1} className="fx-mitad-panel"><div className="fx-marco">{panel}</div></Reveal>
    </div>
  );
}
export function Mitades() {
  return (
    <section className="fx-seccion fx-mitades">
      <Mitad
        etiqueta="Contactos y empresas"
        p="Reúne en una sola ficha los datos, los correos y las conversaciones de cada cliente, sin buscar entre hojas de cálculo ni chats."
        panel={
          <div className="fx-tarjeta ancha">
            <small>Contactos nuevos por mes, en % del total <mark>Ejemplo</mark></small>
            <strong className="grande">Cuándo llegan tus contactos</strong>
            <Barras datos={CONTACTOS} alto={132} pct />
          </div>
        }
      >
        Ordena <em>tus contactos y empresas</em> en un solo lugar.
      </Mitad>
      <Mitad
        inverso
        etiqueta="Seguimiento comercial"
        p="Cada oportunidad con su etapa, su responsable y su siguiente paso. Así nadie se queda sin respuesta y el equipo sabe qué toca hoy."
        panel={
          <div className="fx-panel2">
            <div className="fx-tarjeta flota">
              <p className="fx-cab-t"><span className="fx-icono sm"><Filter size={14} /></span> Seguimiento <mark>+12,7 %</mark></p>
              <p className="fx-peq-t">Negocios del mes</p>
              <i className="fx-ticks" />
            </div>
            <div className="fx-tarjeta">
              <div className="fx-dos">
                <p><b className="lima"><Plus size={12} /></b><small>Este año</small><strong>312</strong></p>
                <p><b><ArrowUpRight size={12} /></b><small>El año pasado</small><strong>278 <mark>-10 %</mark></strong></p>
              </div>
              <Barras datos={SEGUIMIENTO} alto={96} />
              <small className="fx-nota">Datos de ejemplo</small>
            </div>
          </div>
        }
      >
        Sigue cada <em>oportunidad hasta cerrarla.</em>
      </Mitad>
    </section>
  );
}

/* ───────── formas de empezar (sin precios) ───────── */
const PLANES = [
  { n: "Puesta en marcha", d: "Para empresas que empiezan con un CRM y quieren hacerlo bien desde el primer día.", ok: ["Estudio de tu proceso comercial", "Campos, etapas y permisos", "Importación inicial de contactos", "Formación al equipo"] },
  { n: "Revisión de tu HubSpot", d: "Para quien ya tiene HubSpot pero casi no lo usa o lo tiene desordenado.", ok: ["Revisión de la configuración actual", "Orden y limpieza de datos", "Automatizaciones según tu plan", "Sesión de formación y dudas"], pop: true },
  { n: "Migración y conexión", d: "Para pasar tus datos desde Excel u otras herramientas y conectar lo que ya usas.", ok: ["Preparación de hojas de cálculo", "Revisión de formatos y duplicados", "Conexión de formularios y correo", "Comprobación de los recorridos"] },
];
export function Planes() {
  return (
    <section id="empezar" className="fx-seccion">
      <Titulo etiqueta="Cómo empezar" sub="Cada empresa es distinta, así que preparamos el presupuesto después de conocer cómo trabajas.">
        Elige <em>por dónde empezar</em>
      </Titulo>
      <ul className="fx-planes">
        {PLANES.map((p, i) => (
          <Reveal as="li" key={p.n} y={34} blur delay={i * 0.1}>
            <article className={`fx-plan ${p.pop ? "pop" : ""}`}>
              <p className="fx-plan-cab"><Layers size={15} aria-hidden /> {p.n}</p>
              <p className="fx-precio"><b>A medida</b> <small>según tu caso</small></p>
              <p className="fx-plan-d">{p.d}</p>
              <Link href="/#contacto" className={`fx-btn ${p.pop ? "fx-lima" : "fx-linea"} fx-ancho`}>Pedir presupuesto <ArrowUpRight size={15} aria-hidden /></Link>
              <div className="fx-plan-lista"><h4>Qué incluye</h4><ul>{p.ok.map((x) => <li key={x}>{x}</li>)}</ul></div>
            </article>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

/* ───────── integraciones en forma de red ───────── */
const IZQ_INT = ["gmail", "whatsapp", "excel"], DER_INT = ["outlook", "slack", "stripe"];
const IZQ_EXT = ["sheets", "calendar", "zoom"], DER_EXT = ["n8n", "mailchimp", "wordpress"];
const FILAS = [22, 50, 78];
export function Integracion() {
  return (
    <section id="integraciones" className="fx-integra">
      <div className="fx-seccion">
        <Titulo etiqueta="Integraciones" sub="Conectamos HubSpot con las herramientas que ya usa tu equipo para que la información llegue sola y esté en un único sitio.">
          Se conecta con <em>las herramientas que ya usas</em>
        </Titulo>
        <Reveal y={40} blur>
          <div className="fx-red">
            <svg viewBox="0 0 1000 420" preserveAspectRatio="none" aria-hidden>
              {FILAS.map((f, i) => (
                <g key={f}>
                  <path d={`M 90 ${f * 4.2} H 270 M 270 ${f * 4.2} C 360 ${f * 4.2} 380 210 450 210`} />
                  <path d={`M 910 ${f * 4.2} H 730 M 730 ${f * 4.2} C 640 ${f * 4.2} 620 210 550 210`} />
                  <path className="pulso" style={{ animationDelay: `${i * -0.8}s` }} d={`M 270 ${f * 4.2} C 360 ${f * 4.2} 380 210 450 210`} />
                  <path className="pulso" style={{ animationDelay: `${i * -1.1 - 0.4}s` }} d={`M 730 ${f * 4.2} C 640 ${f * 4.2} 620 210 550 210`} />
                </g>
              ))}
            </svg>
            {FILAS.map((f, i) => (
              <div key={f}>
                <span className="n ext" style={{ left: "9%", top: `${f}%` }}><img src={`/herramientas/${IZQ_EXT[i]}.png`} alt="" width={20} height={20} /></span>
                <span className="n" style={{ left: "27%", top: `${f}%` }}><img src={`/herramientas/${IZQ_INT[i]}.png`} alt={IZQ_INT[i]} width={28} height={28} /></span>
                <span className="n" style={{ left: "73%", top: `${f}%` }}><img src={`/herramientas/${DER_INT[i]}.png`} alt={DER_INT[i]} width={28} height={28} /></span>
                <span className="n ext" style={{ left: "91%", top: `${f}%` }}><img src={`/herramientas/${DER_EXT[i]}.png`} alt="" width={20} height={20} /></span>
              </div>
            ))}
            <span className="centro" style={{ left: "50%", top: "50%" }}><Logo size={46} /></span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────── situaciones habituales ───────── */
const CASOS = [
  { Icono: FileSpreadsheet, q: "Los clientes están en Excel, en el correo y en el móvil.", d: "Reunimos todo en HubSpot, con los datos revisados y sin duplicados.", e: "Migración de datos" },
  { Icono: Repeat2, q: "Nadie sabe en qué punto está cada oportunidad.", d: "Definimos las etapas del embudo y quién se encarga de cada paso.", e: "Seguimiento comercial" },
  { Icono: Clock, q: "Se pierden contactos porque nadie responde a tiempo.", d: "Preparamos avisos y tareas automáticas según tu plan de HubSpot.", e: "Automatización" },
  { Icono: Plug, q: "Rellenamos lo mismo en tres herramientas distintas.", d: "Conectamos formularios, correo y otras aplicaciones para escribir una sola vez.", e: "Integraciones" },
  { Icono: Eye, q: "Tenemos HubSpot, pero casi nadie lo usa.", d: "Revisamos la configuración y formamos al equipo con su propio proceso.", e: "Revisión y formación" },
  { Icono: FolderCheck, q: "No tenemos ni idea de cómo va ventas este mes.", d: "Montamos paneles e informes sencillos con los datos que ya registráis.", e: "Informes" },
];
export function Casos() {
  return (
    <section className="fx-seccion">
      <Titulo etiqueta="Situaciones habituales" sub="Algunas de las cosas que nos cuentan las pymes antes de empezar, y lo que hacemos para resolverlas.">
        No basta con tener un CRM, <em>hay que usarlo.</em>
      </Titulo>
      <ul className="fx-casos">
        {CASOS.map(({ Icono, q, d, e }, i) => (
          <Reveal as="li" key={q} y={30} blur delay={(i % 3) * 0.08}>
            <article className="fx-caso">
              <p className="fx-caso-q">«{q}»</p>
              <p>{d}</p>
              <footer><span className="fx-icono sm"><Icono size={15} aria-hidden /></span>{e}</footer>
            </article>
          </Reveal>
        ))}
      </ul>
      <Reveal y={20} blur><div className="fx-centro"><Link href="/#contacto" className="fx-btn fx-lima">Cuéntanos tu caso <ArrowUpRight size={16} aria-hidden /></Link></div></Reveal>
    </section>
  );
}

/* ───────── sobre nosotros y empresas del grupo ───────── */
const GRUPO: [string, string][] = [
  ["kelatos", "Kelatos"], ["surfacelabs", "SurfaceLabs"], ["delltech", "DellTech"], ["gamefix", "GameFix"], ["startmonitor", "StartMonitor"], ["alquilerordenadoresmadrid", "Alquiler Ordenadores Madrid"], ["videoconvert", "VideoConvert"],
];
export function Sobre() {
  return (
    <section id="nosotros" className="fx-seccion">
      <Reveal y={36} blur>
        <div className="fx-sobre">
          <div>
            <p className="fx-pildora clara"><i /><Blocks size={13} aria-hidden /> Sobre CrmActiva</p>
            <h2 className="fx-h2 izq">Implementación de CRM para pymes: <em>una visión más clara de tus clientes.</em></h2>
          </div>
          <div className="fx-sobre-texto">
            <p>En CrmActiva ayudamos a pequeñas y medianas empresas a organizar su actividad comercial mediante la implementación y configuración de HubSpot CRM. Adaptamos el sistema a la forma de trabajar de cada equipo y definimos qué información necesita registrar.</p>
            <p>Podemos preparar migraciones de contactos y empresas, configurar las etapas del embudo de ventas e integrar formularios o herramientas que ya utilizas. También diseñamos automatizaciones según las posibilidades de la suscripción contratada y acompañamos al equipo en el uso diario del CRM.</p>
            <p>Trabajamos desde Madrid con empresas de toda España. Si tu información está repartida entre correos, hojas de cálculo y distintas aplicaciones, podemos estudiar contigo cómo centralizarla y establecer un seguimiento comercial más organizado.</p>
            <p className="fx-legal">Somos parte del Grupo N8nLabs. Servicio independiente: no afirmamos ser un servicio oficial de HubSpot.</p>
            <a href={MAPA} target="_blank" rel="noopener noreferrer" className="fx-btn fx-linea fx-peq"><MapPin size={15} aria-hidden /> Ver la ficha en Google <ArrowUpRight size={14} aria-hidden /></a>
          </div>
        </div>
      </Reveal>
      <Reveal y={24} blur>
        <p className="fx-grupo-t">Empresas del grupo</p>
        <ul className="fx-grupo">{GRUPO.map(([id, n]) => <li key={id}><img src={`/grupo/${id}.webp`} alt={n} loading="lazy" /></li>)}</ul>
      </Reveal>
    </section>
  );
}

/* ───────── preguntas frecuentes ───────── */
const FAQ = [
  { q: "¿Sois un servicio oficial de HubSpot?", a: "No. CrmActiva es un servicio independiente que configura e implanta HubSpot CRM en pymes." },
  { q: "¿Podéis pasar nuestros contactos desde Excel?", a: "Sí. Preparamos e importamos datos desde hojas de cálculo y otras herramientas, revisando formatos y duplicados antes de cargarlos." },
  { q: "¿Qué se puede automatizar?", a: "Avisos, asignaciones de responsable y acciones recurrentes. Lo que se puede hacer depende de las funciones disponibles en el plan de HubSpot que tengáis contratado." },
  { q: "¿Y si ya tenemos HubSpot pero casi no lo usamos?", a: "Podemos revisar la configuración actual, ordenar los datos y formar al equipo para que lo use en su día a día." },
  { q: "¿Cómo empezamos?", a: "Con una conversación de 30 minutos para conocer qué herramientas utilizáis y qué queréis mejorar en vuestro proceso comercial." },
];
export function Preguntas() {
  return (
    <section id="preguntas" className="fx-seccion">
      <Reveal y={26} blur className="fx-titulo">
        <p className="fx-pildora oscura"><i />Preguntas</p>
        <h2 className="fx-h2">¿Tienes dudas? <br />Estamos para ayudarte</h2>
      </Reveal>
      <div className="fx-faq">
        {FAQ.map((x, i) => (
          <Reveal key={x.q} y={18} blur delay={(i % 2) * 0.06}>
            <details className="fx-pregunta">
              <summary>{x.q}<Plus size={18} aria-hidden /></summary>
              <p>{x.a}</p>
            </details>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ───────── llamada final ───────── */
export function Cierre() {
  return (
    <section className="fx-seccion">
      <Reveal y={46} blur>
        <div className="fx-cierre">
          <div className="fx-brillo i" aria-hidden /><div className="fx-brillo d" aria-hidden />
          <h2 className="fx-h2 claro">Hablemos del CRM <em>que tu empresa necesita</em></h2>
          <p>Una conversación de 30 minutos para contarnos qué herramientas usas y qué quieres mejorar en tu proceso comercial.</p>
          <div className="fx-botones">
            <Link href="/#cita" className="fx-btn fx-lima">Agendar cita <ArrowUpRight size={16} aria-hidden /></Link>
            <a href={WA} target="_blank" rel="noopener noreferrer" className="fx-btn fx-blanco"><MessageCircle size={16} aria-hidden /> WhatsApp</a>
          </div>
          <p className="fx-cierre-datos"><Phone size={14} aria-hidden /> {TELEFONO} · {DIRECCION}</p>
        </div>
      </Reveal>
    </section>
  );
}

