# Medición producción ↔ Figma

Método de la pasada 1: cada diferencia sale de un número medido en los dos lados, y una captura lado a lado la confirma antes de reportarla. Los scripts viven en [`../scripts/`](../scripts/).

## Preparación

- **Carpeta de trabajo.** El MCP `chrome-devtools` solo lee y escribe ficheros dentro de las raíces del workspace (`sourcePath`, `filePath`). Trabaja en `<repo>/.qa-tmp/`, copia allí los scripts y, al cerrar, mueve la carpeta al scratchpad de la sesión. Nada de `.qa-tmp` se commitea.
- **Python con PIL.** `python3 -I` aísla el `site-packages` del usuario y PIL deja de importarse: ejecuta los scripts propios con `python3` normal.
- **Viewports.** Desktop `1440x900x2` (resolución real de retina). Mobile `375x812x1,mobile,touch`: a DPR 2 las páginas largas superan los 16 384 px de captura y se repiten. Tablet `768x1024x1`, tramo intermedio `625x900x1` y `1024`, aunque Figma no tenga frames: sus roturas se reportan con el desktop como referencia y la falta de diseño va a «Para diseño».

## Inventario Figma

1. `get_metadata` de la sección de diseños suele superar el límite y se guarda en fichero: extrae del XML los frames de primer nivel (id, nombre, x, y, tamaño) con Python.
2. Lee con `use_figma` los textos de las cabeceras (`section-header-padre` o similares) para saber qué columna es cada página y qué frames están bajo la cabecera pedida («Nuevo diseño»). Empareja cada frame con su ruta y su viewport.
3. Descarga con `get_screenshot` (`contentsOnly: true`, `maxDimension` = alto del frame) la captura completa de cada frame.

## Producción, por ruta y viewport

1. `navigate_page` y después `evaluate_script` con `extract-styles.js` y `filePath` → `<pagina>-<ancho>.json`. El script recorre la página despacio (350 px cada 220 ms) para que terminen las animaciones de entrada (AOS) y la carga diferida; un texto con opacidad 0 no se mide.
2. `take_screenshot` con `fullPage: true` justo después, cuando las animaciones ya se han disparado.
3. El JSON trae `texts` (texto, x, y, ancho, fuente, tamaño, peso, interlineado, tracking, color), `boxes` (enlaces, botones y campos con padding, fondo, radio y borde) y `mods` (secciones con y, alto, padding y fondo).

## Comparación de textos dentro de Figma

`use_figma` devuelve 48 KB como máximo y acepta 50 KB de código: los datos de producción viajan dentro del script y Figma devuelve solo las diferencias.

1. `python3 build-diff.py <pagina>.json <frameId>` genera `<pagina>.fig.js` desde `figma-text-diff.tpl.js`. En la primera página compara todo; en las siguientes usa `--inner` (sin cabecera ni footer), `--ignore` para los enlaces del menú sticky, `--cut` con el primer texto del bloque de cierre repetido y `--max 2` para quedarte con dos muestras por estilo y sección.
2. Pega el contenido en `use_figma`. Para varias páginas mobile pequeñas, agrupa los datos en un solo script con un bucle sobre `[frame, datos]`.
3. Lee el resultado:
   - `diffs`: `fs`, `fw`, `lh`, `ls` y `c` son tamaño, peso, interlineado, tracking y color (Figma → producción). `Δy` es el salto de espaciado respecto al texto anterior (un margen o gap distinto en ese punto, no un desplazamiento acumulado). `w` aparece cuando producción es más estrecha.
   - En enlaces y botones, `x` mide la caja y no el texto: descártalo.
   - `prodOnly` y `figmaOnly` señalan copy distinto o contenido que falta en un lado.
   - `MM` lista los módulos de primer nivel del frame con su y y su alto: úsalos con `mods` de producción para recortar evidencias por módulo.
4. Confirma cada diferencia con `evidence.py sbs` (desktop, por tramos) o `evidence.py strip` (mobile, página entera). Un `diffs` sin confirmación visual no se reporta. Una incoherencia del propio Figma (un pretítulo copiado de otra página, un tamaño distinto en un solo frame) va a «Para diseño», no a desarrollo.

## Otros scripts de medición

- `image-audit.js`: densidad de cada imagen (`naturalWidth / ancho renderizado`, por debajo de 1,6 en una pantalla 2x se ve pixelada), deformación (`object-fit: fill` con proporción distinta) y retardos `data-aos` de grupos como carruseles de logos.
- `interaction-audit.js`: por clase de enlace o botón, si alguna regla `:hover` o `:focus-visible` lo alcanza y qué contorno de foco recibe; enlaces de contenido que apuntan a la home, a `#`, a `URL` o a un host `.local`; presencia de skip link. Descarta los enlaces a la home que lo son a propósito (logo, migas «Inicio»).
- Barrido de desbordes en 625, 768 y 1024 sin cambiar de viewport: desde una página del mismo origen, crea un `iframe` de ese ancho por ruta y compara `scrollWidth` con el ancho. La revisión visual de esos anchos se hace igualmente con capturas.
- Modal y formulario: ábrelo con el CTA, comprueba el overlay, dónde queda `document.activeElement` al abrir y tras `Escape`, el bloqueo de scroll y los mensajes al enviar vacío. Nunca envíes datos reales.
