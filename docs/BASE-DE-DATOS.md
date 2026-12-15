# Base de datos y permisos

Todo está en `supabase/migrations/0001_init.sql` (tablas, funciones, permisos y almacenamiento) y `supabase/seed.sql` (contenido inicial). Base de datos: PostgreSQL de Supabase.

## Tablas

| Tabla | Qué guarda | Notas |
| --- | --- | --- |
| `profiles` | Una fila por usuario del panel: correo, nombre y **rol** (`admin`, `editor` o vacío) | Se crea sola al crear un usuario. El primero que se crea es `admin`; los demás quedan sin rol hasta que un administrador lo asigna. |
| `site_settings` | Una sola fila: WhatsApp, mensaje predeterminado, redes, correo, ubicación, responsable y correo de privacidad, IDs de GA4 y Meta Pixel | |
| `site_content` | Textos editables por sección (`key` + `data` en JSON): hero, problemas, servicios, ejemplos, paquetes, cotizador, proceso, portafolio, testimonios, preguntas, contacto, pie de página y SEO | Si un texto se deja vacío, el sitio usa el texto por defecto de `src/lib/content-schema.ts`. |
| `faqs` | Preguntas frecuentes | `sort_order`, `is_visible` |
| `promo_banner` | Una sola fila: banner de promoción (activo, textos, botón, fechas de inicio y fin) | |
| `services` | Servicios: nombre, `slug`, ícono, descripción corta, qué resuelve, para quién es ideal, descripción larga, precio "desde", título y descripción para Google | `sort_order`, `is_visible` |
| `packages` | Paquetes (`kind = package`) y mantenimiento (`kind = maintenance`): precio regular, precio de promoción, fecha de fin de la promoción, texto después del precio (ej. `/mes`), lo que incluye, tiempo de entrega, destacado y etiqueta | `sort_order`, `is_visible` |
| `addons` | Extras opcionales: nombre, descripción, precio (vacío = "a cotizar") y nota del precio | `sort_order`, `is_visible` |
| `testimonials` | Testimonios reales: nombre, negocio, foto (opcional) y texto | Si no hay ninguno visible, la sección no aparece. |
| `portfolio_items` | Casos del portafolio: título, `slug`, giro, ciudad, servicio, enlace al sitio del cliente, resumen, reto, solución, testimonio ligado, destacado, **ejemplo** y mockup de respaldo (se muestra si el caso no tiene imágenes) | Los marcados como ejemplo muestran la etiqueta "Ejemplo" y no se indexan en Google. |
| `portfolio_images` | Imágenes de cada caso: ruta en almacenamiento, tipo (`antes`, `despues`, `movil`, `escritorio`, `otra`), texto alternativo y orden | Se borran junto con su caso. |
| `leads` | Prospectos del cotizador y del formulario de contacto: datos, necesidades, consentimiento, **estado** (`nuevo`, `contactado`, `cotizado`, `cliente`, `descartado`), notas, IP anonimizada (hash) | |
| `site_snapshots` | Versiones publicadas del sitio (JSON completo) | Lo **único** que lee el público. Se guardan las últimas 30. |

## Funciones

| Función | Qué hace | Quién puede usarla |
| --- | --- | --- |
| `is_staff()` / `is_admin()` / `current_app_role()` | Saben el rol de quien hace la consulta | Uso interno de los permisos |
| `handle_new_user()` | Crea el perfil al crear un usuario (y hace `admin` al primero) | Trigger automático |
| `build_site_data()` | Arma el JSON del sitio con lo que hay en las tablas (lo visible y en orden) | Personas del panel y el servidor (vista previa) |
| `publish_site()` | Guarda el resultado de `build_site_data()` como nueva versión en `site_snapshots` | Personas del panel (botón **Publicar**) |

`publish_site()` arma la versión **dentro de la base de datos**, así nadie puede publicar contenido que no esté en las tablas.

## Permisos (RLS)

Todas las tablas tienen RLS activado.

| Tabla | Público (sin sesión) | Editor | Administrador |
| --- | --- | --- | --- |
| `site_snapshots` | Leer | Leer · publicar con `publish_site()` | Leer · publicar con `publish_site()` |
| `portfolio_items`, `portfolio_images`, `testimonials`, `site_content`, `faqs`, `promo_banner` | — | Leer y editar | Leer y editar |
| `services`, `packages`, `addons`, `site_settings` | — | Solo leer | Leer y editar |
| `leads` | — (se guardan desde el servidor) | — | Leer, cambiar estado y notas, borrar |
| `profiles` | — | Ver su propio perfil | Ver todos, cambiar roles, quitar acceso |

- El público **no puede leer las tablas** directamente, solo la última versión publicada.
- Nadie puede insertar prospectos desde el navegador: el formulario pasa por `/api/leads`, que valida, aplica el anti-spam y guarda con la llave de servicio.
- Un Editor no puede cambiarse el rol a sí mismo ni ver prospectos.

## Almacenamiento de imágenes

- Bucket público `media`: máximo **5 MB** por archivo, solo `image/webp`, `image/jpeg` o `image/png`.
- Subir, reemplazar o borrar: solo personas del panel (Administrador o Editor).
- Carpetas: `portafolio/<id del caso>/…` y `testimonios/…`. Los nombres de archivo son aleatorios.

## Verificado

Probado sobre una base local de Supabase con usuarios reales de cada rol:

- Sin sesión: lee la versión publicada; no puede leer paquetes ni prospectos, no puede insertar prospectos, no puede ejecutar `build_site_data` ni `publish_site`, no puede subir imágenes.
- Editor: puede editar portafolio y publicar; **no** puede cambiar paquetes, ajustes, roles ni ver prospectos; no puede escribir directo en `site_snapshots`.
- Administrador: puede todo lo anterior.
- El almacenamiento rechaza archivos SVG y subidas sin sesión.
