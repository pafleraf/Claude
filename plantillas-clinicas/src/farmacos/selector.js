// ─────────────────────────────────────────────────────────────────────────────
// Selector de fármacos: la ÚNICA forma de elegir un fármaco en toda la app.
//
// Es la misma lista pequeña en todas partes, con los mismos atajos:
//   · En un texto editable (Notas y Redactar): escribe «Fármaco:», «+++», «//»
//     o pulsa Ctrl+M; también clic sobre un «+++» existente.
//     El fármaco se escribe en el texto, en negrita.
//   · En la vista de una plantilla: clic en un hueco 💉 (o en un fármaco ya
//     puesto) abre la misma lista con su propio buscador.
//
// Los fármacos salen solo del catálogo de Configuración (opciones.catalogo).
// ─────────────────────────────────────────────────────────────────────────────
function crearSelectorFarmacos(opciones) {
  const {
    catalogo, // () => lista de líneas del catálogo de Configuración
    analizar, // (línea) => { raw, activeIngredient, brand, presentation, routeInfo, routeLabel, searchKey }
    textoAInsertar, // (línea) => texto que se escribe en la nota
    idioma, // () => "es" | "ca"
    editor, // () => elemento editable donde funciona el autocompletado, o null
    posologia, // { disponible(), activa(), alternar() }
    escapar, // (texto) => texto seguro para HTML
  } = opciones;

  let estado = null; // null = cerrado
  let caja = null; // el elemento flotante #qvmp

  // ── Utilidades de posición en el texto (offsets de caracteres) ────────────
  const offsetDe = (raiz, nodo, desplazamiento) => {
    const r = document.createRange();
    r.selectNodeContents(raiz);
    try {
      r.setEnd(nodo, desplazamiento);
    } catch {
      return -1;
    }
    return r.toString().length;
  };
  const offsetCursor = (raiz) => {
    const sel = getSelection();
    if (!sel || !sel.rangeCount) return -1;
    const r = sel.getRangeAt(0);
    return raiz.contains(r.endContainer) ? offsetDe(raiz, r.endContainer, r.endOffset) : -1;
  };
  const posicionDe = (raiz, offset) => {
    const recorrido = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT);
    for (let nodo; (nodo = recorrido.nextNode()); ) {
      const largo = nodo.nodeValue.length;
      if (offset <= largo) return [nodo, offset];
      offset -= largo;
    }
    return [raiz, raiz.childNodes.length];
  };
  const seleccionar = (raiz, desde, hasta) => {
    const [n1, o1] = posicionDe(raiz, desde);
    const [n2, o2] = posicionDe(raiz, hasta);
    const r = document.createRange();
    r.setStart(n1, o1);
    r.setEnd(n2, o2);
    const sel = getSelection();
    sel.removeAllRanges();
    sel.addRange(r);
  };
  const normalizar = (t) => (t || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

  // ── Abrir y cerrar ────────────────────────────────────────────────────────
  // Modo "texto": dentro de un editor. Se sustituye desde `inicio` hasta el cursor;
  // lo escrito desde `inicioBusqueda` sirve de filtro.
  function abrirEnTexto(raiz, inicio, inicioBusqueda) {
    estado = { modo: "texto", raiz, inicio, inicioBusqueda, elegido: 0, lista: [] };
    pintar();
  }
  // Modo "hueco": anclado a un elemento (un hueco 💉 de una plantilla).
  function abrirEnHueco(ancla, { titulo, actual, alElegir, alQuitar }) {
    estado = {
      modo: "hueco",
      ancla,
      titulo,
      actual,
      alElegir,
      alQuitar,
      busqueda: "",
      elegido: 0,
      lista: [],
    };
    pintar();
    caja.querySelector(".qvm-in")?.focus();
  }
  function cerrar() {
    estado = null;
    if (caja) caja.hidden = true;
  }

  // ── Dibujar la lista ─────────────────────────────────────────────────────
  function busquedaActual() {
    if (estado.modo === "hueco") return estado.busqueda;
    const raiz = editor();
    if (!raiz || raiz !== estado.raiz) return null;
    const cursor = offsetCursor(raiz);
    if (cursor < estado.inicioBusqueda) return null;
    const q = (raiz.textContent || "").slice(estado.inicioBusqueda, cursor);
    return /[\n\r]/.test(q) || q.length > 40 ? null : q;
  }

  function crearCaja() {
    caja = document.createElement("div");
    caja.id = "qvmp";
    caja.hidden = true;
    caja.setAttribute("role", "listbox");
    document.body.appendChild(caja);
    caja.addEventListener("mousedown", (e) => {
      if (e.target.closest(".qvm-in")) return; // dejar escribir en el buscador
      e.preventDefault();
      const b = e.target.closest("[data-qvm-i],[data-qvm]");
      if (!b) return;
      if (b.dataset.qvm === "pos") {
        posologia.alternar();
        pintar();
      } else if (b.dataset.qvm === "quitar") {
        const alQuitar = estado.alQuitar;
        cerrar();
        alQuitar && alQuitar();
      } else elegir(+b.dataset.qvmI);
    });
    caja.addEventListener("input", (e) => {
      if (estado?.modo === "hueco" && e.target.classList.contains("qvm-in")) {
        estado.busqueda = e.target.value;
        estado.elegido = 0;
        pintarLista();
      }
    });
    caja.addEventListener("keydown", (e) => {
      if (estado?.modo === "hueco" && e.target.classList.contains("qvm-in")) teclas(e);
    });
  }

  function pintar() {
    if (!estado) return;
    const q = busquedaActual();
    if (q === null) return cerrar();
    if (!caja) crearCaja();
    const ca = idioma() === "ca";
    const tituloCaja =
      estado.modo === "hueco"
        ? estado.titulo
        : (ca ? "Fàrmac" : "Fármaco") +
          (q.trim() ? ` · <span class="qvm-q">${escapar(q.trim())}</span>` : "");
    const botonPosologia = posologia.disponible()
      ? `<button type="button" class="qvm-t${posologia.activa() ? " on" : ""}" data-qvm="pos" title="${ca ? "Afegir la posologia habitual" : "Añadir la posología habitual"}">${posologia.activa() ? "✓ " : "+ "}${ca ? "posologia" : "posología"}</button>`
      : "";
    const botonQuitar =
      estado.modo === "hueco" && estado.actual
        ? `<button type="button" class="qvm-t" data-qvm="quitar">✕ ${ca ? "Treure" : "Quitar"}</button>`
        : "";
    const buscador =
      estado.modo === "hueco"
        ? `<div class="qvm-s"><input class="qvm-in" type="search" autocomplete="off" value="${escapar(estado.busqueda)}" placeholder="${ca ? "Cerca per principi actiu, marca o via…" : "Buscar por principio activo, marca o vía…"}"></div>`
        : "";
    caja.innerHTML = `<div class="qvm-h"><span>💉 ${tituloCaja}</span><span class="qvm-hb">${botonPosologia}${botonQuitar}</span></div>${buscador}<div class="qvm-l"></div><div class="qvm-f">${ca ? "↑↓ triar · Intro inserir · Esc tancar" : "↑↓ elegir · Intro insertar · Esc cerrar"}</div>`;
    caja.hidden = false;
    pintarLista(q);
  }

  function pintarLista(q = busquedaActual()) {
    if (!estado || q === null) return;
    const ca = idioma() === "ca";
    const palabras = normalizar(q).trim().split(/\s+/).filter(Boolean);
    estado.lista = catalogo()
      .map(analizar)
      .filter((f) => palabras.every((p) => f.searchKey.includes(p)));
    estado.elegido = Math.min(estado.elegido, Math.max(0, estado.lista.length - 1));
    const actual = estado.modo === "hueco" ? estado.actual : null;
    caja.querySelector(".qvm-l").innerHTML = estado.lista.length
      ? estado.lista
          .map(
            (f, i) =>
              `<button type="button" class="qvm-i${i === estado.elegido ? " on" : ""}${f.raw === actual ? " cur" : ""}" data-qvm-i="${i}" title="${escapar(textoAInsertar(f.raw))}"><span class="qvm-a">${escapar(f.activeIngredient)}</span><span class="qvm-b">${escapar([f.brand, f.presentation].filter(Boolean).join(" · "))}</span><span class="med-route-tag ${f.routeInfo.cssClass}"><span class="med-route-dot"></span>${escapar(f.routeInfo.shortLabel || f.routeLabel)}</span></button>`,
          )
          .join("")
      : `<div class="qvm-e">${ca ? "Cap fàrmac coincideix. Continua escrivint o prem Esc." : "Ningún fármaco coincide. Sigue escribiendo o pulsa Esc."}</div>`;
    caja.querySelector(".qvm-i.on")?.scrollIntoView({ block: "nearest" });
    colocar();
  }

  function colocar() {
    if (!estado || !caja || caja.hidden) return;
    let rect = null;
    if (estado.modo === "hueco")
      rect = estado.ancla.isConnected ? estado.ancla.getBoundingClientRect() : null;
    else {
      const sel = getSelection();
      if (sel && sel.rangeCount) {
        const r = sel.getRangeAt(0).cloneRange();
        r.collapse(false);
        const rects = r.getClientRects();
        rect = rects.length ? rects[rects.length - 1] : null;
        if (!rect || !rect.height) {
          const el = r.startContainer.nodeType === 1 ? r.startContainer : r.startContainer.parentElement;
          rect = el && el.getBoundingClientRect();
        }
      }
    }
    if (!rect) return cerrar();
    const ancho = caja.offsetWidth;
    const alto = caja.offsetHeight;
    const izquierda = Math.max(8, Math.min(rect.left, innerWidth - ancho - 8));
    let arriba = rect.bottom + 6;
    if (arriba + alto > innerHeight - 8 && rect.top - alto - 6 > 8) arriba = rect.top - alto - 6;
    caja.style.left = izquierda + "px";
    caja.style.top = arriba + "px";
  }

  // ── Elegir un fármaco ─────────────────────────────────────────────────────
  function elegir(i) {
    const f = estado && estado.lista[i];
    if (!f) return cerrar();
    if (estado.modo === "hueco") {
      const alElegir = estado.alElegir;
      cerrar();
      return alElegir(f.raw);
    }
    const raiz = editor();
    if (!raiz) return cerrar();
    const texto = raiz.textContent || "";
    const cursor = Math.max(offsetCursor(raiz), estado.inicioBusqueda);
    let inicio = estado.inicio;
    // Tras «Fármaco:» se conservan los espacios que ya hubiera.
    if (inicio === estado.inicioBusqueda) while (inicio < cursor && /[\s ]/.test(texto[inicio])) inicio++;
    const antes = inicio > 0 ? texto[inicio - 1] : "";
    const despues = texto[cursor] || "";
    const nombre = textoAInsertar(f.raw);
    const espacioAntes = antes && !/[\s (]/.test(antes) ? " " : "";
    const espacioDespues = /[\s .,;:)]/.test(despues) ? "" : " ";
    raiz.focus();
    cerrar();
    // Se escribe como texto y luego se pone en negrita: insertHTML dejaría estilos sobrantes.
    seleccionar(raiz, inicio, cursor);
    document.execCommand("insertText", false, espacioAntes + nombre + espacioDespues);
    const desde = inicio + espacioAntes.length;
    seleccionar(raiz, desde, desde + nombre.length);
    if (!document.queryCommandState("bold")) document.execCommand("bold");
    const fin = desde + nombre.length + espacioDespues.length;
    seleccionar(raiz, fin, fin);
  }

  // ── Teclado dentro de la lista ────────────────────────────────────────────
  function teclas(e) {
    const n = estado.lista.length;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      e.stopPropagation();
      if (n) {
        estado.elegido = (estado.elegido + (e.key === "ArrowDown" ? 1 : n - 1)) % n;
        pintarLista();
      }
    } else if (e.key === "Enter" || e.key === "Tab") {
      if (!n) return cerrar();
      e.preventDefault();
      e.stopPropagation();
      elegir(estado.elegido);
    } else if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      const modo = estado.modo;
      cerrar();
      if (modo === "texto") editor()?.focus();
    }
  }

  // ── Disparadores en el texto ──────────────────────────────────────────────
  document.addEventListener("input", (e) => {
    const raiz = editor();
    if (!raiz || e.target !== raiz) return;
    if (estado?.modo === "texto") return pintar();
    if (e.inputType !== "insertText") return;
    const cursor = offsetCursor(raiz);
    if (cursor < 0) return;
    const antes = (raiz.textContent || "").slice(Math.max(0, cursor - 40), cursor);
    if (/\+\+\+$/.test(antes)) abrirEnTexto(raiz, cursor - 3, cursor);
    else if (/(?:^|[^:/])\/\/$/.test(antes)) abrirEnTexto(raiz, cursor - 2, cursor);
    else if (/F[àáa]rma(?:co|c)(?:\s+(?:actual|previo|previ))?\s*:$/i.test(antes))
      abrirEnTexto(raiz, cursor, cursor);
  });

  document.addEventListener(
    "keydown",
    (e) => {
      const raiz = editor();
      if (!raiz || e.target !== raiz) return;
      if (estado?.modo === "texto") {
        if (["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key))
          setTimeout(() => estado && pintar(), 0);
        else teclas(e);
        return;
      }
      // Ctrl+M: abrir la lista donde esté el cursor (o sustituir lo seleccionado).
      if (e.ctrlKey && !e.metaKey && !e.altKey && e.key.toLowerCase() === "m") {
        e.preventDefault();
        abrirEnCursor();
      }
    },
    true,
  );

  // Abre la lista en el cursor del editor (atajo Ctrl+M o botón «💉 Fármaco»).
  function abrirEnCursor() {
    const raiz = editor();
    if (!raiz) return;
    const sel = getSelection();
    let r = sel && sel.rangeCount ? sel.getRangeAt(0) : null;
    if (!r || !raiz.contains(r.startContainer)) {
      raiz.focus();
      r = document.createRange();
      r.selectNodeContents(raiz);
      r.collapse(false);
      sel.removeAllRanges();
      sel.addRange(r);
    }
    const desde = offsetDe(raiz, r.startContainer, r.startOffset);
    const hasta = offsetDe(raiz, r.endContainer, r.endOffset);
    if (!r.collapsed) sel.collapseToEnd();
    abrirEnTexto(raiz, desde, hasta);
  }

  // Clic sobre un «+++» del texto: abre la lista para sustituirlo.
  document.addEventListener("click", (e) => {
    const raiz = editor();
    if (!raiz || !raiz.contains(e.target) || estado) return;
    const sel = getSelection();
    if (!sel || !sel.isCollapsed || !sel.rangeCount) return;
    const nodo = sel.anchorNode;
    const pos = sel.anchorOffset;
    if (!nodo || nodo.nodeType !== 3) return;
    const re = /\+\+\+/g;
    for (let m; (m = re.exec(nodo.nodeValue || "")); ) {
      if (pos >= m.index && pos <= m.index + 3) {
        const r = document.createRange();
        r.setStart(nodo, m.index + 3);
        r.collapse(true);
        sel.removeAllRanges();
        sel.addRange(r);
        const cursor = offsetCursor(raiz);
        abrirEnTexto(raiz, cursor - 3, cursor);
        break;
      }
    }
  });

  // Cerrar al pulsar fuera; recolocar al desplazar o cambiar el tamaño.
  document.addEventListener(
    "mousedown",
    (e) => {
      if (!estado || !caja || caja.contains(e.target)) return;
      if (estado.modo === "hueco" && estado.ancla.contains(e.target)) return;
      cerrar();
    },
    true,
  );
  window.addEventListener("scroll", () => estado && colocar(), true);
  window.addEventListener("resize", () => estado && colocar());

  return { abrirEnHueco, abrirEnCursor, cerrar, estaAbierto: () => !!estado };
}
