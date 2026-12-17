# Mapa del DAM de AEM (landings UNIR)

Fuente: sesión de formación «AEM Landings · subida al DAM» (15/10/2026).

Entorno: AEM Assets **prod** (instancia author), vista `assets.html/content/dam/...`. La ruta de la URL refleja la carpeta: `/content/dam/unir/assets/cl/m28-logos`.

## Raíces

| Clase | Componentes | Ruta |
| --- | --- | --- |
| Específico (uno por landing) | M07-Hero, M18-Texto&Media, M22-Expandible, M23-Carrousel(Experiencias), M35-Secciones(Cierre) | `Unir Estudiar > Assets > [Mercado] > Componentes > [Componente] > [Área]` |
| Transversal (se repite) | M11-PDEs, M14-Testimonios, M23D-Docentes, M28-Logos | `UNIR Transversal > Assets > [Mercado] > [Carpeta] (> [Área] en testimonios y docentes)` |

UNIR Transversal es la última carpeta del árbol raíz. En transversales no hay nivel `Componentes` (la nota de Jira de ejemplo lo ponía por error). Los nombres de carpeta varían por mercado (Chile: `M14-Testimonio`, en singular): confirma cada uno en el árbol.

## Mercados vistos

Argentina, Chile, Colombia, Costa Rica, Ecuador, España, USA. Código en URL de landing y DAM: `ar`, `cl`, `ec`, `es`, `costa-rica`... (EEUU en Excel = carpeta USA). Otros códigos de URL: `mx`, `co`, `pe`, `us`, `nic`, `gua`, `cr`, `do` y `rl` (resto de Latam: el slug lleva el país, `gl` multipaís, `hn`, `pa`, `cr`, `do`, `sv`, `bo`). Carpeta del DAM de `rl`: por confirmar.

## Áreas

A00-Multiarea (Todas las áreas), A01-Educacion, A02-Derecho, A03-Ciencias Politicas y Relaciones Int., A04-Ciencias de la Seguridad, A05-Empresa, A06-Artes, A07-Humanidades, A08-MBA, A09-Marketing y Comunicación, A10-Ingeniería y Tecnología, A11-Diseño, A12-Ciencias de la Salud, A13-Ciencias Sociales.

Área desde la URL de la landing. Slug: `[país]-[esp|gen]-[titulación]-[área]-[nombre]` (`rl/gl-gen-ma-gene-colectivos-grupo-ficohsa`: multipaís, genérica, maestría, multiárea). El área es el 4.º token. De la formación: `gene` y toda landing de becas (`bec`) → A00; `jur` → A02; `hum` → A07; salud (`sal`) → A12. Deducidos del sitemap, sin confirmar en el DAM: `ed` → A01; `ing` → A10. Sin carpeta segura: `em` (A05, A08 o A09), `art` (A06 o A11), `com` (A09), `soc` (A13 o A03), `incp`, `mus`, `ia`: confirmar con la facultad de la fila o preguntar.

## Excepciones España

- Componentes sin código: Datos Destacados, Expandible, Experiencias, Hero, Reconocimientos, Secciones, Text and Media.
- Hero: `Hero > [Titulación: Grado | Máster] > [Área]`. Solo España tiene nivel de titulación.
- Logos: subcarpetas por letra `NN-Logos-X` (`06-Logos-F`, `15-Logos-Ñ`, `19-Logos-R`); A y B aparecen más abajo en el árbol. Carpeta con 1000+ items: la subida tarda. Resto de mercados: logos sueltos en `M28-Logos`.

## Especificaciones (Figma «Imágenes Portales», página «Producto LP AEM»)

| Componente | Tamaño | Formato | Nomenclatura |
| --- | --- | --- | --- |
| Hero M07 | recomendado 2880×1620, mínimo 2560×1440, smart crop; cabeza entera (o sujeto) centrada en la zona que deja libre el `Vector` oculto del frame: x ≥ 1440, y ≤ 777 en 2880×1620 (centro x 2160, y 388); si la foto no llega, se amplía con «Expand image» de Figma | JPG, máximo 450 KB (la ficha de Figma dice «peso >500k, optimizar para web para bajar») | `titulacion-nombre-unir-portada.jpg` (`maestrias-florida-unir-portada.jpg`) |
| Testimonio M14 | ideal 1600×1600, recomendado 1200×1200, mínimo 648×648 | JPG; mismo requisito de peso | `testimonio-apellido1-apellido2.jpg` |
| Docente M23D | según ficha | JPG/PNG | `nombre-apellidos.png` (`aaron-fernandez-del-olmo.png`) |
| Logo M28 | 152×72 en el DAM | SVG; si no existe, PNG con fondo transparente | `logo-[entidad]-[h|v]-[color|byn|negativo].svg` (o `.png`) |
| Texto & Media M18 | según ficha | JPG | descriptivo (`intro-grado-historia-arte.jpg`) |

Todas las imágenes salen de Figma y se exportan a la máxima calidad que cabe por debajo de 450 KB (`optimize` del script) antes de subirlas al DAM.

Nombres: minúsculas y guiones, sin espacios. Recomendado sin tildes ni ñ (el DAM las admite: `logo-camara-oficial-española-...`), así se busca mejor.

## Nota interna de Jira (tarea madre, «Añadir nota interna»)

```
¡Hola, @<persona de contenidos>!
Os pasamos los assets de las PRIO X y Y:

PRIORIDAD X - MERCADO:
<Título de la landing enlazado a su URL>
-Ruta:
Unir Estudiar→Assets→USA→Componentes→M07-Hero→A00-Multiarea
-Nomenclatura:
maestrias-florida-unir-portada.jpg
```

Un bloque por landing; si varios assets comparten carpeta, una ruta y la lista de nombres. La ruta se copia de la ficha de Figma (texto azul) y se ajusta: mercado, titulación (solo España) y facultad. Alternativa en estudio: pegar la URL del asset publicado.

## Después

Marketing enlaza el asset en el editor de página: Editar componente → elegir imagen del DAM (recientes, búsqueda por nombre o ruta). El editor no sube archivos del equipo.
