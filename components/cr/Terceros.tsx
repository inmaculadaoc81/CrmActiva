"use client";
// Cosas de terceros que solo se cargan si la persona acepta las cookies: la analítica de Google y el chat de Fátima (n8n), como en la web anterior.
import { useEffect, useRef, useState } from "react";
import { MessageCircle } from "lucide-react";
import { ANALYTICS_ID } from "@/lib/site";

const CLAVE = "crmactiva-cookie-choice";
const WEBHOOK = "https://sswebhookss.affirmatechnology.com/webhook/be1293ae-db62-4ab3-8204-d2ae42505d63/chat";

function leer() { try { return window.localStorage.getItem(CLAVE); } catch { return null; } }

export default function Terceros() {
  const [chatListo, setChatListo] = useState(false);
  const [cargando, setCargando] = useState(false);
  const analitica = useRef(false);
  const chat = useRef<Promise<boolean> | null>(null);

  function activarAnalitica() {
    if (analitica.current) return;
    analitica.current = true;
    const w = window as unknown as { dataLayer?: unknown[]; gtag?: (...a: unknown[]) => void };
    w.dataLayer = w.dataLayer || [];
    w.gtag = function () { // eslint-disable-next-line prefer-rest-params -- gtag necesita el objeto arguments
      w.dataLayer!.push(arguments);
    };
    w.gtag("js", new Date());
    w.gtag("config", ANALYTICS_ID);
    const s = document.createElement("script");
    s.async = true; s.src = `https://www.googletagmanager.com/gtag/js?id=${ANALYTICS_ID}`;
    document.head.appendChild(s);
  }

  function iniciarChat(abrir = false) {
    if (!chat.current) {
      setCargando(true);
      chat.current = (async () => {
        try {
          if (!document.getElementById("n8n-chat-estilo")) {
            const l = document.createElement("link");
            l.id = "n8n-chat-estilo"; l.rel = "stylesheet"; l.href = "https://cdn.jsdelivr.net/npm/@n8n/chat/dist/style.css";
            document.head.appendChild(l);
          }
          const url = "https://cdn.jsdelivr.net/npm/@n8n/chat/dist/chat.bundle.es.js";
          const mod = (await import(/* webpackIgnore: true */ url)) as { createChat: (o: unknown) => void };
          mod.createChat({
            webhookUrl: WEBHOOK, webhookConfig: { method: "POST", headers: {} }, target: "#n8n-chat", mode: "window",
            chatInputKey: "chatInput", chatSessionKey: "sessionId", showWelcomeScreen: true, defaultLanguage: "es",
            initialMessages: ["Hola 👋 Soy Fátima, asistente de CrmActiva. ¿En qué podemos ayudarte con tu CRM?"],
            i18n: { es: { title: "CrmActiva", subtitle: "Asistente virtual", footer: "", getStarted: "INICIAR CONVERSACIÓN", inputPlaceholder: "Escribe tu mensaje..." } },
          });
          setChatListo(true);
          return true;
        } catch { chat.current = null; return false; } finally { setCargando(false); }
      })();
    }
    chat.current.then((ok) => {
      if (ok && abrir) {
        let n = 0;
        const t = setInterval(() => {
          const b = document.querySelector<HTMLElement>("#n8n-chat .chat-window-toggle");
          if (b) { b.click(); clearInterval(t); } else if (++n > 30) clearInterval(t);
        }, 100);
      }
    });
  }

  useEffect(() => {
    const aceptar = () => { activarAnalitica(); iniciarChat(); };
    if (leer() === "accepted") aceptar();
    const f = (e: Event) => { if ((e as CustomEvent).detail?.choice === "accepted") aceptar(); };
    window.addEventListener("crmactiva:cookie-choice", f);
    return () => window.removeEventListener("crmactiva:cookie-choice", f);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- solo al montar
  }, []);

  function abrirChat() {
    // Para hablar con el asistente hace falta aceptar el chat: se guarda como aceptación, igual que en la web anterior.
    if (leer() !== "accepted") {
      try { window.localStorage.setItem(CLAVE, "accepted"); } catch { /* sin almacenamiento */ }
      window.dispatchEvent(new CustomEvent("crmactiva:cookie-choice", { detail: { choice: "accepted" } }));
    }
    iniciarChat(true);
  }

  return (
    <>
      <div id="n8n-chat" />
      {!chatListo && (
        <button type="button" className="fx-chat" onClick={abrirChat} disabled={cargando}>
          <MessageCircle size={17} aria-hidden /> {cargando ? "Abriendo…" : "Habla con Fátima"}
        </button>
      )}
    </>
  );
}
