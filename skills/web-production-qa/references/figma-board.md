# Tablero de QA en Figma

El tablero es lo que desarrollo abre: una tarjeta por corrección, con la instrucción arriba y Figma frente a producción debajo. Se construye con datos, no a mano, y se verifica antes de darlo por bueno.

## Antes de escribir

- Lee la página de QA entera: cada QA anterior es una sección con tarjetas numeradas. Copia su formato (tipos, colores, etiqueta `CAMBIO`, columnas de 820 px) y apunta qué incidencias ya cubre para no repetirlas.
- La numeración la marca el registro de Notion: si el último es `QA-08`, este tablero empieza en `09` y cada tarjeta lleva el mismo número que su fila.
- Vuelve a leer el nodo justo antes de cada escritura: el usuario edita el tablero mientras trabajas y sus cambios mandan.

## Evidencias

1. Recorta cada par con `evidence.py crop` usando los rangos de módulo (`MM` de Figma y `mods` de producción) o las coordenadas del elemento. Las capturas desktop de producción son 2x y las de Figma 1x: el script lo compensa si le pasas el ancho del viewport.
2. Guarda los recortes como `crops/<clave>-f.png` y `crops/<clave>-p.png` y revisa todos a la vez con `evidence.py contact crops contact.png`. Rehaz cualquier recorte vacío, cortado o que no enseñe el defecto.
3. Para lo que no tiene imagen (metadatos, alt, encabezados), genera una imagen de texto con lo esperado frente a lo encontrado.

## Construcción

1. Prepara `CARDS` con `[título, cambio, contexto, prioridad, tipo, etiqueta Figma, etiqueta producción, [ancho, alto] Figma, [ancho, alto] producción]` en orden de prioridad, y `CFG` con página, nodo del QA anterior, título, subtítulo, alcance (que nombre lo que no se repite), URL de producción, URL de Notion, tareas para diseño y primer número.
2. Sustituye `__CFG__` y `__CARDS__` en `figma-board.tpl.js` y ejecútalo con `use_figma`. Devuelve los ids de las tarjetas y, por tarjeta, los ids de los dos rectángulos.
3. `upload_assets` con `nodeIds` en el mismo orden (60 por llamada) y `POST` de cada PNG en crudo (`Content-Type: image/png`) a su `submitUrl`, en paralelo. Todas las respuestas deben ser 200.
4. Verifica con un `use_figma` de solo lectura: cero rectángulos sin relleno de imagen, una sola familia `Proeduca Sans`, enlaces de cabecera con `getRangeHyperlink`, y una captura de una tarjeta.

## Cambios posteriores

- **Borrar una tarjeta** a petición del usuario: elimina el nodo, renumera las siguientes (nombre del frame, nodos `· NN`, título `NN · `), recalcula el resumen y quita la fila o el número del CSV y de Notion.
- **Diseño actualizado**: vuelve a capturar el frame de Figma, recorta la misma zona, redimensiona el rectángulo al nuevo recorte, sube la imagen a ese rectángulo y cambia la etiqueta y el texto que decían «a actualizar».
- Cada renumeración o cambio de texto se replica en la fila de Notion con el mismo número.
