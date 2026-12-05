# Plantillas clínicas

Gestor de plantillas, notas y calculadoras clínicas en castellano y catalán. Toda la aplicación es un único archivo HTML que se abre en el navegador, sin instalar nada y sin servidor. Este repositorio guarda el código fuente ordenado del que se genera ese archivo.

Versión actual: 4.18.0.

## Qué hace

- Plantillas y notas organizadas por categorías con colores, para copiar a la historia clínica.
- Pantalla de redacción con selector de fármacos (lista por defecto editable y principios activos de la AEMPS) y huecos que se rellenan al elegir fármaco y vía.
- Fechas pulsables y un calendario pequeño dentro de las plantillas.
- Calculadora FIQ, PHQ-9 e ICAF con registro de resultados.
- Corrector ortográfico propio para castellano y catalán (diccionarios Hunspell incluidos) con reglas clínicas y reconocimiento de fármacos. De forma opcional se puede usar LanguageTool, el servicio público o un servidor propio en `localhost:8081`.
- Interfaz traducible al catalán.
- Copia de seguridad en JSON (exportar e importar) y exportación a una carpeta del ordenador.

Los datos se guardan en el almacenamiento del navegador. No se envía nada a ningún servidor: la página lleva una política de seguridad (CSP) que solo permite conectar con LanguageTool.

El código fuente y las instrucciones para modificarlo están en [plantillas-clinicas/README.md](plantillas-clinicas/README.md).

## Generar el archivo HTML

El archivo final `Plantillas-clinicas.html` no se sube al repositorio. Se genera así:

1. Instala [Node.js](https://nodejs.org/) 20 o superior y [Git](https://git-scm.com/) (abajo, según el sistema).
2. Descarga el código y entra en la carpeta del proyecto:
   ```bash
   git clone https://github.com/pafleraf/plantillas-clinicas-fuente.git
   cd plantillas-clinicas-fuente/plantillas-clinicas
   npm install
   ```
3. Genera la app:
   ```bash
   npm run build
   ```
   Monta la app, la prueba en Google Chrome y, si todo pasa, deja `Plantillas-clinicas.html` en la raíz del repositorio (la versión anterior se guarda en `plantillas-clinicas/copias/`).

Las pruebas necesitan Google Chrome instalado. El script lo busca en la ruta de macOS; en Windows y Linux hay que indicarle dónde está con la variable `CHROME` (ver cada sistema). Si no tienes Chrome, `npm run build:sin-probar` genera el archivo sin pasar las pruebas.

Para compartir la app sin tus plantillas y notas: `npm run build:sin-datos`, que crea `plantillas-clinicas/dist/Plantillas-clinicas-sin-datos.html`.

## Instalación por sistema

### Windows

1. En PowerShell:
   ```powershell
   winget install OpenJS.NodeJS.LTS
   winget install Git.Git
   winget install Google.Chrome
   ```
   Cierra y vuelve a abrir PowerShell.
2. Descarga y genera (ajusta la ruta de Chrome si lo tienes en otro sitio):
   ```powershell
   git clone https://github.com/pafleraf/plantillas-clinicas-fuente.git
   cd plantillas-clinicas-fuente\plantillas-clinicas
   npm install
   $env:CHROME="C:\Program Files\Google\Chrome\Application\chrome.exe"
   npm run build
   ```
3. Abre `Plantillas-clinicas.html` (en la carpeta `plantillas-clinicas-fuente`) con doble clic. Mejor con Chrome o Edge, que permiten la exportación automática a una carpeta.

### macOS

1. Con [Homebrew](https://brew.sh/):
   ```bash
   brew install node git
   brew install --cask google-chrome
   ```
2. En Terminal:
   ```bash
   git clone https://github.com/pafleraf/plantillas-clinicas-fuente.git
   cd plantillas-clinicas-fuente/plantillas-clinicas
   npm install
   npm run build
   ```
3. Abre `Plantillas-clinicas.html` con Chrome o Edge. Safari también la abre, pero no tiene la función de conectar una carpeta.

### Linux

1. Instala Node.js 22 (en Debian/Ubuntu, con [nvm](https://github.com/nvm-sh/nvm)) y Chrome o Chromium:
   ```bash
   sudo apt install git curl chromium
   curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.3/install.sh | bash
   source ~/.bashrc
   nvm install 22
   ```
   En algunas versiones de Ubuntu el paquete se llama `chromium-browser` o se instala con Snap.
2. Descarga y genera, indicando la ruta del navegador (compruébala con `which chromium` o `which google-chrome`):
   ```bash
   git clone https://github.com/pafleraf/plantillas-clinicas-fuente.git
   cd plantillas-clinicas-fuente/plantillas-clinicas
   npm install
   CHROME=$(which chromium) npm run build
   ```
3. Abre `Plantillas-clinicas.html` con Chrome, Chromium o Edge.

### iPhone y iPad (iOS / iPadOS)

Abrir el archivo desde la app Archivos solo muestra una vista previa y no ejecuta la app completa. Lo que funciona es publicar el HTML en una web con HTTPS y abrirlo en Safari:

1. Genera la versión sin datos (`npm run build:sin-datos`) si la vas a poner en una dirección pública, para no publicar tus plantillas.
2. Súbela a un alojamiento estático (GitHub Pages, Netlify o Cloudflare Pages). Al ser un solo archivo, basta con renombrarlo a `index.html` y subirlo.
3. Abre la dirección en **Safari** y usa Compartir > **Añadir a pantalla de inicio**.
4. Para pasar tus datos, exporta el respaldo JSON en el ordenador e impórtalo en el iPhone desde Configuración.

En iOS no existe la opción de conectar una carpeta; los datos quedan en Safari. Haz respaldos JSON de vez en cuando: Safari borra los datos de una web que no se abre en 7 días, salvo que esté añadida a la pantalla de inicio.

### Android

Igual que en iOS: publica el HTML con HTTPS (la versión sin datos si la dirección es pública), ábrelo en **Chrome** y usa menú ⋮ > **Añadir a pantalla de inicio**. Pasa tus datos con el respaldo JSON.

La conexión con una carpeta tampoco está disponible en Chrome para Android.

## Estructura del repositorio

- `plantillas-clinicas/src/`: el código, dividido por funciones (app, fármacos, corrector, calculadoras, estilos, datos)
- `plantillas-clinicas/build.mjs`: junta las piezas en un solo HTML
- `plantillas-clinicas/publicar.mjs`: genera, prueba y publica
- `plantillas-clinicas/pruebas/humo.mjs`: pruebas automáticas en Chrome

El detalle de cada carpeta y cómo hacer cambios está en [plantillas-clinicas/README.md](plantillas-clinicas/README.md).
