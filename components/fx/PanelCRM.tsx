"use client";
// Panel del CRM de la portada, con datos de ejemplo pero funcional: pestañas, buscador, alta de contactos, importación simulada,
// negocios que avanzan de etapa, tareas que se marcan, informes por periodo, avisos y modo claro/oscuro.
import { useMemo, useRef, useState } from "react";
import { ArrowRight, Bell, Check, CalendarDays, Info, LayoutGrid, Moon, Plus, Search, Sun, Upload, X } from "lucide-react";
import Logo from "@/components/cr/Logo";
import Barras, { type Barra } from "./Barras";

type Vista = "Resumen" | "Contactos" | "Empresas" | "Negocios" | "Tareas" | "Informes";
const VISTAS: Vista[] = ["Resumen", "Contactos", "Empresas", "Negocios", "Tareas", "Informes"];
const ETAPAS = ["Nuevo", "Contactado", "Propuesta", "Ganado"];
type Contacto = { id: number; n: string; emp: string; origen: string; nuevo?: boolean };
type Negocio = { id: number; n: string; e: number };
type Tarea = { id: number; t: string; cuando: string; ok: boolean };

const CONTACTOS0: Contacto[] = [
  { id: 1, n: "Marta López", emp: "Academia Sol", origen: "Web" },
  { id: 2, n: "Javier Ruiz", emp: "Taller Ruiz", origen: "Llamada" },
  { id: 3, n: "Lucía Marín", emp: "Hotel Brisa", origen: "WhatsApp" },
  { id: 4, n: "Pablo Lago", emp: "Reformas Lago", origen: "Correo" },
  { id: 5, n: "Ana Beltrán", emp: "Clínica Norte", origen: "Web" },
  { id: 6, n: "Sergio Vidal", emp: "Hotel Brisa", origen: "Evento" },
];
const NEGOCIOS0: Negocio[] = [
  { id: 1, n: "Academia Sol", e: 3 }, { id: 2, n: "Reformas Lago", e: 2 }, { id: 3, n: "Hotel Brisa", e: 1 },
  { id: 4, n: "Clínica Norte", e: 0 }, { id: 5, n: "Taller Ruiz", e: 1 },
];
const TAREAS0: Tarea[] = [
  { id: 1, t: "Llamar a Pablo Lago", cuando: "Hoy", ok: false },
  { id: 2, t: "Enviar propuesta a Hotel Brisa", cuando: "Hoy", ok: false },
  { id: 3, t: "Revisar duplicados importados", cuando: "Mañana", ok: false },
  { id: 4, t: "Reunión con Clínica Norte", cuando: "Jueves", ok: false },
];
const IMPORTABLES = [["Nuria Campos", "Gestoría Campos"], ["Íñigo Sanz", "Sanz Logística"], ["Eva Prieto", "Estudio Prieto"]];
const MESES: Barra[] = [
  { l: "Ene", v: 30, c: "n" }, { l: "", v: 44, c: "n" }, { l: "", v: 52, c: "n" }, { l: "Feb", v: 36, c: "n" },
  { l: "", v: 40, c: "l" }, { l: "Mar", v: 62, c: "l" }, { l: "", v: 54, c: "l" }, { l: "Abr", v: 70, c: "l" },
  { l: "", v: 58, c: "l" }, { l: "May", v: 76, c: "l" }, { l: "", v: 50, c: "p" }, { l: "Jun", v: 34, c: "p" }, { l: "", v: 26, c: "p" },
];
const PERIODOS: Record<string, Barra[]> = {
  Semana: ["L", "M", "X", "J", "V", "S", "D"].map((l, i) => ({ l, v: [18, 32, 26, 44, 38, 12, 8][i], c: i === 3 ? "l" : "p", r: i === 3 })),
  Mes: Array.from({ length: 12 }, (_, i) => ({ l: ["E", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"][i], v: [30, 36, 62, 70, 76, 34, 40, 28, 52, 60, 48, 66][i], c: i === 4 ? "l" : "p", r: i === 4 })),
  Año: ["2022", "2023", "2024", "2025", "2026"].map((l, i) => ({ l, v: [120, 190, 260, 340, 420][i], c: i === 4 ? "l" : "p", r: i === 4 })),
};
const iniciales = (n: string) => n.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();

export default function PanelCRM() {
  const [vista, setVista] = useState<Vista>("Resumen");
  const [oscuro, setOscuro] = useState(false);
  const [contactos, setContactos] = useState(CONTACTOS0);
  const [negocios, setNegocios] = useState(NEGOCIOS0);
  const [tareas, setTareas] = useState(TAREAS0);
  const [alta, setAlta] = useState(false);
  const [buscar, setBuscar] = useState(false);
  const [q, setQ] = useState("");
  const [menu, setMenu] = useState<"" | "aviso" | "info">("");
  const [aviso, setAviso] = useState("");
  const [periodo, setPeriodo] = useState("Mes");
  const [movido, setMovido] = useState(0);
  const importados = useRef(0);
  const sig = useRef(100);
  const temporizador = useRef<ReturnType<typeof setTimeout> | null>(null);

  const decir = (t: string) => { setAviso(t); if (temporizador.current) clearTimeout(temporizador.current); temporizador.current = setTimeout(() => setAviso(""), 2800); };
  const ganados = negocios.filter((x) => x.e === 3).length;
  const enCurso = negocios.length - ganados;
  const pendientes = tareas.filter((t) => !t.ok).length;
  const filtrados = useMemo(() => contactos.filter((c) => `${c.n} ${c.emp}`.toLowerCase().includes(q.toLowerCase())), [contactos, q]);
  const empresas = useMemo(() => {
    const m = new Map<string, { n: string; gente: number; e: number }>();
    for (const c of contactos) { const x = m.get(c.emp) ?? { n: c.emp, gente: 0, e: -1 }; x.gente++; m.set(c.emp, x); }
    for (const n of negocios) { const x = m.get(n.n); if (x) x.e = n.e; }
    return [...m.values()];
  }, [contactos, negocios]);

  function nuevoContacto(n: string, emp: string, origen: string) {
    const id = sig.current++;
    setContactos((l) => [{ id, n, emp, origen, nuevo: true }, ...l]);
    setNegocios((l) => (l.some((x) => x.n === emp) ? l : [{ id, n: emp, e: 0 }, ...l]));
    setTareas((l) => [{ id, t: `Primera llamada a ${n}`, cuando: "Hoy", ok: false }, ...l]);
  }
  function enviarAlta(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const n = String(f.get("n") || "").trim().slice(0, 40), emp = String(f.get("emp") || "").trim().slice(0, 40) || "Sin empresa";
    if (!n) return;
    nuevoContacto(n, emp, "Panel");
    setAlta(false); setVista("Contactos"); setQ(""); setBuscar(false);
    decir(`Contacto «${n}» añadido, con su negocio y su primera tarea.`);
  }
  function importar() {
    if (importados.current >= IMPORTABLES.length) { decir("Ya se importó todo el archivo de ejemplo. Los duplicados se omiten."); return; }
    const lote = IMPORTABLES.slice(importados.current);
    importados.current = IMPORTABLES.length;
    lote.forEach(([n, emp]) => nuevoContacto(n, emp, "Excel"));
    setVista("Contactos"); setQ("");
    decir(`Importados ${lote.length} contactos de clientes.xlsx (1 duplicado omitido).`);
  }
  function avanzar(id: number) {
    setNegocios((l) => l.map((x) => (x.id === id && x.e < 3 ? { ...x, e: x.e + 1 } : x)));
    setMovido(id);
    const n = negocios.find((x) => x.id === id);
    if (n && n.e === 2) decir(`¡${n.n} pasa a Ganado!`);
  }
  const ir = (v: Vista) => { setVista(v); setMenu(""); setAlta(false); };
  const avisos = tareas.filter((t) => !t.ok && t.cuando === "Hoy");

  return (
    <div className={`fx-panel ${oscuro ? "osc" : ""}`} aria-label="Ejemplo interactivo de un CRM bien configurado">
      <div className="fx-panel-top">
        <span className="fx-panel-marca"><Logo size={22} claro={!oscuro} /> CrmActiva</span>
        <nav role="tablist" aria-label="Secciones del CRM de ejemplo">
          {VISTAS.map((v) => <button key={v} type="button" role="tab" aria-selected={vista === v} className={vista === v ? "on" : ""} onClick={() => ir(v)}>{v}</button>)}
        </nav>
        <div className="fx-panel-iconos">
          {buscar && <input autoFocus value={q} onChange={(e) => { setQ(e.target.value); setVista("Contactos"); }} placeholder="Buscar contacto…" aria-label="Buscar contacto" />}
          <button type="button" aria-label="Buscar" className="ib" onClick={() => { setBuscar((v) => !v); setMenu(""); }}><Search size={15} /></button>
          <button type="button" aria-label="Avisos" className="ib" onClick={() => setMenu(menu === "aviso" ? "" : "aviso")}><Bell size={15} />{avisos.length > 0 && <u className="punto">{avisos.length}</u>}</button>
          <button type="button" aria-label="Ayuda" className="ib" onClick={() => setMenu(menu === "info" ? "" : "info")}><Info size={15} /></button>
          <span className="yo"><u>EQ</u><em>Tu equipo<small>equipo@tuempresa.com</small></em></span>
          {menu && (
            <div className="fx-pop" role="status">
              {menu === "info"
                ? <p>Todo lo que ves aquí es un ejemplo con datos inventados. <b>Pruébalo:</b> añade un contacto, mueve un negocio de etapa o marca una tarea.</p>
                : avisos.length ? <><b>Tienes {avisos.length} tarea{avisos.length > 1 ? "s" : ""} para hoy</b>{avisos.map((t) => <p key={t.id}>• {t.t}</p>)}</> : <p>No tienes tareas pendientes para hoy. 🎉</p>}
            </div>
          )}
        </div>
      </div>

      <div className="fx-panel-cuerpo">
        <aside>
          <button type="button" aria-label="Modo claro" className={!oscuro ? "on" : ""} onClick={() => setOscuro(false)}><Sun size={15} /></button>
          <button type="button" aria-label="Modo oscuro" className={oscuro ? "on" : ""} onClick={() => setOscuro(true)}><Moon size={15} /></button>
          <button type="button" aria-label="Resumen" className={vista === "Resumen" ? "on" : ""} onClick={() => ir("Resumen")}><LayoutGrid size={15} /></button>
          <button type="button" aria-label="Tareas" className={vista === "Tareas" ? "on" : ""} onClick={() => ir("Tareas")}><CalendarDays size={15} /></button>
        </aside>
        <div className="fx-vista">
          <div className="fx-vista-cab">
            <div>
              <h3>{vista === "Resumen" ? "Buenos días, equipo" : vista}</h3>
              <p>{vista === "Resumen" ? "Así se ve la actividad comercial de un vistazo." : "Datos de ejemplo: puedes tocar todo."} <mark>Datos de ejemplo</mark></p>
            </div>
            {(vista === "Contactos" || vista === "Empresas") && <button type="button" className="fx-pb" onClick={() => setAlta(true)}><Plus size={14} /> Añadir contacto</button>}
          </div>

          {alta && (
            <form className="fx-alta" onSubmit={enviarAlta}>
              <input name="n" placeholder="Nombre y apellidos" required maxLength={40} autoFocus aria-label="Nombre" />
              <input name="emp" placeholder="Empresa" maxLength={40} aria-label="Empresa" />
              <button type="submit" className="fx-pb"><Check size={14} /> Guardar</button>
              <button type="button" className="fx-pb gris" onClick={() => setAlta(false)} aria-label="Cancelar"><X size={14} /></button>
            </form>
          )}

          {vista === "Resumen" && (
            <div className="fx-panel-rejilla">
              <div className="fx-tarjeta">
                <small>Contactos en el CRM</small>
                <strong>{contactos.length}</strong>
                <span className="fx-chip">↑ {contactos.length - CONTACTOS0.length} nuevos en esta sesión</span>
                <div className="fx-panel-botones">
                  <button type="button" className="fx-pb" onClick={() => { setVista("Contactos"); setAlta(true); }}><Plus size={14} /> Añadir contacto</button>
                  <button type="button" className="fx-pb gris" onClick={importar}><Upload size={14} /> Importar</button>
                </div>
              </div>
              <div className="fx-minis">
                <button type="button" className="verde" onClick={() => ir("Negocios")}><small>Negocios ganados</small><strong>{ganados}</strong><span>Ver negocios →</span></button>
                <button type="button" onClick={() => ir("Negocios")}><small>En curso</small><strong>{enCurso}</strong><span>mueve uno de etapa</span></button>
                <button type="button" onClick={() => ir("Tareas")}><small>Tareas pendientes</small><strong>{pendientes}</strong><span>{avisos.length} para hoy</span></button>
                <button type="button" onClick={() => ir("Empresas")}><small>Empresas</small><strong>{empresas.length}</strong><span>con contactos</span></button>
              </div>
              <div className="fx-tarjeta">
                <small>Negocios por mes</small>
                <p className="fx-leyenda"><i className="l" />Ganados <i className="n" />Perdidos</p>
                <Barras datos={MESES} alto={92} />
              </div>
            </div>
          )}

          {vista === "Contactos" && (
            <ul className="fx-lista">
              {filtrados.length === 0 && <li className="vacio">Ningún contacto coincide con «{q}».</li>}
              {filtrados.map((c) => (
                <li key={c.id} className={c.nuevo ? "nuevo" : ""}>
                  <u>{iniciales(c.n)}</u><span><b>{c.n}</b><small>{c.emp}</small></span><i>{c.origen}</i>
                </li>
              ))}
            </ul>
          )}

          {vista === "Empresas" && (
            <ul className="fx-emp">
              {empresas.map((e) => (
                <li key={e.n}><b>{e.n}</b><small>{e.gente} contacto{e.gente > 1 ? "s" : ""}</small><i className={e.e === 3 ? "ok" : ""}>{e.e < 0 ? "Sin negocio" : ETAPAS[e.e]}</i></li>
              ))}
            </ul>
          )}

          {vista === "Negocios" && (
            <div className="fx-kanban">
              {ETAPAS.map((et, i) => (
                <div key={et} className={i === 3 ? "ganado" : ""}>
                  <p><span>{et}</span><b>{negocios.filter((x) => x.e === i).length}</b></p>
                  {negocios.filter((x) => x.e === i).map((x) => (
                    <div key={x.id} className={`fx-card ${movido === x.id ? "mov" : ""}`}>
                      <span>{x.n}</span>
                      {i < 3 && <button type="button" onClick={() => avanzar(x.id)} aria-label={`Pasar ${x.n} a ${ETAPAS[i + 1]}`}><ArrowRight size={13} /></button>}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          )}

          {vista === "Tareas" && (
            <ul className="fx-tareas">
              {tareas.map((t) => (
                <li key={t.id} className={t.ok ? "hecha" : ""}>
                  <button type="button" role="checkbox" aria-checked={t.ok} onClick={() => setTareas((l) => l.map((x) => (x.id === t.id ? { ...x, ok: !x.ok } : x)))}>{t.ok && <Check size={12} />}</button>
                  <span>{t.t}</span><small>{t.cuando}</small>
                </li>
              ))}
            </ul>
          )}

          {vista === "Informes" && (
            <div className="fx-tarjeta fx-informe">
              <div className="fx-seg" role="group" aria-label="Periodo">
                {Object.keys(PERIODOS).map((p) => <button key={p} type="button" className={periodo === p ? "on" : ""} onClick={() => setPeriodo(p)}>{p}</button>)}
              </div>
              <small>Negocios cerrados por {periodo === "Año" ? "año" : periodo === "Mes" ? "mes" : "día"}</small>
              <Barras key={periodo} datos={PERIODOS[periodo]} alto={110} />
            </div>
          )}
        </div>
      </div>
      {aviso && <p className="fx-toast" role="status">{aviso}</p>}
    </div>
  );
}
