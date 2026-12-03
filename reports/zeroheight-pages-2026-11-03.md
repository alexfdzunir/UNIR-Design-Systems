# Inventario de Pages de Zeroheight

Fecha de consulta: 2026-11-03.

Fuente primaria: la versión publicada del [Design System / UNIR en Zeroheight](https://zeroheight.com/16c08fb72/v/latest/p/45f357-home-es-pe-co).

## Método y acceso

Se obtuvo acceso de solo lectura a los bloques publicados. El cliente oficial de
Zeroheight carga cada página mediante `POST /api/load_page` con `id` y
`styleguide_id=137690`; la sesión de vista pública aporta el token de
autorización y el token antifalsificación. No se han guardado esos tokens en el
repositorio.

La respuesta incluye `page.content_node.tabs`: el documento ProseMirror real de
cada pestaña, con encabezados, párrafos, listas, imágenes y enlaces. Una copia
temporal de las respuestas completas para esta sesión está en
`/private/tmp/zeroheight-pages.json`; no debe incorporarse al repositorio, pues
contiene el contenido fuente sin normalizar.

## Páginas y pestañas publicadas

| Página publicada | UID | ID de API | Pestañas disponibles |
| --- | --- | ---: | --- |
| Home (ES, PE, CO) | `45f357` | 8015964 | CRO, Diseño, SEO, Analítica, Estructura |
| Facultad (ES) | `795b59` | 8037741 | CRO, Analítica, Diseño, SEO, Estructura |
| Revista - Portada (ES, CO, PE) | `625874` | 8037742 | Diseño, Estructura, Analítica, SEO |
| Tipos (ES, PE, CO) | `005da2` | 8037748 | Estructura, Analítica, Diseño, SEO |
| Área (ES, PE, CO) | `04ca74` | 8038626 | SEO, Analítica, Diseño, Estructura |
| Revista - Categoría (ES, CO, PE) | `38b93e` | 8038628 | Diseño, SEO, Estructura, Analítica |
| Revista - Artículo (ES, CO, PE) | `4768df` | 8038629 | Analítica, Diseño, Estructura, SEO |
| Evento (ES, CO, PE) | `0275ce` | 8038630 | Analítica, Estructura, Diseño, SEO |
| Área + Tipo (ES, PE, CO) | `278f7a` | 8045775 | Estructura, SEO, Diseño, Analítica |
| Opiniones (ES, CO, PE) | `494a7b` | 8050699 | Estructura, SEO, Diseño, Analítica |
| Profesores (ES, CO, PE) | `216108` | 8050700 | Analítica, SEO, Estructura, Diseño |
| Homepage Becas (CO, PE) | `12166e` | 8074131 | Diseño, Analítica, Estructura, SEO |
| Beca (CO, PE) | `927d05` | 8080355 | SEO, Analítica, Estructura, Diseño |
| Ficha de profesor (ES, CO, PE) | `5823e3` | 8080499 | SEO, Analítica, Diseño, Estructura |
| Preguntas Frecuentes (ES, CO, PE) | `83585b` | 8080942 | SEO, Diseño, Analítica, Estructura |
| Ficha Unipágina (ES) Prio 1 | `290dd9` | 8094360 | Estructura, SEO, Analítica |
| Ficha Multipágina (ES) Prio 2 | `06ff11` | 8100527 | Estructura, Diseño, Analítica, SEO |
| Ficha Multipágina (CO, PE) Prio 1 | `38ee07` | 8100528 | Analítica, SEO, Estructura |
| Ficha Legacy II (CO, PE) | `3286f1` | 8118372 | Estructura, SEO, Analítica |
| Ficha Legacy I (CO, PE) | `11b9da` | 8124956 | Estructura, SEO, Analítica |
| Homepage Evento (ES, CO, PE) | `491f29` | 8135414 | Diseño, SEO, Estructura, Analítica |
| Actualidad | `38f926` | 8167670 | SEO, Diseño |
| Opiniones Ficha | `403552` | 8167671 | Estructura, Diseño, SEO, Analítica |

La categoría también contiene las utilidades `Thank-You`, `Changelog` y su
overview `Pages`; no forman parte de las 23 plantillas de página.

## Implicación para el explorador

El orden de las pestañas no es uniforme entre páginas y algunas no cuentan con
las cinco áreas. El explorador debe usar el nombre de la pestaña publicada como
fuente de verdad, mostrar solamente las existentes para la plantilla activa y
renderizar su árbol `content_node.tabs[uid].content`; no debe rellenar las
ausencias con documentación inventada.

Para los enlaces internos, cada `uid` corresponde a la ruta pública
`/16c08fb72/v/latest/p/<uid>`. La conversión al explorador debe mapear esos UID
a la story AEM correspondiente o añadir una story específica cuando no exista
un equivalente.
