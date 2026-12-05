#!/usr/bin/env node
// Monta → prueba → publica.
//
//   npm run build        → monta una versión candidata en dist/, le pasa todas las pruebas y,
//                          SOLO si todas pasan, sustituye ../Plantillas-clinicas.html
//                          (la versión anterior se guarda antes en copias/).
//
// Si alguna prueba falla, tu app no se toca y el informe dice qué ha fallado.
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const raiz = path.dirname(fileURLToPath(import.meta.url));
const candidata = path.join(raiz, "dist", "candidata.html");
const final = path.join(raiz, "..", "Plantillas-clinicas.html");

const paso = (titulo, args) => {
  console.log(`\n▶ ${titulo}`);
  const r = spawnSync(process.execPath, args, { cwd: raiz, stdio: "inherit" });
  return r.status === 0;
};

if (!paso("Montando la versión candidata", ["build.mjs", `--salida=${candidata}`])) {
  console.error("\n✗ No se ha podido montar. Tu app no se ha tocado.");
  process.exit(1);
}
if (!paso("Probando la versión candidata", ["pruebas/humo.mjs", candidata])) {
  console.error(`\n✗ Hay pruebas que fallan. Tu app NO se ha sustituido.\n  La versión candidata está en ${path.relative(process.cwd(), candidata)} por si quieres revisarla.`);
  process.exit(1);
}

// Todo correcto: copia de la versión anterior y publicación.
const html = fs.readFileSync(candidata, "utf8");
if (fs.existsSync(final)) {
  const anterior = fs.readFileSync(final, "utf8");
  if (anterior === html) {
    console.log("\n✓ Todas las pruebas pasan. La app ya estaba al día; no hay nada que publicar.");
    fs.rmSync(candidata);
    process.exit(0);
  }
  const vAnt = /<title>[^<]*v(\d+\.\d+\.\d+)/.exec(anterior)?.[1] || "desconocida";
  const sello = new Date().toISOString().slice(0, 19).replace(/[-:T]/g, "");
  fs.mkdirSync(path.join(raiz, "copias"), { recursive: true });
  fs.writeFileSync(path.join(raiz, "copias", `Plantillas-clinicas-v${vAnt}-${sello}.html`), anterior);
}
fs.writeFileSync(final, html);
fs.rmSync(candidata);
const version = /<title>[^<]*v(\d+\.\d+\.\d+)/.exec(html)?.[1];
console.log(`\n✓ Todas las pruebas pasan. Publicada la v${version} en ${path.relative(process.cwd(), final)}.`);
