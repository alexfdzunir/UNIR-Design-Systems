# Caché de IDs de zeroheight

Ahorra llamadas al MCP de zeroheight (cupo compartido, ver la sección «zeroheight y el MCP» de [`AGENTS.md`](../AGENTS.md)). Cubre el árbol por defecto (sin `releaseId`): los IDs de página cambian entre releases y los `categoryId` solo valen en ese árbol. Cuando falte un ID o deje de resolver, una sola `list-pages` y se actualiza este fichero con todo lo que devuelva.

Los valores marcados con `*` salen de la API web pública (consulta del 2026-11-03), no del MCP. Cuando una llamada del MCP devuelva el nombre esperado, quita el `*`.

## Styleguide

| Nombre | `styleguideId` | Web publicada |
| --- | --- | --- |
| Design System / UNIR | `137690`* | `https://zeroheight.com/16c08fb72/` |

## Categorías

| Categoría | `categoryId` |
| --- | --- |
| Pages | pendiente |

## Páginas

Categoría Pages (plantillas de página AEM). El UID es el de la URL pública `/16c08fb72/v/latest/p/<uid>`.

| Página | `pageId` | UID |
| --- | --- | --- |
| Home (ES, PE, CO) | `8015964`* | `45f357` |
| Facultad (ES) | `8037741`* | `795b59` |
| Revista - Portada (ES, CO, PE) | `8037742`* | `625874` |
| Tipos (ES, PE, CO) | `8037748`* | `005da2` |
| Área (ES, PE, CO) | `8038626`* | `04ca74` |
| Revista - Categoría (ES, CO, PE) | `8038628`* | `38b93e` |
| Revista - Artículo (ES, CO, PE) | `8038629`* | `4768df` |
| Evento (ES, CO, PE) | `8038630`* | `0275ce` |
| Área + Tipo (ES, PE, CO) | `8045775`* | `278f7a` |
| Opiniones (ES, CO, PE) | `8050699`* | `494a7b` |
| Profesores (ES, CO, PE) | `8050700`* | `216108` |
| Homepage Becas (CO, PE) | `8074131`* | `12166e` |
| Beca (CO, PE) | `8080355`* | `927d05` |
| Ficha de profesor (ES, CO, PE) | `8080499`* | `5823e3` |
| Preguntas Frecuentes (ES, CO, PE) | `8080942`* | `83585b` |
| Ficha Unipágina (ES) Prio 1 | `8094360`* | `290dd9` |
| Ficha Multipágina (ES) Prio 2 | `8100527`* | `06ff11` |
| Ficha Multipágina (CO, PE) Prio 1 | `8100528`* | `38ee07` |
| Ficha Legacy II (CO, PE) | `8118372`* | `3286f1` |
| Ficha Legacy I (CO, PE) | `8124956`* | `11b9da` |
| Homepage Evento (ES, CO, PE) | `8135414`* | `491f29` |
| Actualidad | `8167670`* | `38f926` |
| Opiniones Ficha | `8167671`* | `403552` |
