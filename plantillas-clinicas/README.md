# Plantillas clínicas: código fuente

La app sigue siendo **un único archivo**, `../Plantillas-clinicas.html`. Esta carpeta guarda el código ordenado y legible del que se genera ese archivo.

## Cómo hacer un cambio

1. Edita la pieza que toque dentro de `src/`.
2. Si es una versión nueva, sube el número en `package.json` y añade la entrada al principio de `src/app/historial-versiones.js`.
3. Publica con `npm run build`. Esto:
   - monta una versión candidata en `dist/`;
   - le pasa **todas las pruebas** en Chrome;
   - **solo si pasan**, sustituye `../Plantillas-clinicas.html` y guarda la anterior en `copias/`.

   Si alguna prueba falla, tu app no se toca.
4. Opcional: deja el código con formato uniforme con `npm run formato`.

Otros comandos:
- `npm test`: prueba la app publicada.
- `npm run build:sin-probar`: publica sin pasar las pruebas (solo para emergencias).
- `npm run build:sin-datos`: crea y prueba una copia sin tu base clínica, para compartirla.

La primera vez en un ordenador nuevo, ejecuta antes `npm install`.

## Seguridad

- La página lleva una **política de seguridad (CSP)** en `src/pagina.html`. Solo puede conectarse a los correctores LanguageTool (el público y uno local en `localhost`); nada más puede salir del navegador.
- Si algún día usas un **servidor LanguageTool propio**, añade su dirección a `connect-src` en esa misma línea. Si no, el navegador lo bloqueará.
- Al importar una copia de seguridad nunca se activa un corrector en red.

## Qué hay en cada carpeta

| Carpeta / archivo | Qué contiene | ¿Se edita? |
|---|---|---|
| `src/pagina.html` | El esqueleto de la página y el orden de las piezas | A veces |
| `src/app/app.js` | La app: plantillas, notas, redactar, configuración, barra lateral… | Sí |
| `src/app/historial-versiones.js` | Número de versión e historial que se ve en Configuración | Sí, en cada versión |
| `src/app/panel-corrector.js` | Panel de estadísticas del corrector | Sí |
| `src/farmacos/farmacos.js` | Vía de administración, huecos `+++` / `Fármaco:` y relleno de fármacos | Sí |
| `src/farmacos/selector.js` | **El selector de fármacos**: la lista única que usan Plantillas, Redactar y Notas | Sí |
| `src/organizador/organizador.js` | **El organizador común** de Plantillas y Notas: categorías, colores, renombrar y eliminar | Sí |
| `src/fechas/fechas.js` | Fechas pulsables en la vista de plantilla y el calendario mínimo | Sí |
| `src/corrector/` | Motor del corrector, reglas y lector de diccionarios | Sí, con cuidado |
| `src/corrector/diccionarios/` | Diccionarios Hunspell comprimidos (castellano y catalán) | No |
| `src/idioma/traduccion-catalan.js` | Traducción ES→CA de la interfaz, una frase por línea | Sí: cada texto nuevo de la interfaz necesita su línea aquí |
| `src/calculadoras/` | Calculadora FIQ/PHQ-9/ICAF (página propia) y su registro | Sí |
| `src/estilos/app.css` | Estilos de toda la app | Sí |
| `src/datos/base-clinica.json` | **Tus** plantillas, notas, colores e imágenes de partida | Sí, son tus datos |
| `src/datos/base-clinica-vacia.json` | Base vacía, para compartir la app sin tus datos | No |
| `src/datos/farmacos-predeterminados.txt` | Lista de fármacos por defecto, uno por línea | Sí |
| `src/datos/farmacos-aemps.txt` | Principios activos de la AEMPS que el corrector reconoce, uno por línea | Sí |
| `src/librerias/` | Librerías de terceros (React, gráficas, jsPDF…) | **No** |
| `build.mjs` | El montador: junta las piezas en el archivo HTML | Rara vez |
| `pruebas/humo.mjs` | Pruebas automáticas en Chrome | Al añadir funciones |

## Compartir la app sin tus datos

```
npm run build:sin-datos
```

Genera `dist/Plantillas-clinicas-sin-datos.html`, con todo igual pero sin tu base clínica. Solo lleva los 3 ejemplos genéricos que trae la app.

## Notas

- Los nombres de muchas variables son cortos (`e`, `t`, `F`, `k`…) porque vienen de la versión comprimida original. Se pueden ir cambiando por nombres claros poco a poco, pieza a pieza.
- Las piezas `.js` no son módulos independientes. Se unen en orden dentro de un solo `<script>` y comparten variables, así que el orden de `src/pagina.html` importa.
- Plantillas y Notas comparten el organizador de categorías (`src/organizador/organizador.js`). Cada sección solo define cómo es su fila y dónde guarda sus datos.
- Para elegir un fármaco hay una sola pieza, `src/farmacos/selector.js`. Cualquier mejora de la lista (buscar, ordenar, avisos) se hace ahí y llega a las tres pantallas.
- La primera versión de este proyecto (v4.12.0) se comprobó contra el archivo original de la v4.11.2:
  - mismo programa nodo a nodo (1.031.422 nodos);
  - mismos estilos;
  - mismos datos;
  - las pruebas pasan en los dos.
