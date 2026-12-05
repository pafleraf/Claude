var KL = __incluirVersion(),
  qL = [
    {
      version: `4.18.0`,
      date: `2026-12-05`,
      title: `Cierre de la auditoría: traducciones, accesibilidad y limpieza`,
      tag: `Calidad`,
      summary: `Últimos puntos de la auditoría del código.`,
      changes: [
        {
          category: `Idioma`,
          text: `Traducidos al catalán los textos que faltaban (Redactar, Calculadoras, Configuración, «Copiar fármaco», fechas) y retiradas 150 entradas obsoletas del diccionario.`,
        },
        {
          category: `Accesibilidad`,
          text: `Textos secundarios, naranjas y verdes con contraste suficiente (WCAG AA) y etiquetas para lectores de pantalla en los cuadros de medicamentos y diccionario.`,
        },
        {
          category: `Privacidad`,
          text: `Aviso en Configuración cuando la app se abre desde un archivo: en Chrome otras páginas locales comparten su almacenamiento.`,
        },
        {
          category: `Corrección`,
          text: `Importar una plantilla que estaba en la papelera la saca de la papelera (ya no se duplica al restaurarla). Limpieza de código sin uso.`,
        },
      ],
    },
    {
      version: `4.17.0`,
      date: `2026-12-05`,
      title: `Política de seguridad y publicación con pruebas`,
      tag: `Seguridad`,
      summary: `La página solo puede conectarse a los correctores LanguageTool y cada versión nueva se publica únicamente si pasa todas las pruebas.`,
      changes: [
        {
          category: `Seguridad`,
          text: `Política de seguridad del contenido (CSP): ningún dato puede enviarse a servidores ajenos; solo se permiten LanguageTool público y local. También se aplica a las calculadoras.`,
        },
        {
          category: `Calidad`,
          text: `Publicación en tres pasos (montar → probar → publicar): si alguna prueba falla, la app no se sustituye.`,
        },
      ],
    },
    {
      version: `4.16.1`,
      date: `2026-12-05`,
      title: `Correcciones de la auditoría: fechas, guardado y copias de seguridad`,
      tag: `Seguridad`,
      summary: `Tres correcciones detectadas en la auditoría del código.`,
      changes: [
        {
          category: `Corrección`,
          text: `Las fechas cambiadas con el calendario se guardan por plantilla: al ir Atrás/Adelante en el navegador, otra plantilla ya no muestra una fecha que no es suya.`,
        },
        {
          category: `Corrección`,
          text: `Si el navegador no puede guardar (por ejemplo, disco lleno) se avisa siempre, también para notas, papelera, colores y fármacos; antes solo se avisaba de las plantillas.`,
        },
        {
          category: `Seguridad`,
          text: `Importar una copia de seguridad ya no puede activar un corrector que envíe el texto fuera del ordenador ni cambiar su dirección; si la copia lo pide, se avisa y se mantiene el corrector actual.`,
        },
      ],
    },
    {
      version: `4.16.0`,
      date: `2026-12-05`,
      title: `Fechas de las plantillas con calendario`,
      tag: `Plantillas`,
      summary: `Las fechas que aparecen en una plantilla se pueden pulsar para elegir otra en un calendario mínimo, con atajos de semanas.`,
      changes: [
        {
          category: `Nuevo`,
          text: `En la vista de una plantilla, cada fecha (26/02/2026, 6/2/26, 26-02-2026…) aparece subrayada; al pulsarla se abre un calendario con atajos de −4, −2, −1, +1, +2 y +4 semanas respecto a la fecha original y botón para volver a ella.`,
        },
        {
          category: `Interfaz`,
          text: `La fecha cambiada se resalta, conserva el formato original y se incluye al copiar o al usar la plantilla en Redactar; la plantilla guardada no cambia.`,
        },
      ],
    },
    {
      version: `4.15.0`,
      date: `2026-11-30`,
      title: `Papelera de plantillas`,
      tag: `Organización`,
      summary: `Las plantillas eliminadas van a una papelera, como las notas, desde donde se pueden restaurar o eliminar definitivamente.`,
      changes: [
        {
          category: `Nuevo`,
          text: `Eliminar una plantilla (o una categoría con sus plantillas) las mueve a la papelera; botón «🗑 Papelera» al final de la lista con Restaurar, Eliminar definitivamente y Vaciar.`,
        },
        {
          category: `Datos`,
          text: `La papelera se incluye en los respaldos (archivo y carpeta) y se mantiene al día entre pestañas abiertas; eliminar o restaurar se puede deshacer como cualquier otro cambio.`,
        },
      ],
    },
    {
      version: `4.14.0`,
      date: `2026-11-30`,
      title: `Un único organizador para Plantillas y Notas`,
      tag: `Organización`,
      summary: `Plantillas y Notas comparten el mismo organizador de categorías: árbol, colores, renombrar y eliminar funcionan igual en las dos secciones.`,
      changes: [
        {
          category: `Arquitectura`,
          text: `Nueva pieza src/organizador/organizador.js con categorías, colores heredados, renombrado, vaciado y pantallas de confirmación; eliminadas las dos copias que había en Plantillas y en Notas.`,
        },
        {
          category: `Interfaz`,
          text: `Mismos títulos de ayuda en los botones de categoría de las dos secciones («Renombrar la categoría», «Eliminar la categoría»).`,
        },
      ],
    },
    {
      version: `4.13.0`,
      date: `2026-11-30`,
      title: `Un único selector de fármacos en toda la app`,
      tag: `Fármacos`,
      summary: `Plantillas, Redactar y Notas eligen los fármacos con la misma lista pequeña y los mismos atajos, sacada solo del catálogo de Configuración.`,
      changes: [
        {
          category: `Interfaz`,
          text: `Retirado el panel grande del selector en Plantillas y en Redactar: en la vista de una plantilla se pulsa el hueco 💉 (o el fármaco ya puesto) y se abre la lista con buscador; desde ahí también se puede quitar.`,
        },
        {
          category: `Interfaz`,
          text: `Redactar funciona igual que Notas: «Fármaco:», «+++», «//», Ctrl+M o clic en un +++; el botón «💉 Fármaco» abre la lista en el cursor.`,
        },
        {
          category: `Arquitectura`,
          text: `Nueva pieza src/farmacos/selector.js con toda la lógica del selector; eliminado el código del panel antiguo y la tabla interna de posología sin uso.`,
        },
      ],
    },
    {
      version: `4.12.0`,
      date: `2026-11-30`,
      title: `Código fuente ordenado por piezas`,
      tag: `Interno`,
      summary: `La app se genera ahora a partir de un proyecto con el código legible y separado por piezas (plantillas, notas, fármacos, corrector, idioma, calculadoras y datos). Para quien la usa, funciona exactamente igual.`,
      changes: [
        {
          category: `Arquitectura`,
          text: `Proyecto «plantillas-clinicas» con montador (build.mjs) que produce el mismo archivo HTML único; versión en un solo sitio (package.json).`,
        },
        {
          category: `Arquitectura`,
          text: `Datos separados del código: base clínica, lista de fármacos predeterminados y lista AEMPS en archivos de texto editables; opción de montar la app sin la base clínica para compartirla.`,
        },
        {
          category: `Calidad`,
          text: `Pruebas automáticas en el navegador (plantillas, notas, redactar con corrector, calculadoras, configuración e idioma) para cada cambio.`,
        },
      ],
    },
    {
      version: `4.11.2`,
      date: `2026-11-28`,
      title: `Fármacos sin dosis añadida`,
      tag: `Fármacos`,
      summary: `Los fármacos se muestran e insertan exactamente como están en la lista de Configuración, sin dosis ni frecuencia añadidas.`,
      changes: [
        {
          category: `Corrección`,
          text: `Retirada la tabla interna de posología habitual que añadía dosis y frecuencia (p. ej. «125 mg sem.») en la lista de selección y al insertar el fármaco; solo se usa el texto del catálogo de Configuración.`,
        },
        {
          category: `Interfaz`,
          text: `La opción «Incluir posología habitual» solo aparece si algún fármaco del catálogo lleva posología propia tras «|».`,
        },
      ],
    },
    {
      version: `4.11.1`,
      date: `2026-11-28`,
      title: `Huecos de fármaco compactos`,
      tag: `Interfaz`,
      summary: `Los huecos de fármaco sin rellenar se muestran como una pequeña marca 💉 en lugar de un texto largo.`,
      changes: [
        {
          category: `Interfaz`,
          text: `Los huecos «+++» y «Fármaco:» pendientes pasan de «[+++ · Seleccionar 1.er fármaco arriba ↑]» a una marca 💉 (💉2 para el segundo fármaco); la explicación completa aparece al pasar el ratón y sigue siendo clicable.`,
        },
        {
          category: `Corrección`,
          text: `Las tarjetas de 1.er y 2.º fármaco del selector ocupaban unos 280 px de alto sin fármaco elegido (heredaban el margen de la pantalla vacía); ahora, mientras están vacías, se quedan en una franja compacta.`,
        },
      ],
    },
    {
      version: `4.11.0`,
      date: `2026-11-28`,
      title: `Inserción de fármacos en Notas clínicas con autocompletado en el texto`,
      tag: `Notas · Fármacos`,
      summary: `El selector de medicación deja de ocupar espacio encima de la nota: los fármacos se eligen en una lista pequeña que aparece junto al cursor.`,
      changes: [
        {
          category: `Interfaz`,
          text: `Retirado el panel fijo del selector dinámico en Notas clínicas (unos 400 px menos encima del texto).`,
        },
        {
          category: `Nuevo`,
          text: `Autocompletado de fármacos al escribir «+++», «//», «Fármaco:» o con Ctrl+M en cualquier punto de la nota, con filtro al teclear, etiqueta de vía, navegación con ↑↓, Intro y Esc, y opción de posología habitual.`,
        },
        {
          category: `Nuevo`,
          text: `Clic sobre un «+++» existente para rellenarlo desde el catálogo; Ctrl+M sobre un texto seleccionado lo sustituye por el fármaco elegido.`,
        },
      ],
    },
    {
      version: `4.10.3`,
      date: `2026-11-28`,
      title: `Fondo de color en las categorías de Notas clínicas`,
      tag: `Interfaz`,
      summary: `Las categorías de Notas clínicas muestran un fondo tenue de su color asignado, igual que los grupos de plantillas.`,
      changes: [
        {
          category: `Interfaz`,
          text: `Las categorías de notas con color asignado (propio o heredado) se pintan con un fondo suave de ese color y una franja lateral.`,
        },
      ],
    },
    {
      version: `4.10.2`,
      date: `2026-11-28`,
      title: `Fondo de color en los grupos de plantillas`,
      tag: `Interfaz`,
      summary: `Cada grupo o categoría de la lista de plantillas muestra un fondo tenue de su color asignado.`,
      changes: [
        {
          category: `Interfaz`,
          text: `Los grupos con color asignado (propio o heredado de la categoría superior) se pintan con un fondo suave de ese color y una franja lateral, para identificarlos de un vistazo.`,
        },
      ],
    },
    {
      version: `4.10.1`,
      date: `2026-11-27`,
      title: `Eliminación de la opción App HTML Autónoma en Configuración`,
      tag: `Interfaz`,
      summary: `Se retira la opción App HTML Autónoma del índice y de los accesos rápidos de Configuración.`,
      changes: [
        {
          category: `Interfaz`,
          text: `Eliminada la tarjeta y el acceso rápido «App HTML Autónoma»; los mensajes de la carpeta de respaldo ya no la mencionan.`,
        },
      ],
    },
    {
      version: `4.10.0`,
      date: `2026-11-27`,
      title: `Corrector local: fármacos AEMPS, nombres parecidos, estilo clínico y revisión incremental`,
      tag: `Corrector · Fase C`,
      summary: `El corrector reconoce los principios activos de la AEMPS, avisa de erratas en fármacos y de nombres que se prestan a confusión, propone términos clínicos en lugar de expresiones coloquiales y revisa solo las líneas que cambian.`,
      changes: [
        {
          category: `Fármacos`,
          text: `Lista de 2.757 principios activos de la AEMPS (CIMA): no se marcan como errata y se detectan sus erratas («metotrexto» → «metotrexato»).`,
        },
        {
          category: `Seguridad`,
          text: `Aviso de fármacos con nombres parecidos (pares de la lista ISMP, una vez por texto) y de metotrexato pautado a diario; se puede desactivar en Configuración.`,
        },
        {
          category: `Estilo`,
          text: `Sugerencias de terminología clínica para expresiones coloquiales en castellano y catalán («dolor de barriga» → «dolor abdominal», «mal de cap» → «cefalea»).`,
        },
        {
          category: `Rendimiento`,
          text: `Revisión incremental: solo se vuelven a analizar las líneas modificadas, lo que mantiene la escritura fluida en informes largos.`,
        },
      ],
    },
    {
      version: `4.9.0`,
      date: `2026-11-27`,
      title: `Corrector local con diccionarios completos de castellano y catalán`,
      tag: `Corrector · Fase B`,
      summary: `El motor 100% local incorpora los diccionarios Hunspell completos de castellano (RLA-ES) y catalán (Softcatalà), una lista de términos médicos y una regla general de concordancia de género y número.`,
      changes: [
        {
          category: `Corrector`,
          text: `Detección de erratas en cualquier palabra (no solo en las listas predefinidas), con sugerencias del diccionario completo; las faltas de tilde se avisan siempre.`,
        },
        {
          category: `Corrector`,
          text: `Lista de términos médicos y sufijos clínicos y farmacológicos para no marcar como errata el vocabulario sanitario.`,
        },
        {
          category: `Corrector`,
          text: `Concordancia general en castellano: determinante, sustantivo y adjetivo («la mano izquierdo» → «izquierda»).`,
        },
        {
          category: `Corrector`,
          text: `Menos avisos falsos: «Informo», «Confirmo» o «Solicito» en primera persona ya no se marcan como verbo en pasado.`,
        },
        {
          category: `Corrector`,
          text: `Carga de diccionarios en segundo plano (el catalán solo al escribir en catalán) y banco de pruebas ampliado a 26 casos.`,
        },
      ],
    },
    {
      version: `4.8.4`,
      date: `2026-11-27`,
      title: `Corrector local: vocabulario propio, unidades, siglas y banco de pruebas`,
      tag: `Corrector · Fase A`,
      summary: `El corrector aprende las palabras de tus plantillas y notas, recuerda los avisos ignorados, revisa unidades y siglas, y comprueba su funcionamiento con un banco de casos clínicos.`,
      changes: [
        {
          category: `Corrector`,
          text: `Vocabulario aprendido: las palabras presentes en al menos dos plantillas o notas no se marcan como erratas.`,
        },
        {
          category: `Corrector`,
          text: `Los avisos ignorados se guardan de forma permanente (también en el respaldo JSON) y se pueden volver a mostrar desde Configuración.`,
        },
        {
          category: `Corrector`,
          text: `Nuevas reglas de unidades y siglas: «850mg» → «850 mg», «c/8h» → «c/8 h», «mg/dl» → «mg/dL», «mmhg» → «mmHg», «H.T.A.» → «HTA».`,
        },
        {
          category: `Corrector`,
          text: `Menos avisos falsos: «inicio», «ingreso», «objetivo» y «practico» solo se marcan como verbo tras «se»; «mejoria» sugiere «mejoría».`,
        },
        {
          category: `Corrector`,
          text: `«Verificar rendimiento del motor» ejecuta un banco de 15 casos clínicos (ES/CA) y muestra los que fallan.`,
        },
      ],
    },
    {
      version: `4.8.3`,
      date: `2026-11-27`,
      title: `Estadísticas del corrector compactas`,
      tag: `Estadísticas`,
      summary: `Las estadísticas del corrector en Configuración se reducen a una sola línea con el total de correcciones, el tiempo ahorrado y el reparto por tipo.`,
      changes: [
        {
          category: `Mejora`,
          text: `Eliminación del gráfico, las tarjetas KPI y el lote de simulación; los contadores empiezan en cero sin datos de ejemplo.`,
        },
      ],
    },
    {
      version: `4.8.2`,
      date: `2026-11-27`,
      title: `Respaldo unificado en una carpeta persistente`,
      tag: `Respaldo`,
      summary: `El apartado Importar y exportar archivo de respaldo usa una única carpeta: el respaldo se exporta e importa en la misma carpeta, que queda guardada hasta elegir otra.`,
      changes: [
        {
          category: `Mejora`,
          text: `Unificación de la exportación e importación del respaldo JSON en la carpeta elegida, que se recuerda de forma permanente hasta seleccionar otra; si no hay carpeta, se solicita al exportar o importar.`,
        },
      ],
    },
    {
      version: `4.8.1`,
      date: `2026-11-23`,
      title: `Selector en Configuración para elegir el bloque de inicio por defecto al abrir la aplicación`,
      tag: `Bloque de Inicio`,
      summary: `Incorporación de un nuevo apartado en Configuración que permite elegir qué bloque se carga automáticamente al abrir la aplicación (Plantillas, Notas, Redactar o Calculadoras), con Plantillas seleccionado por defecto.`,
      changes: [
        {
          category: `Nuevo`,
          text: `Nuevo apartado «Bloque de inicio al abrir» en Configuración para seleccionar entre Plantillas (opción por defecto), Notas, Redactar o Calculadoras como pantalla inicial.`,
        },
        {
          category: `Mejora`,
          text: `Persistencia de la preferencia de bloque de inicio en el navegador, en los respaldos JSON y en la sincronización con Google Drive.`,
        },
      ],
    },
    {
      version: `4.8.0`,
      date: `2026-11-20`,
      title: `Calculadoras clínicas importables, actualizables y exportables como WebApps (.html)`,
      tag: `Calculadoras WebApp`,
      summary: `Sistema modular en el apartado Calculadoras para importar nuevas calculadoras o actualizar las existentes desde archivos .html autónomos, exportar cualquier calculadora como WebApp .html y sincronizarlas en Google Drive y respaldos JSON.`,
      changes: [
        {
          category: `Calculadoras`,
          text: `Importación y actualización de calculadoras clínicas mediante archivos .html autónomos con detección automática de metadatos y asistente para añadir nueva o actualizar existente editando título, categoría, descripción y etiquetas.`,
        },
        {
          category: `Calculadoras`,
          text: `Exportación directa de cualquier calculadora integrada a un archivo .html autónomo con metadatos embebidos y sincronización completa del catálogo de calculadoras en Google Drive y JSON.`,
        },
      ],
    },
    {
      version: `4.7.5`,
      date: `2026-11-20`,
      title: `Selector de notificaciones de escritorio para sincronización exitosa o con errores en Google Drive`,
      tag: `Notificaciones Drive`,
      summary: `Incorporación de un selector de notificaciones de escritorio en el panel de Google Drive con casillas independientes para avisos tras una sincronización exitosa o con errores (tanto manuales como automáticas).`,
      changes: [
        {
          category: `Nuevo`,
          text: `Selector de notificaciones de escritorio en Configuración (panel de Google Drive) con casillas independientes para recibir avisos tras una sincronización exitosa y ante errores de sincronización.`,
        },
        {
          category: `Mejora`,
          text: `Integración con la API nativa de notificaciones del sistema operativo en sincronizaciones manuales y automáticas, con solicitud de permisos y botón de prueba instantánea.`,
        },
      ],
    },
    {
      version: `4.7.4`,
      date: `2026-11-20`,
      title: `Medicamentos en primer lugar de Configuración e Historial de versiones ultracompacto`,
      tag: `Configuración Compacta`,
      summary: `Reorganización del apartado de Configuración situando Medicamentos asociados en primer lugar en la parte superior y compactando el Historial de versiones al final en una sola línea con la última versión y etiqueta desplegable «Historial».`,
      changes: [
        {
          category: `Mejora`,
          text: `El apartado de Medicamentos asociados aparece ahora en primer lugar en la parte superior de Configuración para un acceso clínico inmediato.`,
        },
        {
          category: `Mejora`,
          text: `Historial de versiones ultracompacto al final de Configuración que muestra únicamente la última versión y despliega el resto como listado de texto al pulsar la etiqueta «Historial».`,
        },
      ],
    },
    {
      version: `4.7.3`,
      date: `2026-11-20`,
      title: `Simplificación de la barra superior y centralización de Importar, Exportar y HTML Autónomo en Configuración`,
      tag: `Interfaz Limpia`,
      summary: `Eliminación de los botones de Importar, Exportar y HTML Autónomo de la esquina superior derecha para despejar la cabecera de trabajo, manteniendo estas opciones exclusivamente dentro del apartado de Configuración ('Carpeta de datos y respaldos' y 'App HTML Autónoma').`,
      changes: [
        {
          category: `Mejora`,
          text: `Cabecera superior derecha simplificada que conserva únicamente el selector bilingüe (ES/CA), el botón contextual Deshacer y el acceso rápido de estado de Google Drive.`,
        },
        {
          category: `Mejora`,
          text: `Centralización de las acciones de Importar archivo JSON, Exportar respaldo JSON y Descargar HTML Autónomo dentro del apartado Configuración → Carpeta de datos y respaldos.`,
        },
      ],
    },
    {
      version: `4.7.2`,
      date: `2026-11-20`,
      title: `Registro de las últimas 5 operaciones de sincronización en Google Drive`,
      tag: `Historial Sync Drive`,
      summary: `Incorporación de un registro persistente en el panel de sincronización de Google Drive que muestra las últimas 5 operaciones realizadas con su fecha, hora exacta y tipo de operación ('Subir', 'Descargar', 'Fusión automática').`,
      changes: [
        {
          category: `Nuevo`,
          text: `Panel de registro de actividad en Google Drive que almacena y visualiza las últimas 5 operaciones de sincronización con fecha (DD/MM/AAAA), hora (HH:MM:SS), cuenta asociada y etiqueta codificada por tipo ('Subir', 'Descargar', 'Fusión automática').`,
        },
        {
          category: `Mejora`,
          text: `Actualización en tiempo real del historial tras cada subida manual o periódica, descarga o fusión automática, con opción para limpiar el registro.`,
        },
      ],
    },
    {
      version: `4.7.1`,
      date: `2026-11-19`,
      title: `Intervalo configurable en minutos para la sincronización automática con Google Drive`,
      tag: `Auto-Sync Configurable`,
      summary: `Incorporación de un selector de intervalo de tiempo en minutos (con campo numérico libre y ajustes rápidos de 1, 5, 10, 15, 30 y 60 min) y opción para deshabilitar por completo la sincronización automática en el panel de Google Drive.`,
      changes: [
        {
          category: `Nuevo`,
          text: `Control de frecuencia de sincronización automática en el panel de Google Drive que permite definir cualquier intervalo en minutos (1 a 1440 min) o deshabilitar la sincronización automática para operar únicamente en modo manual.`,
        },
        {
          category: `Mejora`,
          text: `Temporizador periódico inteligente sincronizado con el intervalo elegido e indicador visual en tiempo real del estado y frecuencia de auto-sincronización.`,
        },
      ],
    },
    {
      version: `4.7.0`,
      date: `2026-11-16`,
      title: `Sincronización en la nube con cuenta de Google seleccionable (Google Drive)`,
      tag: `Google Drive Sync`,
      summary: `Integración de sincronización directa con Google Drive mediante OAuth 2.0 con selector de cuenta de Google, guardado automático en segundo plano al editar, botones manuales Subir/Descargar y asistente de resolución (Descargar, Subir o Fusionar) al vincular o cambiar de cuenta.`,
      changes: [
        {
          category: `Nuevo`,
          text: `Conexión y cambio de cuenta de Google en cualquier momento (selector oficial select_account) para sincronizar plantillas, notas, imágenes incrustadas, colores, catálogo de fármacos y diccionario en el archivo plantillas-clinicas-sync.json de tu Google Drive.`,
        },
        {
          category: `Nuevo`,
          text: `Asistente interactivo al conectar o cambiar de cuenta de Google cuando ya existen datos en la nube, permitiendo elegir entre Descargar de Google Drive, Subir los datos locales o Fusionar ambos inteligentemente sin pérdida de información.`,
        },
        {
          category: `Mejora`,
          text: `Sincronización automática en segundo plano tras cada edición (con opción de activar/desactivar) acompañada de botones manuales «Subir a Drive» y «Descargar de Drive» tanto en la barra superior como en Configuración.`,
        },
      ],
    },
    {
      version: `4.6.0`,
      date: `2026-11-16`,
      title: `Categorización de fármacos por vía de administración y etiquetas codificadas por color`,
      tag: `Vías y Etiquetas de Color`,
      summary: `Incorporación de categorizeMedicationRoute en medicationCatalog.ts para clasificar los fármacos insertados y del catálogo según su vía ('subcutánea', 'oral', 'intravenosa' u 'otra') y actualización del selector de medicación con etiquetas visuales codificadas por color.`,
      changes: [
        {
          category: `Nuevo`,
          text: `Función categorizeMedicationRoute en medicationCatalog.ts que clasifica cualquier fármaco según su vía ('subcutánea' SC, 'oral' VO, 'intravenosa' IV u 'otra' hospitalaria) y etiqueta semánticamente los fármacos insertados.`,
        },
        {
          category: `Mejora`,
          text: `Etiquetas de color codificadas por vía de administración en las tarjetas del selector de fármacos, en las ranuras de 1.er y 2.º fármaco seleccionado, en los filtros por vía y en la vista previa del documento (azul cielo para Subcutánea · SC, ámbar para Oral · VO y violeta para Intravenosa · IV).`,
        },
      ],
    },
    {
      version: `4.5.0`,
      date: `2026-11-16`,
      title: `Detección inteligente de marcadores «+++» y «Fármaco:» con asignación secuencial de hasta 2 fármacos`,
      tag: `Marcadores +++ y Fármaco:`,
      summary: `Activación condicional del selector dinámico de medicación cuando una plantilla o nota contiene «+++» o «Fármaco:», sustituyendo «+++» por el fármaco elegido e insertándolo a continuación de «Fármaco:», con soporte para 2 fármacos distintos por plantilla y botón rápido «+Fármaco (+++)» en la barra de edición.`,
      changes: [
        {
          category: `Nuevo`,
          text: `Detección automática de marcadores «+++» (sustitución directa por el fármaco) y «Fármaco:» (inserción a continuación del texto) tanto en Plantillas como en Notas y Redactar.`,
        },
        {
          category: `Mejora`,
          text: `Asignación secuencial de hasta 2 fármacos diferentes por plantilla (el 1.er hueco usa el Fármaco 1 y el 2.º hueco usa el Fármaco 2) y visualización condicional del selector únicamente cuando el documento contiene «+++» o «Fármaco:».`,
        },
        {
          category: `Nuevo`,
          text: `Botón rápido «+Fármaco (+++)» en la barra de herramientas de formato para insertar el marcador «+++» con un clic y salto rápido con tecla F2.`,
        },
      ],
    },
    {
      version: `4.4.0`,
      date: `2026-11-16`,
      title: `Impresión directa de Notas clínicas autoajustada a 1 página DIN A4 vertical`,
      tag: `Impresión A4`,
      summary: `Incorporación del botón «Imprimir A4» en la barra de formato de escritura de Notas clínicas (y atajo Ctrl+P) con motor de autoescalado proporcional para adaptar textos, tablas e imágenes a una única página en formato DIN A4 vertical.`,
      changes: [
        {
          category: `Nuevo`,
          text: `Botón «Imprimir A4» integrado en la barra de herramientas de formato de escritura de Notas clínicas (y soporte mediante Ctrl+P / Cmd+P) para lanzar la impresión directa del documento.`,
        },
        {
          category: `Mejora`,
          text: `Cálculo dinámico de dimensiones y escala proporcional automática sobre lienzo DIN A4 vertical (210 × 297 mm) para garantizar que el título, el contenido enriquecido, las tablas y las imágenes redimensionadas encajen en una sola página sin cortes.`,
        },
        {
          category: `Arquitectura`,
          text: `Hoja de impresión dedicada (#a4-print-stage) con reglas @page { size: A4 portrait; margin: 10mm } y soporte bilingüe Castellano / Català.`,
        },
      ],
    },
    {
      version: `4.3.0`,
      date: `2026-11-16`,
      title: `Redimensionado interactivo de imágenes con esquinas activas en Notas clínicas`,
      tag: `Imágenes en Notas`,
      summary: `Al insertar o hacer clic sobre cualquier imagen en el apartado de Notas se activa un marco interactivo con 4 esquinas de arrastre para agrandarla o reducirla libremente, con indicador de dimensiones en tiempo real y persistencia automática.`,
      changes: [
        {
          category: `Nuevo`,
          text: `Marco de selección con 4 esquinas activas (superior-izquierda, superior-derecha, inferior-izquierda e inferior-derecha) al pulsar o insertar cualquier imagen en Notas clínicas para estirarla y ajustar su tamaño con el ratón o pantalla táctil.`,
        },
        {
          category: `Mejora`,
          text: `Indicador flotante de dimensiones en vivo (ancho × alto en píxeles) durante el estirado manteniendo la proporción original (o libre manteniendo pulsada la tecla Shift), acompañado de accesos rápidos de escala (25%, 50%, 75%, 100%, tamaño original y eliminar).`,
        },
        {
          category: `Arquitectura`,
          text: `Persistencia automática del tamaño personalizado (data-w, data-h y estilo CSS) en el motor de sanitización HTML, almacenamiento local IndexedDB, respaldos JSON y sincronización entre pestañas.`,
        },
      ],
    },
    {
      version: `4.2.0`,
      date: `2026-11-12`,
      title: `Selector dinámico de medicación con autocompletado clínico en vivo y base de datos por defecto`,
      tag: `Medicación Dinámica`,
      summary: `Transformación del selector de fármacos en un motor dinámico e instantáneo con buscador por principio activo o marca comercial, conmutador de posología habitual, modo dual para plantillas SWITCH (Fármaco actual y Fármaco previo) y precarga por defecto de la base de datos clínica de Reumatología.`,
      changes: [
        {
          category: `Nuevo`,
          text: `Barra clínica dinámica de medicación en Plantillas y Redactar con buscador instantáneo por principio activo o marca comercial (Hyrimoz, Cosentyx, Tremfya, Rinvoq, Simponi, Mounjaro…) y filtros rápidos por vía de administración (Subcutánea SC, Oral VO, Intravenosa IV).`,
        },
        {
          category: `Mejora`,
          text: `Autocompletado contextual en vivo sobre la plantilla activa: rellena automáticamente «Fármaco:», «Fármaco actual:», «Fármaco previo:» y los huecos internos del texto (formación de administración, suspensión previa, planificación SWITCH), con opción de incluir o excluir la posología habitual en un clic.`,
        },
        {
          category: `Arquitectura`,
          text: `Base de datos clínica de Reumatología integrada por defecto al iniciar la aplicación (24 plantillas especializadas, 6 notas clínicas, 3 imágenes en IndexedDB, colores de categorías y 33 fármacos biológicos, JAKi y osteometabólicos con posologías).`,
        },
      ],
    },
    {
      version: `4.1.0`,
      date: `2026-11-12`,
      title: `Selector de idioma global persistente (Castellano / Català) unificado en toda la WebApp`,
      tag: `Idioma Global ES/CA`,
      summary: `Incorporación de un selector global y persistente de idioma (ES / CA) en la barra superior que gobierna toda la interfaz de la aplicación, el corrector ortográfico local y las calculadoras clínicas, eliminando selectores duplicados.`,
      changes: [
        {
          category: `Nuevo`,
          text: `Selector segmentado global «ES | CA» en la cabecera superior con traducción instantánea de toda la interfaz (menú lateral, vistas de Plantillas, Notas, Redactar, Calculadoras, Estadísticas Recharts y Configuración).`,
        },
        {
          category: `Calculadoras`,
          text: `Eliminación del selector de idioma duplicado dentro de la Calculadora FIQ, PHQ-9 e ICAF y sincronización automática en vivo con el selector global de la aplicación.`,
        },
        {
          category: `Arquitectura`,
          text: `Persistencia unificada del idioma en IndexedDB, localStorage, respaldos JSON y sincronización multi-pestaña mediante BroadcastChannel, gobernando también el idioma activo del motor ortográfico local.`,
        },
      ],
    },
    {
      version: `4.0.0`,
      date: `2026-11-12`,
      title: `Integración transversal de módulos, rutas hash completas y respaldo integral`,
      tag: `Integración v4.0`,
      summary: `Revisión integral del código, conexión directa de Calculadoras con Notas, Plantillas y Redactar, enrutamiento hash completo en todas las vistas, corrección del buscador contextual y respaldo JSON / sincronización multi-pestaña de todos los módulos.`,
      changes: [
        {
          category: `Calculadoras`,
          text: `Integración transversal con el resto de apartados: ahora la nota generada por cualquier calculadora puede enviarse a «Redactar», guardarse directamente como nota clínica en «Notas» (con título y puntuaciones autodetectadas) o convertirse en una nueva plantilla reutilizable en «Plantillas».`,
        },
        {
          category: `Arquitectura`,
          text: `Enrutamiento URL hash completo (#t=, #n=, #c=, #comp y #cfg=<sección>) con soporte para historial del navegador (adelante/atrás) y corrección del buscador superior (#gq) al pulsar Enter o Escape en Calculadoras, Notas y Configuración.`,
        },
        {
          category: `Mejora`,
          text: `Respaldo JSON y sincronización multi-pestaña (BroadcastChannel) ampliados para incluir configuración y diccionario médico personal del corrector, estadísticas de uso, calculadora activa e historial de versiones.`,
        },
        {
          category: `Motor Local`,
          text: `Depuración del léxico médico bilingüe (ES/CA) e incorporación de terminología específica de escalas clínicas (FIQ, PHQ-9, ICAF, HAQ, DAS28, BASDAI, BASFI, ASDAS, alodinia, hiperalgesia, catastrofización).`,
        },
      ],
    },
    {
      version: `3.9.0`,
      date: `2026-11-12`,
      title: `Panel lateral de navegación rápida por categorías en Configuración`,
      tag: `Navegación y UX`,
      summary: `Sustitución del árbol de plantillas en la barra lateral izquierda cuando se está en Configuración por un índice estructurado de categorías y secciones de ajuste con salto rápido y buscador propio.`,
      changes: [
        {
          category: `Nuevo`,
          text: `Panel lateral contextual «Configuración» organizado en tres bloques: Analítica y Control de Versiones, Motor Lingüístico y Vademécum, y Portabilidad y Almacenamiento.`,
        },
        {
          category: `Mejora`,
          text: `Salto rápido sincronizado entre los elementos del panel lateral, las píldoras superiores y el desplazamiento suave hacia cada tarjeta de configuración.`,
        },
        {
          category: `Mejora`,
          text: `Filtrado instantáneo de secciones y ajustes desde la barra de búsqueda superior («Buscar en configuración…»).`,
        },
      ],
    },
    {
      version: `3.8.0`,
      date: `2026-11-12`,
      title: `Registro persistente de versiones e historial desplegable en Configuración`,
      tag: `Control de versiones`,
      summary: `Sistema constante y persistente de control de versiones en almacenamiento local (IndexedDB / localStorage) y respaldos JSON, con historial completo desplegable en Configuración.`,
      changes: [
        {
          category: `Nuevo`,
          text: `Historial de versiones desplegable en la vista de Configuración con detalle cronológico de cada actualización y etiquetas por área funcional.`,
        },
        {
          category: `Arquitectura`,
          text: `Persistencia automática del registro de versiones (plantillas_changelog) en IndexedDB, localStorage y archivos de exportación JSON.`,
        },
        {
          category: `Mejora`,
          text: `Acceso directo al historial de cambios pulsando sobre el indicador de versión (v3.8.0) en la barra lateral inferior y opción para registrar hitos propios.`,
        },
      ],
    },
    {
      version: `3.7.0`,
      date: `2026-11-12`,
      title: `Nuevo apartado lateral de Calculadoras Clínicas (FIQ, PHQ-9 e ICAF)`,
      tag: `Calculadoras`,
      summary: `Creación de la sección dedicada de Calculadoras en la barra lateral izquierda e integración completa de la Calculadora FIQ, PHQ-9 e ICAF con soporte bilingüe (ES/CA) y exportación PDF.`,
      changes: [
        {
          category: `Calculadoras`,
          text: `Nuevo icono y panel lateral «Calculadoras» con catálogo clínico extensible organizado por especialidades y buscador instantáneo.`,
        },
        {
          category: `Calculadoras`,
          text: `Integración de la Calculadora FIQ (Fibromyalgia Impact Questionnaire), PHQ-9 (Patient Health Questionnaire-9) e ICAF (Índice Combinado de Afectación en Fibromialgia) con modo de cálculo rápido y generación de informe PDF.`,
        },
        {
          category: `Mejora`,
          text: `Barra de flujo clínico directo para enviar la nota generada por la calculadora al editor «Redactar» (con revisión ortográfica local), copiarla con formato o reiniciar para un paciente nuevo.`,
        },
      ],
    },
    {
      version: `3.6.0`,
      date: `2026-11-12`,
      title: `Estadísticas del corrector con Recharts y motor 100% Local por defecto`,
      tag: `Estadísticas y Privacidad`,
      summary: `Panel visual de analítica del corrector local en Configuración y establecimiento incondicional del motor híbrido Client-Side como opción predeterminada en toda la aplicación.`,
      changes: [
        {
          category: `Estadísticas`,
          text: `Nueva sección «Estadísticas del corrector» en Configuración con gráfico de barras interactivo (Recharts) que muestra errores corregidos y segundos ahorrados por categoría.`,
        },
        {
          category: `Estadísticas`,
          text: `Indicadores clave (KPI) en tiempo real: total de errores corregidos, tipo de corrección más frecuente (Ortografía, Gramática o Estilo) y tiempo total ahorrado.`,
        },
        {
          category: `Motor Local`,
          text: `Configuración del motor híbrido 100% Local (Client-Side) con modo estricto y detección automática ES/CA como opción por defecto en Redactar, Plantillas y Notas.`,
        },
      ],
    },
    {
      version: `3.5.0`,
      date: `2026-11-12`,
      title: `Motor híbrido de corrección ortográfica, gramatical y médica 100% local`,
      tag: `Motor Clínico Local`,
      summary: `Arquitectura lingüística híbrida ejecutada íntegramente en memoria RAM del navegador sin envío de datos a servidores externos, garantizando privacidad clínica y latencia de ~1 ms.`,
      changes: [
        {
          category: `Motor Local`,
          text: `Léxico médico ampliado en castellano y catalán: patologías, síndromes, anatomía, exploración física, pruebas complementarias, siglas clínicas y vademécum sincronizado.`,
        },
        {
          category: `Motor Local`,
          text: `Motor prosódico de acentuación general (agudas, llanas, esdrújulas, hiatos médicos en -logía, -patía, -metría, -scopía, -grafía) y resolución contextual de tildes diacríticas.`,
        },
        {
          category: `Motor Local`,
          text: `Reglas de concordancia gramatical (género/número en sintagmas nominales clínicos), eufonía (el/un + área/alta/asa) y módulo específico de catalán médico (apostrofación, contracciones, pronombres débiles y barbarismos).`,
        },
        {
          category: `Arquitectura`,
          text: `Generador de sugerencias por distancia de edición Damerau-Levenshtein ponderada y exportación de la aplicación en un único archivo HTML autónomo.`,
        },
      ],
    },
    {
      version: `3.2.1`,
      date: `2025-05-10`,
      title: `Selector rápido de medicamentos biológicos y sintéticos dirigidos`,
      tag: `Vademécum`,
      summary: `Integración de lista personalizable de fármacos habituales en consulta para copia rápida o inserción directa en el texto clínico.`,
      changes: [
        {
          category: `Nuevo`,
          text: `Selector desplegable de medicamentos asociados en la vista de plantillas y en el editor Redactar.`,
        },
        {
          category: `Mejora`,
          text: `Gestión editable de la lista de medicamentos desde Configuración con opción de restaurar los 29 fármacos predeterminados.`,
        },
      ],
    },
    {
      version: `3.2.0`,
      date: `2025-04-28`,
      title: `Sincronización con carpeta local (Google Drive / OneDrive) y notas con imágenes`,
      tag: `Almacenamiento`,
      summary: `Soporte para File System Access API y captura de imágenes comprimidas en WebP dentro del bloc de Notas clínicas.`,
      changes: [
        {
          category: `Nuevo`,
          text: `Conexión directa con carpeta local sincronizada con Google Drive o OneDrive y opción de autoexportación tras cada cambio.`,
        },
        {
          category: `Nuevo`,
          text: `Inserción y compresión automática de imágenes en Notas clínicas almacenadas en IndexedDB con recolector de imágenes huérfanas.`,
        },
      ],
    },
    {
      version: `3.1.0`,
      date: `2025-04-12`,
      title: `Bloc de Notas clínicas, papelera y colores por categoría`,
      tag: `Notas y Organización`,
      summary: `Incorporación del módulo de Notas clínicas independientes y personalización cromática de categorías y subcategorías.`,
      changes: [
        {
          category: `Nuevo`,
          text: `Sección de Notas clínicas con guardado automático, fijado de favoritas, categorías jerárquicas y papelera de reciclaje.`,
        },
        {
          category: `Mejora`,
          text: `Selector de color personalizado por categoría con herencia automática en subcategorías y reordenación mediante arrastrar y soltar.`,
        },
      ],
    },
    {
      version: `3.0.0`,
      date: `2025-03-20`,
      title: `Editor clínico enriquecido, tablas dinámicas y salto de campos F2`,
      tag: `Base v3`,
      summary: `Rediseño integral de la interfaz con soporte de formato enriquecido (HTML sanitario), creación de tablas clínicas y navegación rápida por campos pendientes (___).`,
      changes: [
        {
          category: `Nuevo`,
          text: `Editor enriquecido con soporte de negrita, cursiva, subrayado, listas anidadas, tablas clínicas y salto con tecla F2 entre marcadores ___.`,
        },
        {
          category: `Arquitectura`,
          text: `Almacenamiento local resiliente en IndexedDB con copias automáticas diarias y sincronización instantánea entre pestañas mediante BroadcastChannel.`,
        },
      ],
    },
  ];
function JL(e) {
  let t = /* @__PURE__ */ new Map();
  if (Array.isArray(e))
    for (let n of e) n && typeof n.version == `string` && n.version.trim() && t.set(n.version.trim(), n);
  for (let e2 of qL) t.set(e2.version, e2);
  return Array.from(t.values()).sort((e2, t2) =>
    t2.version.localeCompare(e2.version, void 0, { numeric: true, sensitivity: `base` }),
  );
}
