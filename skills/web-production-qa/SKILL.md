---
name: web-production-qa
description: Auditar exhaustivamente una web en producción contra Figma, componente a componente y módulo a módulo en escritorio, móvil y estados interactivos, y registrar incidencias verificadas en Notion y Figma. Usar ante una petición de QA web, contraste producción–Figma, revisión visual/funcional o registro de bugs de una web.
---

# web-production-qa

## Resultado

Entregar un QA trazable hasta el diseño fuente. Cada ruta queda cubierta por una matriz que enlaza frame de Figma, viewport, módulo, componente y estado con una de estas salidas: `OK`, `Incidencia`, `No especificado` o `Bloqueado`. No declarar un QA completo mientras la matriz tenga celdas sin revisar.

Una diferencia es una incidencia solo tras comprobarla en producción y en la referencia aplicable. La precisión importa: captura, mide y contrasta la discrepancia más pequeña que sea perceptible, funcional o semánticamente relevante; no conviertas diferencias de antialiasing o carga transitoria en bugs.

## Inicio

En el primer mensaje de una ejecución nueva, pedir juntas estas cuatro entradas; no volver a preguntar por las que ya estén en el contexto:

1. URL de producción que se va a evaluar.
2. URL de Figma con los últimos diseños.
3. URL de Figma de la página o lienzo donde se documentará el QA.
4. URL de Notion para el registro, opcional.

Si no hay una página de QA en Figma, preguntar dónde crear la sección de evidencia antes de evaluar. Si no hay URL de Notion, comunicar que se creará una página de QA con la tabla indicada en [el esquema de Notion](references/notion-qa-schema.md). Si no existe una sesión de navegador autenticada, pedir al usuario que la abra antes de intentar escribir.

Antes de escribir fuera del entorno local, confirmar el destino: primero el lienzo o página de QA de Figma y después, si procede, la página/base de Notion. No modificar las pantallas fuente de Figma; las evidencias viven en un lienzo o sección de QA separado.

Antes de evaluar, lee los QA anteriores: las secciones ya creadas en la página de QA de Figma y las filas del registro de Notion. Lo que ya está reportado no se repite; el nuevo QA continúa la numeración del registro (si la última fila es `QA-08`, la primera incidencia nueva es `QA-09`) y cada tarjeta de Figma lleva el mismo número que su fila.

Los hallazgos que aporte el usuario durante el QA entran en él: verifica cada uno en producción, añádelo con su evidencia y, si la medición no lo reproduce, inclúyelo igualmente con una nota que diga qué se midió. Separa lo que es trabajo del equipo de diseño (frames que faltan, assets de mala calidad, decisiones pendientes) en una tarjeta «Para diseño», fuera de las incidencias de desarrollo.

## Matriz de cobertura

Lee [la matriz de cobertura](references/coverage-matrix.md) antes de navegar. Es el registro de trabajo: constrúyela antes de probar y ciérrala antes de informar resultados.

1. Lee Figma antes de evaluar. Para cada página y breakpoint, identifica el frame fuente, todos sus módulos, componentes reutilizados, variantes y estados diseñados. Carga `figma-use` antes de cualquier escritura con `use_figma`.
2. Descubre el alcance público real: sitemap, navegación, enlaces internos, CMS y rutas alcanzables. Declara qué rutas se excluyen y por qué.
3. Mapea cada frame de Figma contra su ruta de producción y registra sus dimensiones reales. Usa el ancho de Figma; solo usa 1440 px y 375 px cuando el diseño no lo defina. Revisa además 1024, 768 y el tramo 600–767 px (625) aunque no tengan frame: sus roturas son incidencias con el desktop como referencia, y la falta de diseño va a «Para diseño».
4. Descompón cada pantalla completa en zonas y módulos visibles. Después lista los componentes interactivos que contiene cada módulo. Un componente repetido se prueba en cada contexto que altere contenido, fondo, ancho, estado o comportamiento.

La matriz debe conservar los enlaces a Figma y producción. Una ruta sin frame, un módulo sin equivalente, un comportamiento no diseñado o un estado no alcanzable no se omite: se declara como `No especificado` o `Bloqueado`, con la razón.

## Ejecución: pasadas de alta fidelidad

Realiza las pasadas en este orden para cada ruta y viewport. Espera a que carguen tipografías, imágenes, animaciones y carga diferida antes de capturar; desplázate hasta el final y vuelve a inspeccionar elementos con lazy load. Repite la captura en estado estable y, cuando ayude, con movimiento reducido.

### 1. Pantalla y módulos

Compara el frame entero y después cada módulo, de arriba abajo. Revisa estructura, orden, visibilidad, anchuras, alturas, contenedores, alineación, gap, padding, fondo, borde, radio, sombras, recortes, imágenes, iconos, copy, tipografía, color y jerarquía. Contrasta la posición sticky/fixed, los cambios de orden y los elementos que aparecen o desaparecen entre breakpoints.

Usa capturas comparables y una superposición, medición del DOM o regla visual cuando permita detectar diferencias pequeñas. Aísla una incidencia por corrección: no agrupar bajo "diseño distinto" varias discrepancias de módulos o controles.

La comparación visual no basta: mide siempre, siguiendo [la medición](references/measurement.md) con los scripts de `scripts/`. En cada ruta y viewport, extrae de producción los estilos computados de todos los textos visibles (familia, tamaño, peso, interlineado, tracking, color, alineación, posición y ancho) y de cada contenedor y control (padding, margin, gap, ancho, alto, fondo, borde, radio). Lee los mismos valores de los nodos de Figma y empareja por contenido del texto. Registra toda diferencia de tamaño o peso, de interlineado mayor de 0,5 px, de tracking mayor de 0,2 px, de color en hex y de posición o espaciado mayor de 3 px. La pasada termina cuando cada página y viewport tiene su comparación de textos y cada diferencia está confirmada o descartada con una captura lado a lado.

### 2. Componentes y contenido

Para cada componente de la matriz, confirma su variante, contenido, assets, tamaño, estados disponibles y contexto. Cubre al menos:

- Cabecera, navegación, menús multinivel, buscador, breadcrumbs, CTAs y controles de idioma/perfil.
- Hero, cards, listados, grids, carruseles, tabs, acordeones, filtros, paginación, vídeo y embeds cuando existan.
- Formularios: label, ayuda, obligatorio, placeholder, validación, error, éxito, reset y prevención de doble envío, sin enviar datos reales.
- Modales, banners, cookies, avisos, tooltips, notificaciones, chat y cualquier capa superpuesta.
- Footer, enlaces legales/sociales, suscripción y destinos externos.

Comprueba títulos, metadatos, idioma, imágenes alternativas, landmarks, relaciones label–campo y destinos de enlace. Registra como incidencia una discrepancia de copy, asset o SEO aunque no cambie la composición. Revisa también:

- El destino de cada enlace de contenido, no solo los del footer: CTAs de texto, «ver más», tarjetas y enlaces de módulos que apuntan a la home, a `#` o a un host de desarrollo.
- El idioma de lo que genera el CMS: fechas, meses, mensajes de formulario, autor (un usuario de WordPress en lugar del firmante del diseño).
- Que el contenido del CMS sea el del diseño: personas y cargos de los equipos, logos por sector o medio, textos legales con la entidad correcta, entradas duplicadas o de prueba.
- Densidad y proporción de cada imagen (pixelado en pantallas 2x, deformación) y animaciones de entrada con retardos desiguales dentro de un mismo grupo.

### 3. Estados, interacción y teclado

Prueba los estados que Figma muestra y los que la interfaz expone: reposo, hover, active/pressed, foco con teclado y `:focus-visible`, disabled, selected, loading, vacío, error, éxito, abierto/cerrado y hover de enlaces. Para controles que abren contenido, comprueba clic, `Enter`, `Space` cuando aplique, `Escape`, clic fuera, retorno de foco, bloqueo de scroll y atributos ARIA visibles en el DOM.

Recorre el flujo completo con teclado: skip link si existe, orden de tabulación, foco perceptible, ausencia de trampas y cierre de overlays. No presupongas variantes que el control no puede tener; marca su estado como `No aplicable` en la matriz.

El hover se comprueba por clase de enlace, no solo en los CTAs: menú superior, enlaces y redes del footer, enlaces de texto, enlaces de contacto y botones secundarios. Una clase sin ninguna regla `:hover` que la alcance es una incidencia aunque Figma no dibuje ese estado. En modales, comprueba el overlay contra el diseño, que el foco entre en el primer campo al abrir y vuelva al botón al cerrar, y el bloqueo de scroll.

### 4. Responsive y resiliencia

Repite los módulos que cambian de forma en todos los tamaños documentados, incluido el paso de escritorio a móvil. Comprueba scroll horizontal, recortes, áreas táctiles, teclado móvil, imágenes responsivas, texto largo, zoom 200 % y orientación si el producto lo soporta. Revisa errores de consola, recursos fallidos y destinos rotos, sin elevar avisos de terceros sin impacto observable.

## Criterio de incidencia

Registra solo hallazgos reproducibles. Cada incidencia necesita:

- Ruta, viewport, módulo/componente, estado y pasos de reproducción.
- Resultado esperado, con el frame o nodo de Figma aplicable cuando exista.
- Resultado observado e impacto.
- Tipo: visual, funcional, accesibilidad, contenido, rendimiento o metadatos/SEO.
- Prioridad basada en impacto y alcance; usa las opciones ya existentes en Notion. Si se crea la tabla, usa `Crítica`, `Alta`, `Media` o `Baja`.
- Captura de producción. Para diferencia visual, sitúala junto a la referencia Figma; para interacción, muestra el estado que permite reproducirla.

No inventes el comportamiento esperado de una interacción sin definición. Describe el efecto comprobable, márcalo como decisión pendiente y separa esa falta de definición de cualquier fallo de implementación observable.

## Evidencia en Figma

Cuando el usuario pida documentación en Figma, sigue [el tablero de QA](references/figma-board.md): evidencias recortadas y revisadas en hoja de contactos, tablero construido con `scripts/figma-board.tpl.js`, capturas subidas a sus rectángulos y verificación final.

1. Inspecciona primero el nodo de destino y conserva cualquier edición manual ya presente; vuelve a leerlo antes de cada escritura, porque el usuario edita el tablero mientras trabajas.
2. Lee la [guía de comentarios para desarrollo](references/developer-comments.md) antes de redactar anotaciones o filas de Notion.
3. Crea o actualiza una sección de QA separada. En su cabecera incluye el título, el alcance y dos accesos visuales: `Ver producción`, que enlaza a la URL auditada, y `Abrir Notion`, que enlaza al registro cuando exista. Hazlos enlaces clicables reales cuando la herramienta lo permita, con icono de enlace externo y apariencia de botón o chip con contraste, borde/fondo, padding y estado de enlace; no muestres URLs sin formato. Omite `Abrir Notion` cuando no haya registro.
4. Añade un bloque por incidencia: identificador, severidad, resumen, Figma a la izquierda y producción a la derecha. Todos los textos nuevos del tablero, las tarjetas, la cabecera y las anotaciones usan `Proeduca Sans`; reutiliza el estilo del fichero si ya existe y no lo sustituyas por una fuente de sistema.
5. Construye todos los contenedores nuevos con auto layout: tablero y tarjetas en vertical; cabecera, comparativas, filas y anotaciones en horizontal cuando agrupen elementos en paralelo. Usa padding, gap y reglas de crecimiento del auto layout; las columnas de referencia y producción deben ajustarse dentro de su fila, en lugar de posicionarse con coordenadas. Solo las flechas o anotaciones realmente superpuestas pueden usar posicionamiento absoluto.
6. Sube las capturas de producción como assets y usa los screenshots/frames de Figma como referencia. Añade junto a cada hallazgo una anotación breve etiquetada `Cambio`, con el texto de corrección de la guía. No sustituyas componentes ni frames de diseño aprobados.
7. Vuelve a leer o capturar el tablero resultante y comprueba que conserva `Proeduca Sans`, los enlaces visibles de cabecera, las columnas separadas por un gap visible y su estructura al redimensionar una tarjeta. Si la sesión de Figma es larga, pide al usuario que confirme visualmente cada bloque de escritura antes de continuar.

## Registro en Notion

Lee [el esquema de Notion](references/notion-qa-schema.md) antes de escribir.

- Con una URL de Notion: inspecciona su tabla y sus opciones de select antes de crear filas. Crea una página/fila por incidencia y completa todas las columnas requeridas; no dejes vacíos `Link Issue`, `Prioridad` ni `Tipo`. El identificador de cada fila es el mismo número que su tarjeta de Figma.
- Si el conector de Notion no ve la página (404 o búsqueda vacía), escribe desde el navegador del usuario siguiendo [Notion desde el navegador](references/notion-browser.md). Un CSV para importar solo sirve de respaldo, no sustituye al registro.
- Sin URL de Notion: crea una página de QA y una tabla siguiendo el esquema. Comunica al usuario la URL creada.
- Escribe en `Comentarios Producto` el mismo mensaje de corrección simple que aparece en Figma, siguiendo la [guía de comentarios para desarrollo](references/developer-comments.md). Incluye ruta, viewport y evidencia en una segunda frase breve; evita que la investigación técnica sustituya a la instrucción de corrección.
- Tras crear o editar, recarga la página y verifica que todas las incidencias persisten. Espera a que Notion guarde antes de cerrar una página recién creada.

## Cierre

Entrega la matriz cerrada o lista explícitamente sus celdas `No especificado` y `Bloqueado`. Resume rutas, módulos, componentes, viewports y estados cubiertos; separa los hallazgos por prioridad e indica qué no se pudo comprobar. Enlaza Notion y el tablero de Figma cuando existan. Indica explícitamente si no se modificó Figma o Notion por falta de autorización o sesión. Mueve la carpeta de trabajo `.qa-tmp/` del repo al scratchpad de la sesión antes de terminar.
