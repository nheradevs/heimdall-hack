# Heimdall Hack 2025

Landing page estática para un evento en línea de ciberseguridad (demo de portafolio).
HTML, CSS y JS puros, sin frameworks ni dependencias externas.

## Características

- Un solo marcado bilingüe: arranca en **Inglés** y el botón cambia a Español. Ambos diccionarios viven en `js/main.js` con claves distintas por sección (`about_a1`/`about_a2` vs `faq_a1`…`faq_a5`), así el cambio de idioma no pisa un párrafo con la respuesta de otra sección
- El `alt` de las ilustraciones también cambia de idioma (`data-alt-en` / `data-alt-es`), para que el nombre accesible siga al texto visible
- Fuentes autohospedadas: **Space Grotesk** (títulos, navegación y botones) y **Source Sans 3** (párrafos), woff2 variables con subset latin, sin CDNs de terceros ni cookies
- Formulario de demostración deshabilitado; el estado de demo se comunica dos veces y en alto contraste: un aviso sobre el formulario y una banda a lo ancho del cierre de página
- Menú móvil con botón hamburguesa y panel desplegable: `aria-expanded`, `aria-controls`, cierre con Escape (devuelve el foco al botón), con clic fuera y al volver a escritorio
- SEO: meta description, Open Graph, Twitter Card, `theme-color`, favicon propio, `robots.txt`, `sitemap.xml`
- Cabeceras de seguridad vía `_headers` (CSP estricta: `style-src 'self'`, `script-src 'self'` — por eso no hay estilos ni scripts en línea en el HTML)
- Contraste AA/AAA sobre el fondo: texto `#0e273c` ≈ 12,4:1, secundario `#2b4557` ≈ 8,2:1
- Respeta `prefers-reduced-motion`

## Paleta

| Rol | Valor |
| --- | --- |
| Fondo | `#e6e8e6` |
| Tinta (texto, bordes, botones) | `#0e273c` |
| Tinta secundaria | `#2b4557` |
| Salvia (glows, footer) | `#d8e2dc`, núcleo `#a9cbb4` |
| Melocotón (conexión, aviso de demo) | `#fec89a` |
| Rosa pálido (tejido) | `#eac4d5` |

## Estructura

```
index.html        página única de destino (scroll a secciones por id)
404.html          página de no-existe (Pages la sirve con estado 404 en cuanto existe el archivo)
favicon-1.png     favicon, el archivo tal cual se facilitó
css/site.css      tokens, componentes y layout (sin CSS en línea)
js/main.js        navegación, menú móvil, i18n, glow del hero, observadores
assets/           ilustraciones del evento, retratos de ponentes y marca (horn.png)
fonts/            fuentes autohospedadas (licencia OFL)
_headers          cabeceras HTTP para Cloudflare Pages
robots.txt        reglas de rastreo
sitemap.xml       mapa del sitio
```

## Favicon

Un solo enlace, apuntando al archivo facilitado sin modificar:

```html
<link rel="icon" type="image/png" href="favicon-1.png">
```

No hay `.ico`, ni variantes de 16 o 180, ni reducciones generadas. Las hubo antes y ese fue el problema: el navegador pinta el favicon de la pestaña a 16 px, así que cuando existen varias declaraciones termina eligiendo la variante de 16 — una versión reducida que yo había construido — y el archivo original nunca llegaba a verse.

## Créditos

- Sitio por Karen Gil: https://nheradev.com
- Ilustraciones de `assets/`, iconos de [Flaticon](https://www.flaticon.com/) bajo su licencia estándar (se requiere atribución al autor):

  | Archivo | Autor |
  | --- | --- |
  | `hack1.png`, `hack4.png` | [vectorsmarket15](https://www.flaticon.com/authors/vectorsmarket15) |
  | `hack2.png`, `hack3.png` | [inipagistudio](https://www.flaticon.com/authors/inipagistudio) |
  | `hack5.png` | [geekclick](https://www.flaticon.com/authors/geekclick) |
  | `speaker1.png`–`speaker8.png` | [stickers](https://www.flaticon.com/authors/stickers) |
  | `horn.png` | [vectorsmarket15](https://www.flaticon.com/authors/vectorsmarket15) |

  El crédito también aparece visible en el pie de página del sitio, que es donde la licencia lo exige.
  Términos: <https://www.flaticon.com/legal#license>

- Tipografías bajo SIL Open Font License: [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) (Florian Karsten) y [Source Sans 3](https://fonts.google.com/specimen/Source+Sans+3) (Paul D. Hunt). Los archivos en `fonts/` son subsets latin variables
