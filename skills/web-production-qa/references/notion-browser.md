# Notion desde el navegador

Cuando el conector de Notion no ve la página (404 en `notion-fetch` y búsqueda vacía: el usuario suele ser invitado en ese espacio), el registro se escribe desde su Chrome con Claude in Chrome. Carga la skill `claude-in-chrome` y abre la URL en una pestaña nueva.

## Leer la tabla

- Lee el texto de la página: filas existentes, último identificador `[QA-NN]` y columnas visibles en orden.
- Abre el menú de cada select (cabecera de columna → Edit property) y anota las opciones exactas: `Alta 🔥` no es `Alta`. Si `Tipo` no tiene las categorías del esquema, usa la opción existente y pon la categoría entre corchetes al principio de `Comentarios Producto`.
- La vista muestra 50 filas y un botón «Load more»: púlsalo antes de contar.

## Crear las filas

1. Quita cualquier selección haciendo clic en una zona vacía de la página. Con una celda seleccionada, «New page» no crea fila y lo que escribas se pierde.
2. Pulsa «New page» por coordenadas, escribe el título de la primera incidencia y pulsa `Escape`: la celda del título queda seleccionada (contorno azul) en la fila nueva.
3. Ejecuta `notion-paste.js` con todas las filas en el orden de columnas visible, empezando por la que acabas de titular. Fechas como `November 6, 2026`; URLs completas; selects con su texto exacto. La primera línea sobrescribe esa fila y cada línea extra crea una fila nueva.
4. Si el pegado deja una tabla suelta en la página (`looseTables` > 0) o cae en otra fila, deshazlo al momento con `cmd+z` y comprueba que la fila afectada vuelve a su texto.

## Editar y ordenar

- Para cambiar una frase de una celda de texto: clic en la celda (queda en edición), selecciona la frase con un `Range` por JavaScript sobre `document.activeElement` y escribe el texto nuevo, que la sustituye. `cmd+a` y escribir no llegan a la celda.
- Para ordenar por número: chip de orden → propiedad `Issue`, A→Z → «Save for everyone». Si había un orden sin guardar del usuario, nómbralo en el resumen.

## Verificar

Recarga la página, pulsa «Load more» y recorre las filas por scroll: cada identificador aparece una sola vez, en orden si se pidió, y cada fila nueva tiene `Link Issue`, prioridad, tipo, estado, fecha y comentario. Comprueba también que las filas anteriores conservan su título.
