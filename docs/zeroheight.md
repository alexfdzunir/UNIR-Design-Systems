# Caché de IDs de zeroheight

Ahorra llamadas al MCP de zeroheight (cupo compartido, ver la sección «zeroheight y el MCP» de [`AGENTS.md`](../AGENTS.md)). Cubre el árbol por defecto (sin `releaseId`): los IDs de página cambian entre releases y los `categoryId` solo valen en ese árbol. Cuando falte un ID o deje de resolver, una sola `list-pages` y se actualiza este fichero con todo lo que devuelva.

Contrastado con `list-pages` el 2026-12-03. Nombres copiados tal cual de zeroheight, erratas y espacios incluidos.

## Styleguide

| Nombre | `styleguideId` | Editor | Web publicada |
| --- | --- | --- | --- |
| Design System / UNIR | `137690` | `https://proeduca.zeroheight.com/styleguide/s/137690/` | `https://zeroheight.com/16c08fb72/` |

URL de una página: `https://proeduca.zeroheight.com/styleguide/s/137690/p/<uid>` (editor) o `https://zeroheight.com/16c08fb72/v/latest/p/<uid>` (pública).

Las páginas marcadas «overview» son la portada de su categoría: no se mueven, reordenan ni renombran con `update-page-metadata` (se renombra la categoría con `update-structure`).

## Navegaciones

Los `navigation_id` no salen en `list-pages`; para tocar navegaciones o categorías existentes hace falta `get-structure`.

### Portada

| Categoría | `categoryId` | Página | `pageId` | UID |
| --- | --- | --- | --- | --- |
| ___cover | `2156166` | ___cover | `7949199` | `4388fa` |

### Transversal

| Categoría | `categoryId` | Página | `pageId` | UID |
| --- | --- | --- | --- | --- |
| Funcionalidades en Curso | `2242808` | Funcionalidades en Curso (overview) | `8261368` | `820099` |
| Funcionalidades en Curso / New subcategory | `2242810` | (sin páginas) | | |
| Funcionalidades CMS Prisma | `2216182` | Funcionalidades CMS Prisma (overview) | `8163498` | `81e0c9` |
| Integraciones | `2216145` | Esquemas Catalogo | `8163503` | `81604b` |
| Integraciones | `2216145` | Esquemas Eventos | `8168980` | `422fef` |
| Integraciones / Servicio de Reintentos | `2240167` | Servicio de Reintentos (overview) | `8251360` | `8334a9` |
| Integraciones / Servicio de Cache | `2240166` | Servicio de Cache (overview) | `8251359` | `281e7c` |
| Integraciones / Integración Activación Automatricula / Whatsapp / Linkedin | `2240164` | Integración Activación Automatricula / Whatsapp / Linkedin (overview) | `8251355` | `01ef71` |
| Integraciones / Servicio de Logs | `2240165` | Servicio de Logs (overview) | `8251356` | `4996a2` |
| Análitica | `2207957` | Análitica (overview) | `8135507` | `257ec5` |
| Análitica / Evento Purposes | `2211126` | Evento Purposes (overview) | `8146037` | `296662` |
| Análitica / Eventos eCommerce | `2211125` | Eventos eCommerce (overview) | `8146036` | `994fde` |
| Estandares Desarrollo | `2182146` | Estandares Desarrollo (overview) | `8038991` | `69f351` |
| SEO | `2182145` | SEO (overview) | `8038990` | `74d83a` |
| SEO / Redirecciones | `2182147` | (sin páginas) | | |

### Pages

Plantillas de página AEM: cada una es una subcategoría de Pages con su página overview.

| Categoría | `categoryId` | Página | `pageId` | UID |
| --- | --- | --- | --- | --- |
| Pages | `2175370` | Thank-You | `7979994` | `09f2ae` |
| Pages | `2175370` | Changelog | `8198620` | `445935` |
| Pages / Home (ES, PE, CO)* | `2175374` | Home (ES, PE, CO)* (overview) | `8015964` | `45f357` |
| Pages / Facultad (ES)* | `2181698` | Facultad (ES)* (overview) | `8037741` | `795b59` |
| Pages / Revista - Portada (ES,CO,PE)* | `2181699` | Revista - Portada (ES,CO,PE)* (overview) | `8037742` | `625874` |
| Pages / Tipos (ES,PE,CO)* | `2181700` | Tipos (ES,PE,CO)* (overview) | `8037748` | `005da2` |
| Pages / Área (ES, PE, CO)* | `2182087` | Área (ES, PE, CO)* (overview) | `8038626` | `04ca74` |
| Pages / Revista - Categoria (ES, CO, PE) | `2182088` | Revista - Categoria (ES, CO, PE) (overview) | `8038628` | `38b93e` |
| Pages / Revista - Articulo (ES, CO, PE) | `2182089` | Revista - Articulo (ES, CO, PE) (overview) | `8038629` | `4768df` |
| Pages / Evento (ES,CO,PE) | `2182090` | Evento (ES,CO,PE) (overview) | `8038630` | `0275ce` |
| Pages / Área + Tipo (ES,PE,CO)* | `2184136` | Área + Tipo (ES,PE,CO)* (overview) | `8045775` | `278f7a` |
| Pages / Opiniones (ES,CO,PE) | `2185487` | Opiniones (ES,CO,PE) (overview) | `8050699` | `494a7b` |
| Pages / Profesores (ES,CO,PE) | `2185488` | Profesores (ES,CO,PE) (overview) | `8050700` | `216108` |
| Pages / Homepage Becas (CO, PE) | `2192082` | Homepage Becas (CO, PE) (overview) | `8074131` | `12166e` |
| Pages / Beca (CO,PE) | `2193786` | Beca (CO,PE) (overview) | `8080355` | `927d05` |
| Pages / Ficha de profesor (ES,CO,PE) | `2193830` | Ficha de profesor (ES,CO,PE) (overview) | `8080499` | `5823e3` |
| Pages / Preguntas Frecuentes (ES, CO, PE) | `2193952` | Preguntas Frecuentes (ES, CO, PE) (overview) | `8080942` | `83585b` |
| Pages / Ficha Unipágina (ES) Prio 1 | `2197285` | Ficha Unipágina (ES) Prio 1 (overview) | `8094360` | `290dd9` |
| Pages / Ficha Multipágina (ES) Prio 2 | `2198992` | Ficha Multipágina (ES) Prio 2 (overview) | `8100527` | `06ff11` |
| Pages / Ficha Multipágina (CO,PE) Prio 1 | `2198993` | Ficha Multipágina (CO,PE) Prio 1 (overview) | `8100528` | `38ee07` |
| Pages / Ficha Legacy II (CO,PE) | `2203568` | Ficha Legacy II (CO,PE) (overview) | `8118372` | `3286f1` |
| Pages / Ficha Legacy I (CO,PE) | `2205084` | Ficha Legacy I (CO,PE) (overview) | `8124956` | `11b9da` |
| Pages / Homepage Evento (ES,CO,PE) | `2207927` | Homepage Evento (ES,CO,PE) (overview) | `8135414` | `491f29` |
| Pages / Actualidad | `2217408` | Actualidad (overview) | `8167670` | `38f926` |
| Pages / Opiniones Ficha | `2217409` | Opiniones Ficha (overview) | `8167671` | `403552` |

### Modules

| Categoría | `categoryId` | Página | `pageId` | UID |
| --- | --- | --- | --- | --- |
| Changelog | `2353077` | Changelog (overview) | `8668156` | `05c644` |
| Modules | `2162510` | Accelerator | `7978187` | `283a0c` |
| Modules | `2162510` | Accordion Block | `7978383` | `211b3b` |
| Modules | `2162510` | Banner | `7978385` | `86a6a0` |
| Modules | `2162510` | Content Block | `8036305` | `34d263` |
| Modules | `2162510` | Comparison Block | `8586659` | `9470d1` |
| Modules | `2162510` | Distribution Bar | `7978395` | `85e0e0` |
| Modules | `2162510` | Distributor | `8024280` | `86e2f8` |
| Modules | `2162510` | Product Distributor | `9114255` | `20af48` |
| Modules | `2162510` | Featured Data | `7978397` | `800797` |
| Modules | `2162510` | Featured Text | `7978400` | `830879` |
| Modules | `2162510` | Filter Module | `7979945` | `8383e5` |
| Modules | `2162510` | Footer | `7979946` | `21da26` |
| Modules | `2162510` | Form | `7979948` | `98f1a8` |
| Modules | `2162510` | Header | `8130859` | `46a25f` |
| Modules | `2162510` | Hero old (oculta) | `7979962` | `73e201` |
| Modules | `2162510` | Key Data | `8752218` | `0235ca` |
| Modules | `2162510` | List Block | `7979963` | `80c010` |
| Modules | `2162510` | Share Banner | `8248972` | `834e7d` |
| Modules | `2162510` | Modal | `7979965` | `106e8b` |
| Modules | `2162510` | Sticky Button | `7979992` | `762e46` |
| Modules | `2162510` | Testimonial | `7979993` | `07dec6` |
| Modules / Hero | `2428753` | Portal | `8969914` | `99b09d` |
| Modules / Hero | `2428753` | Landings | `8969916` | `77c1db` |
| Modules / Card Block | `2180762` | Card Block (overview) | `8035099` | `43b6c0` |
| Modules / Card Block | `2180762` | Product | `8035101` | `194fa7` |
| Modules / Card Block | `2180762` | News | `8035104` | `32fcad` |
| Modules / Card Block | `2180762` | Events | `8035105` | `6066d8` |
| Modules / Card Block | `2180762` | Icon | `8035106` | `11e3bc` |
| Modules / Card Block | `2180762` | Logo | `8035107` | `310f9c` |
| Modules / Card Block | `2180762` | Image | `8082959` | `93cce5` |
| Modules / Card Block | `2180762` | Image Background | `8093818` | `99fcb1` |
| Modules / Card Block | `2180762` | Video | `8035108` | `680b3c` |
| Modules / Card Block | `2180762` | Video Background | `8093824` | `14e858` |
| Modules / Card Block | `2180762` | Featured | `8035120` | `37d01d` |

### Components

| Categoría | `categoryId` | Página | `pageId` | UID |
| --- | --- | --- | --- | --- |
| Changelog | `2211270` | Changelog (overview) | `8146564` | `87b16e` |
| Components / Navigation | `2159487` | Anchor Menu | `7960947` | `903ce2` |
| Components / Navigation | `2159487` | Breadcrumb | `7960948` | `633b71` |
| Components / Navigation | `2159487` | Pagination | `7960949` | `7930f8` |
| Components / Navigation | `2159487` | Tabs | `7960950` | `563255` |
| Components / Content display | `2159486` | Accordion (espacio final en el nombre) | `7960941` | `325a47` |
| Components / Content display | `2159486` | Avatar (espacio final en el nombre) | `7960942` | `46b997` |
| Components / Content display | `2159486` | Card | `8015189` | `11d6e5` |
| Components / Content display | `2159486` | Data Table | `7960943` | `895731` |
| Components / Content display | `2159486` | List | `7960944` | `770fe0` |
| Components / Messaging | `2159483` | Notification | `7960933` | `827548` |
| Components / Messaging | `2159483` | Ticker | `7960934` | `32c57d` |
| Components / Indicator & Status | `2159398` | Spinner | `7960536` | `81498b` |
| Components / Indicator & Status | `2159398` | Tag | `7960866` | `49e232` |
| Components / Inputs & Selection | `2158553` | Chip | `7958988` | `77bddb` |
| Components / Inputs & Selection | `2158553` | Checkbox | `7958989` | `57d977` |
| Components / Inputs & Selection | `2158553` | Date Picker | `7959658` | `86b387` |
| Components / Inputs & Selection | `2158553` | Dropdown | `7959659` | `70a821` |
| Components / Inputs & Selection | `2158553` | Filter | `7980021` | `673006` |
| Components / Inputs & Selection | `2158553` | Input Text | `7959666` | `551043` |
| Components / Inputs & Selection | `2158553` | Radio Button | `7960307` | `24c493` |
| Components / Inputs & Selection | `2158553` | Search | `7980026` | `665c9e` |
| Components / Inputs & Selection | `2158553` | Slider | `8273428` | `3137c5` |
| Components / Inputs & Selection | `2158553` | Text Area | `7960323` | `0175fa` |
| Components / Inputs & Selection | `2158553` | Toggle | `7960532` | `998477` |
| Components / Buttons | `2158552` | Button | `7956642` | `3438ad` |
| Components / Buttons | `2158552` | Download Button | `7958589` | `8964d6` |
| Components / Buttons | `2158552` | Floating Button (FAB) | `7958980` | `8785b2` |

La categoría padre Components es `2158551` (sin páginas propias).

### Foundations

| Categoría | `categoryId` | Página | `pageId` | UID |
| --- | --- | --- | --- | --- |
| Core Tokens | `2175563` | Core Tokens (overview) | `8016533` | `746eb3` |
| Foundations | `2170417` | Foundations (overview) | `7996943` | `02d769` |
| Foundations | `2170417` | Color | `8003970` | `74ac9c` |
| Foundations | `2170417` | Typography | `7997881` | `93bbe5` |
| Foundations | `2170417` | Iconography | `8008792` | `43629b` |
| Foundations | `2170417` | Layout | `8008776` | `86405c` |
| Foundations | `2170417` | Sizing & Spacing | `8008805` | `061e2e` |
