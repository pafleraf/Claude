// ─────────────────────────────────────────────────────────────────────────────
// Organizador por categorías: el MISMO para Plantillas y para Notas.
//
// Se encarga de todo lo que las dos secciones tienen en común:
//   · categorías y subcategorías («Padre / Hijo») y su árbol en la barra lateral
//   · colores de categoría (los hijos heredan el del padre) y el fondo tenue
//   · renombrar una categoría (con sus subcategorías y colores)
//   · vaciar o eliminar una categoría, y sus pantallas de confirmación
//
// Cada sección solo aporta lo suyo: dónde guarda los datos, cómo se dibuja
// cada fila (plantilla o nota) y los nombres de sus acciones.
// ─────────────────────────────────────────────────────────────────────────────
const COLOR_VALIDO = /^#[0-9a-f]{6}$/i;

// Texto oscuro o claro según el color de fondo, para que se lea bien.
function colorDeTextoSobre(hex) {
  const n = parseInt(hex.slice(1), 16);
  return 0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255) > 150 ? "#1a1d2e" : "#fff";
}

function crearOrganizador(config) {
  const {
    colores, // () => objeto { "Ruta / Sub": "#rrggbb" } (se modifica en el sitio)
    guardarColores, // () => guarda los colores
    copiaDeshacer, // () => guarda el estado para poder deshacer
    categoriaDe, // (elemento) => ruta normalizada de su categoría
    sinCategoria, // nombre de la categoría para elementos sin categoría
    ordenar, // (a, b) => orden de los elementos dentro de una categoría
    comparar, // (a, b) => orden alfabético de las categorías
    escapar, // (texto) => texto seguro para HTML
    claveAbierta, // (ruta) => clave con la que se recuerda si está desplegada
    estaAbierta, // (clave) => true si debe mostrarse desplegada
    acciones, // { color, quitarColor, renombrar, eliminar } → nombres data-a
    fila, // (elemento, organizando) => HTML de una fila
  } = config;

  const esDeRuta = (ruta, base) => ruta === base || ruta.startsWith(base + " / ");

  // ── Colores ───────────────────────────────────────────────────────────────
  // Color de una categoría; si no tiene, el de la categoría superior más cercana.
  function colorDe(ruta) {
    const mapa = colores();
    for (let r = ruta; r; ) {
      if (mapa[r] && COLOR_VALIDO.test(mapa[r])) return mapa[r];
      const corte = r.lastIndexOf(" / ");
      r = corte < 0 ? "" : r.slice(0, corte);
    }
    return null;
  }
  // Atributo style con las variables de color (--cc fondo, --cn texto) o "".
  function estiloColor(ruta) {
    const c = colorDe(ruta);
    return c ? ` style="--cc:${c};--cn:${colorDeTextoSobre(c)}"` : "";
  }
  function ponerColor(ruta, color) {
    copiaDeshacer();
    colores()[ruta] = color;
    guardarColores();
  }
  // Vuelve al color heredado / del tema (solo esa categoría).
  function quitarColor(ruta) {
    copiaDeshacer();
    delete colores()[ruta];
    guardarColores();
  }
  // Borra los colores de una categoría y de todas sus subcategorías.
  function borrarColores(ruta) {
    const mapa = colores();
    Object.keys(mapa).forEach((r) => esDeRuta(r, ruta) && delete mapa[r]);
    guardarColores();
  }

  // ── Categorías ────────────────────────────────────────────────────────────
  const perteneceA = (elemento, ruta) => esDeRuta(categoriaDe(elemento), ruta);

  // Cambia «vieja» por «nueva» en los elementos y en los colores (con subcategorías).
  // Si «nueva» ya existía, se fusionan y se conserva su color.
  function renombrar(lista, vieja, nueva) {
    lista.forEach((el) => {
      if (perteneceA(el, vieja)) el.cat = nueva + categoriaDe(el).slice(vieja.length);
    });
    const mapa = colores();
    Object.keys(mapa).forEach((r) => {
      if (!esDeRuta(r, vieja)) return;
      const destino = nueva + r.slice(vieja.length);
      if (!(destino in mapa)) mapa[destino] = mapa[r];
      delete mapa[r];
    });
    guardarColores();
  }
  // Deja los elementos de la categoría (y subcategorías) sin categoría.
  function vaciar(lista, ruta) {
    lista.forEach((el) => {
      if (perteneceA(el, ruta)) el.cat = "";
    });
    borrarColores(ruta);
  }

  // ── Árbol de la barra lateral ─────────────────────────────────────────────
  const TITULOS = {
    "🎨": "Cambiar color de la categoría",
    "↺": "Usar el color del tema",
    "✎": "Renombrar la categoría",
    "🗑": "Eliminar la categoría",
  };
  const boton = (accion, ruta, icono) =>
    `<button class="ic" title="${TITULOS[icono]}" aria-label="${TITULOS[icono]}" data-a="${accion}" data-c="${escapar(ruta)}">${icono}</button>`;

  function construirArbol(lista) {
    const raiz = { elementos: [], hijos: {} };
    for (const el of lista) {
      let nodo = raiz;
      for (const parte of categoriaDe(el).split(" / "))
        nodo = nodo.hijos[parte] || (nodo.hijos[parte] = { elementos: [], hijos: {} });
      nodo.elementos.push(el);
    }
    return raiz;
  }
  const contar = (nodo) =>
    nodo.elementos.length + Object.values(nodo.hijos).reduce((s, h) => s + contar(h), 0);

  // HTML del árbol de categorías (grupos desplegables con su color).
  function pintarArbol(lista, organizando) {
    const pintar = (nodo, rutaPadre) =>
      Object.keys(nodo.hijos)
        .sort(comparar)
        .map((nombre) => {
          const ruta = rutaPadre ? rutaPadre + " / " + nombre : nombre;
          const hijo = nodo.hijos[nombre];
          const clave = claveAbierta(ruta);
          const estilo = estiloColor(ruta);
          const controlesColor = organizando
            ? `<span class="ctl">${boton(acciones.color, ruta, "🎨")}${colores()[ruta] ? boton(acciones.quitarColor, ruta, "↺") : ""}</span>`
            : "";
          const controlesCategoria =
            organizando && ruta !== sinCategoria
              ? `<span class="ctl">${boton(acciones.renombrar, ruta, "✎")}${boton(acciones.eliminar, ruta, "🗑")}</span>`
              : "";
          return (
            `<details class="qv-cg" data-k="${escapar(clave)}"${estilo}${estaAbierta(clave) ? " open" : ""}>` +
            `<summary data-dp="${escapar(ruta)}"${estilo}><span><span class="cat-swatch"></span>${escapar(nombre)} <span class="mu">${contar(hijo)}</span></span>${controlesColor}${controlesCategoria}</summary>` +
            hijo.elementos
              .sort(ordenar)
              .map((el) => fila(el, organizando))
              .join("") +
            pintar(hijo, ruta) +
            `</details>`
          );
        })
        .join("");
    return pintar(construirArbol(lista), "");
  }

  // ── Pantallas de renombrar y eliminar categoría ───────────────────────────
  // textos: { deTodas: "todas las plantillas", unidad: "plantilla", borrar: "Eliminar también las plantillas" }
  // acciones de pantalla: { guardar, volver, mover, borrar }
  function pantallaRenombrar(ruta, textos, a) {
    return `<button class="gh" data-a="${a.volver}">← Volver</button><h2>Renombrar categoría</h2><p class="mu">Se cambiará en ${textos.deTodas} de «${escapar(ruta)}» y de sus subcategorías. Si el nuevo nombre ya existe, se fusionan.</p><input id="rn" value="${escapar(ruta)}"><div class="bar" style="margin-top:12px"><button class="pr" data-a="${a.guardar}">Guardar</button><button data-a="${a.volver}">Cancelar</button></div>`;
  }
  function pantallaEliminar(ruta, cantidad, textos, a) {
    return `<button class="gh" data-a="${a.volver}">← Volver</button><h2>Eliminar categoría</h2><p>«${escapar(ruta)}» (con sus subcategorías) tiene ${cantidad} ${textos.unidad}${cantidad === 1 ? "" : "s"}. ¿Qué hago con ellas?</p><div class="bar"><button class="pr" data-a="${a.mover}">Mover a Sin categoría</button><button class="dg" data-a="${a.borrar}">${textos.borrar}</button><button data-a="${a.volver}">Cancelar</button></div><p class="mu">Podrás deshacerlo justo después.</p>`;
  }

  return {
    colorDe,
    estiloColor,
    ponerColor,
    quitarColor,
    borrarColores,
    perteneceA,
    renombrar,
    vaciar,
    pintarArbol,
    pantallaRenombrar,
    pantallaEliminar,
  };
}
