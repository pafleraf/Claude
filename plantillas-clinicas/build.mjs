#!/usr/bin/env node
// Monta la app (un único archivo HTML) a partir de las piezas de src/.
//
//   node build.mjs                 → escribe ../Plantillas-clinicas.html (guarda la anterior en copias/)
//   node build.mjs --sin-datos     → igual, pero con la base clínica vacía (para compartir la app)
//   node build.mjs --salida=x.html → escribe en otro archivo
//
// Marcas que entiende:
//   {{version}}                     en pagina.html → versión de package.json
//   <!--@incluir ruta-->            en pagina.html → contenido de src/ruta
//   __incluirTexto("ruta")          en piezas .js  → contenido de src/ruta como texto JS
//   __incluirVersion()              en piezas .js  → versión de package.json como texto JS
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const raiz = path.dirname(fileURLToPath(import.meta.url));
const src = path.join(raiz, "src");
const args = process.argv.slice(2);
const sinDatos = args.includes("--sin-datos");
const argSalida = args.find((a) => a.startsWith("--salida="));
const salida = argSalida
  ? path.resolve(argSalida.slice("--salida=".length))
  : path.join(raiz, "..", "Plantillas-clinicas.html");

const { version } = JSON.parse(fs.readFileSync(path.join(raiz, "package.json"), "utf8"));
if (!/^\d+\.\d+\.\d+$/.test(version)) throw new Error(`Versión no válida en package.json: ${version}`);

const leer = (ruta) => {
  const f = path.join(src, ruta);
  if (!fs.existsSync(f)) throw new Error(`No existe src/${ruta}`);
  return fs.readFileSync(f, "utf8");
};

// Texto → literal de plantilla JS seguro dentro de <script>.
const textoJS = (v) =>
  "`" +
  v
    .replace(/\\/g, "\\\\")
    .replace(/`/g, "\\`")
    .replace(/\$\{/g, "\\${")
    .replace(/\r/g, "\\r")
    .replace(/<\/(script)/gi, "<\\/$1")
    .replace(/<!--/g, "<\\!--") +
  "`";

const sustituirDatos = (ruta) =>
  sinDatos && ruta === "datos/base-clinica.json" ? "datos/base-clinica-vacia.json" : ruta;

const pieza = (ruta) => {
  let c = leer(ruta);
  if (ruta.endsWith(".js")) {
    c = c
      .replace(/__incluirTexto\("([^"]+)"\)/g, (_, r) => textoJS(leer(sustituirDatos(r))))
      .replace(/__incluirVersion\(\)/g, () => textoJS(version));
  }
  return c;
};

let html = leer("pagina.html")
  .replace(/\{\{version\}\}/g, version)
  .replace(/<!--@incluir ([^ ]+?)-->/g, (_, r) => pieza(r));

// Comprobaciones de seguridad.
const modulo = /<script type="module">([\s\S]*)<\/script>\s*<style>/.exec(html);
if (!modulo) throw new Error("No encuentro el script principal en la página montada");
if (/<\/script/i.test(modulo[1])) throw new Error("Una pieza contiene «</script» y rompería la página");
const quedan = html.match(/<!--@incluir|__incluirTexto\(|__incluirVersion\(|\{\{version\}\}/);
if (quedan) throw new Error(`Marca sin sustituir: ${quedan[0]}`);

// Copia de la versión anterior antes de sobrescribir.
if (!argSalida && fs.existsSync(salida)) {
  const anterior = fs.readFileSync(salida, "utf8");
  if (anterior !== html) {
    const vAnt = /<title>[^<]*v(\d+\.\d+\.\d+)/.exec(anterior)?.[1] || "desconocida";
    const sello = new Date().toISOString().slice(0, 19).replace(/[-:T]/g, "");
    const dir = path.join(raiz, "copias");
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, `Plantillas-clinicas-v${vAnt}-${sello}.html`), anterior);
  }
}

fs.mkdirSync(path.dirname(salida), { recursive: true });
fs.writeFileSync(salida, html);
const mb = (Buffer.byteLength(html) / 1048576).toFixed(2);
console.log(`✓ v${version}${sinDatos ? " (sin datos)" : ""} → ${path.relative(process.cwd(), salida)} (${mb} MB)`);
