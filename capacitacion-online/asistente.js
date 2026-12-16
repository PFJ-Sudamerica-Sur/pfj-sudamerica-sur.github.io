// Chat de preguntas PFJ. Se agrega con <script src="asistente.js" defer></script>.
(function () {
  const fuente = document.createElement("link");
  fuente.rel = "stylesheet";
  fuente.href = "https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800&display=swap";
  document.head.append(fuente);
  const estilo = document.createElement("style");
  estilo.textContent = "/* Chat de preguntas PFJ. Usa los colores de estilos.css si est\u00e1n; si no, estos. */\n:root { --asis-fuente: \"Nunito\", \"Segoe UI\", system-ui, -apple-system, sans-serif; }\n.asis-boton {\n  position: fixed; right: 18px; bottom: 18px; z-index: 50;\n  display: flex; align-items: center; gap: 10px;\n  padding: 10px 18px 10px 10px; border: 0; border-radius: 999px;\n  background: var(--pfj-azul, #0b4f77); color: #fff; cursor: pointer;\n  font: 700 16px var(--asis-fuente); letter-spacing: .1px;\n  box-shadow: 0 6px 20px rgba(0, 0, 0, .18);\n}\n.asis-boton:hover { background: var(--poster, #00627f); }\n.asis-boton__icono {\n  display: grid; place-items: center; width: 30px; height: 30px; border-radius: 50%;\n  background: var(--pfj-amarillo, #f9c80e); color: var(--pfj-azul, #0b4f77); font-weight: 700;\n}\n\n.asis-panel {\n  position: fixed; right: 18px; bottom: 18px; z-index: 51;\n  width: min(390px, calc(100vw - 24px)); height: min(600px, calc(100vh - 36px));\n  display: flex; flex-direction: column;\n  background: #fff; border-radius: 20px; overflow: hidden;\n  box-shadow: 0 12px 40px rgba(0, 0, 0, .22);\n  font: 400 16px/1.55 var(--asis-fuente); color: var(--texto, #333);\n}\n@media (max-width: 520px) {\n  .asis-panel { right: 0; bottom: 0; width: 100vw; height: 100dvh; border-radius: 0; }\n}\n\n.asis-cab {\n  display: flex; align-items: flex-start; justify-content: space-between; gap: 12px;\n  padding: 14px 16px; background: var(--pfj-azul, #0b4f77); color: #fff;\n}\n.asis-cab strong { display: block; font-size: 18px; font-weight: 800; }\n.asis-cab span { display: block; font-size: 13px; opacity: .85; }\n.asis-cerrar {\n  border: 0; background: none; color: #fff; font-size: 28px; line-height: 1; cursor: pointer; padding: 0 4px;\n}\n\n.asis-mensajes { flex: 1; overflow-y: auto; padding: 14px; background: #f5f8fa; }\n.asis-msg { max-width: 88%; margin: 0 0 10px; padding: 10px 14px; border-radius: 16px; }\n.asis-msg p { margin: 0 0 6px; }\n.asis-msg p:last-child { margin-bottom: 0; }\n.asis-msg ul { margin: 4px 0 6px; padding-left: 20px; }\n.asis-msg--asistente { background: #fff; border: 1px solid #e8ecef; border-bottom-left-radius: 6px; }\n.asis-msg--usuario { margin-left: auto; border-bottom-right-radius: 6px; background: var(--pfj-celeste, #1a9cc2); color: #fff; }\n.asis-msg--espera { display: flex; align-items: center; gap: 8px; width: fit-content; color: var(--gris-medio, #6b7477); }\n.asis-puntos { display: inline-flex; gap: 4px; }\n.asis-puntos i { width: 7px; height: 7px; border-radius: 50%; background: var(--pfj-celeste, #1a9cc2); animation: asis-punto 1.2s infinite ease-in-out; }\n.asis-puntos i:nth-child(2) { animation-delay: .2s; }\n.asis-puntos i:nth-child(3) { animation-delay: .4s; }\n@keyframes asis-punto { 0%, 60%, 100% { transform: none; opacity: .35; } 30% { transform: translateY(-4px); opacity: 1; } }\n@media (prefers-reduced-motion: reduce) { .asis-puntos i { animation: none; opacity: .7; } }\n.asis-msg .asis-respaldo { margin-top: 8px; padding-top: 7px; border-top: 1px solid #e8ecef; font-size: 13px; line-height: 1.45; color: var(--gris-medio, #6b7477); }\n.asis-msg--asistente a { color: var(--pfj-azul, #0b4f77); text-decoration: underline; }\n.asis-msg--error { border-color: #e7b3b3; background: #fdf1f1; }\n.asis-msg--reintentar { cursor: pointer; text-decoration: underline; }\n\n.asis-sugerencias { display: flex; flex-wrap: wrap; gap: 6px; padding: 0 14px; background: #f5f8fa; }\n.asis-sugerencias:not(:empty) { padding-bottom: 10px; }\n.asis-sugerencias button {\n  border: 1px solid var(--pfj-celeste, #1a9cc2); background: #fff; color: var(--pfj-azul, #0b4f77);\n  border-radius: 999px; padding: 5px 11px; font: 400 14px var(--asis-fuente); cursor: pointer;\n}\n\n.asis-form { display: flex; gap: 8px; padding: 10px 12px; border-top: 1px solid #e3e3e3; }\n.asis-form textarea {\n  flex: 1; resize: none; border: 1px solid var(--linea, #a2aaad); border-radius: 14px;\n  padding: 10px 13px; font: 400 16px var(--asis-fuente); max-height: 120px;\n}\n.asis-form button {\n  width: 46px; border: 0; border-radius: 14px; background: var(--pfj-azul, #0b4f77); color: #fff;\n  font-size: 18px; cursor: pointer;\n}\n.asis-form button:disabled { opacity: .5; cursor: default; }\n.asis-aviso { margin: 0; padding: 0 14px 10px; font-size: 12px; color: var(--gris-medio, #6b7477); }\n\n.asis-panel[hidden], .asis-boton[hidden] { display: none; }\n";
  document.head.append(estilo);
})();
(function () {
  // Dirección del intermediario en Google Apps Script. Se cambia una sola vez, cuando esté creado.
  const ENDPOINT = window.PFJ_ASISTENTE_URL || "https://script.google.com/macros/s/AKfycbxOc4UGW7IDv5peS0yG_KOwPA9ido1Q3kqkQ7SSbLhGZhELhwP9ZM7CES3Dls3qg3rJfQ/exec";
  const CLAVE_GUARDADO = "pfj-asistente-historial";

  const historial = JSON.parse(sessionStorage.getItem(CLAVE_GUARDADO) || "[]");

  const boton = document.createElement("button");
  boton.className = "asis-boton";
  boton.type = "button";
  boton.setAttribute("aria-expanded", "false");
  boton.innerHTML = '<span class="asis-boton__icono" aria-hidden="true">?</span><span>Preguntas PFJ</span>';

  const panel = document.createElement("section");
  panel.className = "asis-panel";
  panel.hidden = true;
  panel.setAttribute("aria-label", "Preguntas PFJ");
  panel.innerHTML = `
    <header class="asis-cab">
      <div>
        <strong>Preguntas PFJ</strong>
        <span>Responde con los manuales, guías y acuerdos del Área</span>
      </div>
      <button type="button" class="asis-cerrar" aria-label="Cerrar">×</button>
    </header>
    <div class="asis-mensajes" aria-live="polite"></div>
    <div class="asis-sugerencias"></div>
    <form class="asis-form">
      <textarea rows="1" maxlength="800" placeholder="Escribe tu pregunta" aria-label="Tu pregunta"></textarea>
      <button type="submit" aria-label="Enviar">➤</button>
    </form>
    <p class="asis-aviso">No escribas datos personales ni de jóvenes. Las respuestas pueden tener errores: ante la duda, confirma con tu coordinador auxiliar.</p>`;

  document.body.append(boton, panel);

  const lista = panel.querySelector(".asis-mensajes");
  const form = panel.querySelector(".asis-form");
  const area = form.querySelector("textarea");
  const enviar = form.querySelector("button");
  const sugerencias = panel.querySelector(".asis-sugerencias");

  const EJEMPLOS = [
    "Falté a una capacitación, ¿qué hago?",
    "¿Los jóvenes pueden ir solos al baño?",
    "¿Cuándo se hacen los recuentos?",
  ];

  function escapar(t) {
    return t.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  // Respaldo al final de la respuesta: solo estos tres documentos, con su enlace y página.
  const DOCUMENTOS = [
    [/^manual para el personal/i, "Manual para el Personal", "175j0fmH5q1y8ZRqllzSEOQrHGfKh7vSK"],
    [/^manual (para el|del) participante/i, "Manual para el Participante", "1Y081ozQ72kIFhHE1CuymOvgizHWzvpqD"],
    [/^gu[ií]a de aplicaci[oó]n/i, "Guía de Aplicación del Área SAS", "1RaNx11VzeKn9syxfIcDFV1O0mD9TjqjN"],
  ];
  const ES_RESPALDO = /^[\s*_(-]*(respaldo|fuentes?)\b[*_\s]*:/i;
  const CITA = /(manual para el personal|manual (?:para el|del) participante|gu[ií]a de aplicaci[oó]n)[^;\d]*?(?:2027[^;\d]*?)?p[áa]g(?:s|inas?)?\.?\s*(\d+(?:\s*(?:-|–|,|y|a)\s*\d+)*)/gi;

  function respaldo(linea) {
    const citas = [...linea.matchAll(CITA)];
    const enlaces = DOCUMENTOS.map(([patron, titulo, id]) => {
      const paginas = [...new Set(citas.filter(c => patron.test(c[1])).map(c => c[2].trim()))].join(", ");
      if (!paginas) return "";
      return `<a href="https://drive.google.com/file/d/${id}/view" target="_blank" rel="noopener">${titulo}, ${/\D/.test(paginas) ? "págs." : "pág."} ${paginas}</a>`;
    }).filter(Boolean);
    return enlaces.length ? `<p class="asis-respaldo">Respaldo: ${enlaces.join(" · ")}</p>` : "";
  }

  // Formato simple: negritas, viñetas, párrafos y respaldo.
  function formatear(t) {
    const lineas = escapar(t).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/\[([^\]\n]+)\]\((https:\/\/[^\s()<>]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>').split("\n");
    let html = "", enLista = false, citas = "";
    for (const l of lineas) {
      if (ES_RESPALDO.test(l.replace(/<\/?strong>/g, ""))) { citas += " ; " + l; continue; }
      const v = l.match(/^\s*[-*•]\s+(.*)/);
      if (v) { if (!enLista) { html += "<ul>"; enLista = true; } html += `<li>${v[1]}</li>`; continue; }
      if (enLista) { html += "</ul>"; enLista = false; }
      if (l.trim()) html += `<p>${l}</p>`;
    }
    return html + (enLista ? "</ul>" : "") + respaldo(citas);
  }

  function pintar(rol, texto, extraClase) {
    const div = document.createElement("div");
    div.className = `asis-msg asis-msg--${rol}` + (extraClase ? " " + extraClase : "");
    div.innerHTML = rol === "asistente" ? formatear(texto) : `<p>${escapar(texto)}</p>`;
    lista.append(div);
    lista.scrollTop = lista.scrollHeight;
    return div;
  }

  function inicio() {
    lista.innerHTML = "";
    pintar("asistente", "Hola. Pregúntame lo que necesites sobre PFJ 2027: capacitaciones, roles, horario, salud, check-in y más.");
    historial.forEach(m => pintar(m.rol, m.texto));
    sugerencias.innerHTML = "";
    if (!historial.length) {
      EJEMPLOS.forEach(e => {
        const b = document.createElement("button");
        b.type = "button"; b.textContent = e;
        b.addEventListener("click", () => preguntar(e));
        sugerencias.append(b);
      });
    }
  }

  // Pregunta pendiente: si el celular corta la conexión al salir de la página
  // (por ejemplo, al ir a WhatsApp), se vuelve a preguntar sola al volver.
  const CLAVE_PENDIENTE = "pfj-asistente-pendiente";
  const MAX_REINTENTOS = 2;
  let ocupado = false, estuvoOculta = false, avisoCorte = null;

  document.addEventListener("visibilitychange", () => { if (document.hidden) estuvoOculta = true; });

  function guardar() {
    sessionStorage.setItem(CLAVE_GUARDADO, JSON.stringify(historial.slice(-20)));
  }

  function hayPendiente() {
    const ultimo = historial[historial.length - 1];
    return sessionStorage.getItem(CLAVE_PENDIENTE) === "1" && !!ultimo && ultimo.rol === "usuario";
  }

  function terminarPendiente() {
    sessionStorage.removeItem(CLAVE_PENDIENTE);
    guardar();
  }

  function esperarVisible() {
    return new Promise(listo => {
      if (!document.hidden) return listo();
      const alVolver = () => {
        if (document.hidden) return;
        document.removeEventListener("visibilitychange", alVolver);
        listo();
      };
      document.addEventListener("visibilitychange", alVolver);
    });
  }

  function quitarAvisoCorte() {
    if (avisoCorte) { avisoCorte.remove(); avisoCorte = null; }
  }

  function preguntar(texto) {
    texto = texto.trim();
    if (!texto || ocupado) return;
    sugerencias.innerHTML = "";
    quitarAvisoCorte();
    // Si quedó una pregunta sin respuesta por un corte, la reemplaza la nueva.
    if (hayPendiente()) historial.pop();
    historial.push({ rol: "usuario", texto });
    sessionStorage.setItem(CLAVE_PENDIENTE, "1");
    guardar();
    pintar("usuario", texto);
    area.value = ""; ajustar();
    consultar();
  }

  async function consultar() {
    ocupado = true;
    enviar.disabled = true;
    const espera = pintar("asistente", "", "asis-msg--espera");
    espera.innerHTML = '<span>Escribiendo</span><span class="asis-puntos" aria-hidden="true"><i></i><i></i><i></i></span>';
    lista.scrollTop = lista.scrollHeight;
    let r = null, datos = {};
    for (let intento = 0; ; intento++) {
      estuvoOculta = document.hidden;
      try {
        r = await fetch(ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" }, // evita la consulta previa de CORS con Apps Script
          body: JSON.stringify({ mensajes: historial.slice(-8) }),
        });
        datos = await r.json().catch(() => ({}));
        break;
      } catch {
        r = null;
        // Se cortó mientras la página estaba escondida: espera a que vuelva y pregunta de nuevo.
        if ((estuvoOculta || document.hidden) && intento < MAX_REINTENTOS) {
          await esperarVisible();
          continue;
        }
        break;
      }
    }
    espera.remove();
    if (!r) {
      // Corte con la página a la vista: la pregunta sigue guardada y se puede reintentar.
      avisoCorte = pintar("asistente", "Se cortó la conexión. Toca aquí para intentar de nuevo.", "asis-msg--error asis-msg--reintentar");
      avisoCorte.setAttribute("role", "button");
      avisoCorte.tabIndex = 0;
      const reintentar = () => { quitarAvisoCorte(); consultar(); };
      avisoCorte.addEventListener("click", reintentar);
      avisoCorte.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); reintentar(); } });
    } else if (!r.ok || !datos.respuesta) {
      historial.pop();
      terminarPendiente();
      pintar("asistente", datos.error || "No pude responder ahora. Intenta en un rato.", "asis-msg--error");
    } else {
      historial.push({ rol: "asistente", texto: datos.respuesta });
      terminarPendiente();
      pintar("asistente", datos.respuesta);
    }
    ocupado = false;
    enviar.disabled = false;
    area.focus();
  }

  function ajustar() {
    area.style.height = "auto";
    area.style.height = Math.min(area.scrollHeight, 120) + "px";
  }

  // En el celular, el chat ocupa justo lo que se ve: al abrir el teclado se achica
  // y no deja ver la página por debajo ni pierde el encabezado.
  const vista = window.visualViewport;
  const celular = window.matchMedia("(max-width: 520px)");

  function encajar() {
    const activo = !panel.hidden && celular.matches;
    document.documentElement.style.overflow = activo ? "hidden" : "";
    if (!activo || !vista) {
      panel.style.top = panel.style.bottom = panel.style.height = "";
      return;
    }
    panel.style.top = vista.offsetTop + "px";
    panel.style.bottom = "auto";
    panel.style.height = vista.height + "px";
  }

  if (vista) {
    vista.addEventListener("resize", () => {
      encajar();
      if (!panel.hidden) lista.scrollTop = lista.scrollHeight;
    });
    vista.addEventListener("scroll", encajar);
  }
  celular.addEventListener("change", encajar);

  function abrir(si) {
    panel.hidden = !si;
    encajar();
    boton.hidden = si;
    boton.setAttribute("aria-expanded", String(si));
    if (si) { if (!lista.children.length) inicio(); area.focus(); }
  }

  boton.addEventListener("click", () => abrir(true));
  panel.querySelector(".asis-cerrar").addEventListener("click", () => abrir(false));
  form.addEventListener("submit", e => { e.preventDefault(); preguntar(area.value); });
  area.addEventListener("input", ajustar);
  area.addEventListener("keydown", e => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); preguntar(area.value); }
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !panel.hidden) abrir(false); });

  // Si la página se recargó mientras esperaba una respuesta, abre el chat y pregunta de nuevo.
  if (hayPendiente()) { abrir(true); consultar(); }
  else sessionStorage.removeItem(CLAVE_PENDIENTE);
})();
