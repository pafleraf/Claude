// ─────────────────────────────────────────────────────────────────────────────
// Fechas en las plantillas: detectarlas, mostrarlas pulsables y cambiarlas con
// un calendario mínimo pensado para moverse unas semanas adelante o atrás.
//
// Formatos reconocidos: 26/02/2026 · 6/2/2026 · 26-02-2026 · 26.02.2026 · 26/02/26
// Al cambiar una fecha se conserva su formato (separador, ceros y año corto/largo).
// ─────────────────────────────────────────────────────────────────────────────
const PATRON_FECHA = /(?<![\d/.\-])(\d{1,2})([/.\-])(\d{1,2})\2(\d{4}|\d{2})(?![\d/.\-]*\d)/g;

// "26/02/2026" → Date (o null si no es una fecha válida).
function leerFecha(texto) {
  const m = new RegExp(PATRON_FECHA.source).exec(texto);
  if (!m) return null;
  const dia = +m[1];
  const mes = +m[3];
  let anio = +m[4];
  if (m[4].length === 2) anio += 2000;
  const f = new Date(anio, mes - 1, dia);
  return f.getFullYear() === anio && f.getMonth() === mes - 1 && f.getDate() === dia ? f : null;
}

// Escribe `fecha` con el mismo aspecto que `modelo` ("6/2/26" → "13/2/26").
function escribirFechaComo(modelo, fecha) {
  const m = new RegExp(PATRON_FECHA.source).exec(modelo);
  const sep = m ? m[2] : "/";
  const ceroDia = !m || m[1].length === 2;
  const ceroMes = !m || m[3].length === 2;
  const anioCorto = m && m[4].length === 2;
  const d = String(fecha.getDate()).padStart(ceroDia ? 2 : 1, "0");
  const mm = String(fecha.getMonth() + 1).padStart(ceroMes ? 2 : 1, "0");
  const a = anioCorto ? String(fecha.getFullYear()).slice(2) : String(fecha.getFullYear());
  return d + sep + mm + sep + a;
}

// Recorre el HTML y sustituye cada fecha válida (solo en el texto, nunca dentro
// de etiquetas). `cambios` = { númeroDeFecha: "nuevo texto" }.
//   paraVista = true  → cada fecha se envuelve en un elemento pulsable
//   paraVista = false → se escribe el texto final (para copiar o usar)
function marcarFechas(html, cambios, paraVista, escapar, idioma = "es") {
  const ca = idioma === "ca";
  let n = 0;
  const partes = String(html).split(/(<[^>]*>)/);
  for (let i = 0; i < partes.length; i += 2) {
    partes[i] = partes[i].replace(PATRON_FECHA, (original) => {
      if (!leerFecha(original)) return original;
      const indice = n++;
      const nuevo = cambios[indice];
      if (!paraVista) return nuevo || original;
      const visible = nuevo || original;
      return `<span class="fecha-ph${nuevo ? " cambiada" : ""}" data-a="fechaabrir" data-i="${indice}" data-orig="${escapar(original)}" title="${nuevo ? `${ca ? "Data original" : "Fecha original"}: ${escapar(original)} · ` : ""}${ca ? "Prem per canviar la data" : "Pulsa para cambiar la fecha"}">${escapar(visible)}</span>`;
    });
  }
  return { html: partes.join(""), total: n };
}

// ── Calendario mínimo ───────────────────────────────────────────────────────
function crearCalendario({ idioma }) {
  const MESES = {
    es: [
      "enero",
      "febrero",
      "marzo",
      "abril",
      "mayo",
      "junio",
      "julio",
      "agosto",
      "septiembre",
      "octubre",
      "noviembre",
      "diciembre",
    ],
    ca: [
      "gener",
      "febrer",
      "març",
      "abril",
      "maig",
      "juny",
      "juliol",
      "agost",
      "setembre",
      "octubre",
      "novembre",
      "desembre",
    ],
  };
  const DIAS = { es: ["L", "M", "X", "J", "V", "S", "D"], ca: ["Dl", "Dt", "Dc", "Dj", "Dv", "Ds", "Dg"] };
  const SALTOS = [-4, -2, -1, 1, 2, 4]; // semanas

  let caja = null;
  let estado = null; // { ancla, original: Date, actual: Date, vista: Date (1.º del mes), alElegir, alRestaurar }

  const mismoDia = (a, b) =>
    a &&
    b &&
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate();
  const sumarDias = (f, n) => new Date(f.getFullYear(), f.getMonth(), f.getDate() + n);
  const diasEntre = (a, b) =>
    Math.round(
      (new Date(b.getFullYear(), b.getMonth(), b.getDate()) -
        new Date(a.getFullYear(), a.getMonth(), a.getDate())) /
        864e5,
    );
  function distancia(dias, ca) {
    if (!dias) return ca ? "data original" : "fecha original";
    const s = dias > 0 ? "+" : "−";
    const abs = Math.abs(dias);
    const sem = Math.floor(abs / 7);
    const d = abs % 7;
    const partes = [];
    if (sem)
      partes.push(`${sem} ${ca ? (sem === 1 ? "setmana" : "setmanes") : sem === 1 ? "semana" : "semanas"}`);
    if (d) partes.push(`${d} ${ca ? (d === 1 ? "dia" : "dies") : d === 1 ? "día" : "días"}`);
    return s + partes.join(ca ? " i " : " y ");
  }

  function crearCaja() {
    caja = document.createElement("div");
    caja.id = "qvcal";
    caja.hidden = true;
    caja.setAttribute("role", "dialog");
    document.body.appendChild(caja);
    caja.addEventListener("mousedown", (e) => e.preventDefault());
    caja.addEventListener("click", (e) => {
      const b = e.target.closest("[data-cal]");
      if (!b || !estado) return;
      const accion = b.dataset.cal;
      if (accion === "mes") {
        const v = estado.vista;
        estado.vista = new Date(v.getFullYear(), v.getMonth() + +b.dataset.n, 1);
        pintar();
      } else if (accion === "dia") elegir(new Date(+b.dataset.y, +b.dataset.m, +b.dataset.d));
      else if (accion === "salto") elegir(sumarDias(estado.original, 7 * +b.dataset.n));
      else if (accion === "original") {
        const fn = estado.alRestaurar;
        cerrar();
        fn && fn();
      }
    });
  }

  function elegir(fecha) {
    const fn = estado.alElegir;
    cerrar();
    fn(fecha);
  }

  function abrir(ancla, { original, actual, alElegir, alRestaurar }) {
    if (!caja) crearCaja();
    estado = { ancla, original, actual: actual || original, alElegir, alRestaurar };
    estado.vista = new Date(estado.actual.getFullYear(), estado.actual.getMonth(), 1);
    pintar();
  }
  function cerrar() {
    estado = null;
    if (caja) caja.hidden = true;
  }

  function pintar() {
    const ca = idioma() === "ca";
    const lengua = ca ? "ca" : "es";
    const { vista, original, actual } = estado;
    const hoy = new Date();
    const primerDia = (vista.getDay() + 6) % 7; // lunes = 0
    let celdas = "";
    for (let i = 0; i < 42; i++) {
      const f = new Date(vista.getFullYear(), vista.getMonth(), 1 - primerDia + i);
      if (i >= 35 && f.getMonth() !== vista.getMonth()) break;
      const clases = ["cal-d"];
      if (f.getMonth() !== vista.getMonth()) clases.push("fuera");
      if (mismoDia(f, hoy)) clases.push("hoy");
      if (mismoDia(f, original)) clases.push("orig");
      if (mismoDia(f, actual)) clases.push("sel");
      celdas += `<button type="button" class="${clases.join(" ")}" data-cal="dia" data-y="${f.getFullYear()}" data-m="${f.getMonth()}" data-d="${f.getDate()}" title="${distancia(diasEntre(original, f), ca)}">${f.getDate()}</button>`;
    }
    const saltos = SALTOS.map(
      (n) =>
        `<button type="button" class="cal-s" data-cal="salto" data-n="${n}" title="${escribirFechaComo("00/00/0000", sumarDias(original, 7 * n))}">${n > 0 ? "+" : "−"}${Math.abs(n)} ${ca ? "set" : "sem"}</button>`,
    ).join("");
    const cambiada = !mismoDia(actual, original);
    caja.innerHTML =
      `<div class="cal-h"><button type="button" class="cal-n" data-cal="mes" data-n="-1" aria-label="${ca ? "Mes anterior" : "Mes anterior"}">‹</button><b>${MESES[lengua][vista.getMonth()]} ${vista.getFullYear()}</b><button type="button" class="cal-n" data-cal="mes" data-n="1" aria-label="${ca ? "Mes següent" : "Mes siguiente"}">›</button></div>` +
      `<div class="cal-g">${DIAS[lengua].map((d) => `<span class="cal-w">${d}</span>`).join("")}${celdas}</div>` +
      `<div class="cal-q">${saltos}</div>` +
      `<div class="cal-f"><span>${ca ? "Original" : "Original"}: <b>${escribirFechaComo("00/00/0000", original)}</b>${cambiada ? ` · ${distancia(diasEntre(original, actual), ca)}` : ""}</span>${cambiada ? `<button type="button" class="cal-o" data-cal="original">↺ ${ca ? "Original" : "Original"}</button>` : ""}</div>`;
    caja.hidden = false;
    colocar();
  }

  function colocar() {
    if (!estado || !caja || caja.hidden) return;
    if (!estado.ancla.isConnected) return cerrar();
    const r = estado.ancla.getBoundingClientRect();
    const ancho = caja.offsetWidth;
    const alto = caja.offsetHeight;
    let arriba = r.bottom + 6;
    if (arriba + alto > innerHeight - 8 && r.top - alto - 6 > 8) arriba = r.top - alto - 6;
    caja.style.left = Math.max(8, Math.min(r.left, innerWidth - ancho - 8)) + "px";
    caja.style.top = arriba + "px";
  }

  document.addEventListener(
    "mousedown",
    (e) => {
      if (!estado || caja.contains(e.target) || estado.ancla.contains(e.target)) return;
      cerrar();
    },
    true,
  );
  document.addEventListener(
    "keydown",
    (e) => {
      if (estado && e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        cerrar();
      }
    },
    true,
  );
  window.addEventListener("scroll", () => estado && colocar(), true);
  window.addEventListener("resize", () => estado && colocar());

  return { abrir, cerrar };
}
