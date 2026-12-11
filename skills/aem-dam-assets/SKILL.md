---
name: aem-dam-assets
description: Subir imágenes de landings UNIR al DAM de AEM. Usar ante una matriz o tanda de assets (hero, logos, testimonios, docentes, texto y media) que hay que nombrar, colocar en su carpeta del DAM, publicar o anotar en Jira con ruta y nomenclatura.
---

# aem-dam-assets

Cada asset de landing acaba en una carpeta exacta del DAM, con un nombre exacto, publicado, y con su ruta + nomenclatura en la tarea madre de Jira. Reglas completas en [`reference.md`](reference.md). La guía PDF para personas lleva capturas internas y no se versiona; si la copia instalada tiene `assets/guia.pdf`, entrégala cuando alguien pida la guía.

Script: `scripts/dam_assets.py`, relativo a la carpeta de esta skill: llámalo con su ruta absoluta (`python3 <skill>/scripts/dam_assets.py ...`). Solo stdlib; `check` usa `sips` de macOS.

## Pasos

1. **Plan.** Con la matriz «SOLICITUD DE ASSETS» (`.xlsx` o `.csv`): `python3 scripts/dam_assets.py plan <matriz> --mention <persona de contenidos>`. Sale una tabla fila a fila (ruta DAM + nombre propuesto) y el borrador de la nota de Jira. Sin matriz, construye la misma tabla a mano con `reference.md`.
   Hecho cuando cada fila de la matriz tiene ruta y nombre sin huecos `[...]` ni `<...>`.
2. **Rellena huecos.** Resuelve cada hueco con evidencia: abre el archivo para orientación (`h`/`v`) y color (`color`/`byn`/`negativo`) del logo; la landing o la facultad para el área cuando el código de URL no está en la tabla; la letra de carpeta en logos de España; Grado/Máster en hero de España; nombre de la persona en testimonios y docentes. Lo que no se pueda deducir, pregúntalo en un solo mensaje con la lista.
3. **Prepara archivos.** Renombra copias con el nombre final en una carpeta de trabajo y valida: `python3 scripts/dam_assets.py check <carpeta>` (`--type` si el nombre no delata el tipo). Los avisos (`~`) no bloquean: peso >500 KB (optimiza para web) y tildes o ñ en el nombre.
   Hecho cuando `check` sale con código 0.
4. **Sube y publica** (lo hace la persona, o tú con el navegador solo si te lo pide y confirma: es **prod**). Content Tree → carpeta del plan → arrastrar o botón Create → esperar miniatura y medidas → seleccionar → Quick Publish. Comprueba que la URL termina en la carpeta del plan.
5. **Nota de Jira.** Entrega el borrador del paso 1 ya sin huecos para pegarlo como «Añadir nota interna» en la tarea madre: un bloque por prioridad y mercado, landing enlazada, `-Ruta:` y `-Nomenclatura:`. Escribe las rutas transversales sin `Componentes` (`UNIR Transversal→Assets→Chile→M28-Logos`).

## Criterio de terminado

Cada fila de la matriz con su asset en la carpeta del plan, nombre normalizado, `check` en verde, Quick Publish hecho (o pendiente y dicho) y nota de Jira entregada. Cuando el DAM muestre carpetas o áreas que `reference.md` no recoge, actualiza `reference.md`, la tabla `TYPES`/`AREA_CODES` del script y la guía.
