# Ritmo Web · Sitio oficial y panel de administración

**Ponle ritmo a tu negocio.** Sitio de Ritmo Web (Lázaro Cárdenas, Michoacán) con un panel en `/admin` para cambiar precios, paquetes, portafolio, textos e imágenes sin tocar código.

- **Sitio público:** inicio, servicios (con página por servicio), paquetes, cotizador, portafolio (con página por caso), aviso de privacidad.
- **Panel `/admin`:** prospectos, paquetes, servicios, portafolio, testimonios, textos del sitio, WhatsApp y redes, usuarios. Los cambios se ven en la página al presionar **Publicar**.
- **Tecnología:** Next.js 16 (App Router) + TypeScript + Tailwind CSS 4, Supabase (base de datos, inicio de sesión y almacenamiento de imágenes) y Vercel. Todo funciona en los planes gratuitos.

> ⚠️ **Antes de publicar**
> 1. Los **precios de los paquetes son de ejemplo** (Arranque $2,500→$1,900, Vitrina $4,900→$3,900, Negocio Pro $8,900→$7,500, Mantenimiento $350/mes). Cámbialos en **Panel → Paquetes**.
> 2. Captura tus **redes sociales**, el **responsable** y el **correo para datos personales** en **Panel → WhatsApp y redes** y presiona **Publicar**. Mientras estén vacíos, el aviso de privacidad muestra `[NOMBRE DEL RESPONSABLE]` y `[CORREO DE PRIVACIDAD]`.
> 3. Pide a un abogado que revise el **aviso de privacidad** (`/aviso-de-privacidad`). Es una base completa conforme a la LFPDPPP, no asesoría legal.
> 4. Los 3 casos del portafolio (cafetería, tienda de ropa y barbería) son **ejemplos** y llevan la etiqueta "Ejemplo". Reemplázalos por proyectos reales cuando los tengas.

---

## Índice

1. [Requisitos](#1-requisitos)
2. [Probar en tu computadora](#2-probar-en-tu-computadora)
3. [Crear y conectar Supabase](#3-crear-y-conectar-supabase)
4. [Publicar en Vercel](#4-publicar-en-vercel)
5. [Conectar tu dominio](#5-conectar-tu-dominio)
6. [Medición: GA4, Meta Pixel y Vercel Analytics](#6-medición-ga4-meta-pixel-y-vercel-analytics)
7. [Después de publicar](#7-después-de-publicar)
8. [Cómo está hecho](#8-cómo-está-hecho)
9. [Seguridad](#9-seguridad)
10. [Solución de problemas](#10-solución-de-problemas)

Manual del panel para el día a día: [`docs/MANUAL-PANEL.md`](docs/MANUAL-PANEL.md).
Base de datos y permisos al detalle: [`docs/BASE-DE-DATOS.md`](docs/BASE-DE-DATOS.md).

---

## 1. Requisitos

- **Node.js 20.9 o más reciente** (recomendado 22 LTS) — <https://nodejs.org>
- Una cuenta gratuita en **GitHub**, **Supabase** y **Vercel**.
- Tu dominio comprado (por ejemplo `ritmoweb.mx`). En esta guía aparece como `[DOMINIO]`.
- Opcional, para tener una base de datos local de prueba: **Docker Desktop**.

## 2. Probar en tu computadora

```bash
npm install
```

```bash
npm run dev
```

Abre <http://localhost:3000>. **Sin configurar nada**, el sitio ya se ve completo con el contenido de ejemplo (el panel pide conectar Supabase).

### Con una base de datos local (opcional)

Con Docker abierto:

```bash
npx supabase start
```

Esto crea la base de datos local, aplica `supabase/migrations/0001_init.sql` y carga `supabase/seed.sql`. Al terminar muestra la `API URL`, la llave `anon` y la `service_role`. Cópialas en `.env.local` (usa `.env.example` como plantilla) con `NEXT_PUBLIC_SITE_URL=http://localhost:3000` y vuelve a correr `npm run dev`.

- Correos de prueba (invitaciones, recuperar contraseña): <http://127.0.0.1:54324>
- Para crear tu usuario: abre Supabase Studio en <http://127.0.0.1:54323> → **Authentication → Users → Add user**. El **primer usuario** que se crea queda como **Administrador**.

## 3. Crear y conectar Supabase

### 3.1 Crear el proyecto

1. Entra a <https://supabase.com/dashboard> → **New project**.
2. Nombre: `ritmo-web`. Región: **East US (North Virginia)** o la más cercana a México. Guarda la contraseña de la base de datos en un lugar seguro.

### 3.2 Crear las tablas, permisos y contenido inicial

**Opción A — desde el navegador (la más sencilla):**

1. En tu proyecto ve a **SQL Editor → New query**.
2. Copia **todo** el contenido de `supabase/migrations/0001_init.sql`, pégalo y presiona **Run**. Debe decir *Success*.
3. Haz lo mismo con `supabase/seed.sql`. Esto carga los servicios, paquetes, preguntas frecuentes, ejemplos del portafolio y la primera versión publicada del sitio.

**Opción B — con la terminal:**

```bash
npx supabase login
```

```bash
npx supabase link --project-ref TU_PROJECT_REF
```

```bash
npx supabase db push --include-seed
```

> Si en el futuro cambias el contenido de ejemplo en `src/lib/seed.ts`, regenera el seed con `npm run seed:sql`.

### 3.3 Configurar el inicio de sesión

En **Authentication**:

1. **Sign In / Providers → Email:** deja *Email* activado y **desactiva "Allow new users to sign up"**. Así nadie puede registrarse solo; los usuarios se agregan por invitación desde el panel.
2. **URL Configuration:**
   - **Site URL:** `https://[DOMINIO]` (mientras no tengas dominio, usa la dirección que te dé Vercel, por ejemplo `https://ritmo-web.vercel.app`).
   - **Redirect URLs:** agrega `https://[DOMINIO]/**` y la dirección exacta de tu proyecto en Vercel, por ejemplo `https://ritmo-web.vercel.app/**` (y `http://localhost:3000/**` si vas a probar en tu computadora). Evita comodines como `https://*.vercel.app/**`: permitirían redirigir a sitios de otras personas.
3. **Correo (SMTP propio) y plantillas en español.** El correo integrado de Supabase solo entrega a los correos del equipo del proyecto, envía pocos correos por hora y no deja editar las plantillas. Sin SMTP propio puedes entrar al panel y recuperar **tu** contraseña (el correo llega en inglés), pero **no puedes invitar a otras personas**. Para invitar Editores:
   1. Crea una cuenta gratuita en un servicio de correo (por ejemplo Resend o Brevo) y verifica tu dominio con él.
   2. En Supabase: **Authentication → Emails → SMTP Settings** (o **Set up SMTP**) y captura los datos que te da ese servicio.
   3. En **Authentication → Emails → Templates**:
      - **Invite user:** asunto `Te invitaron al panel de Ritmo Web` y pega el contenido de `supabase/templates/invite.html`.
      - **Reset password:** asunto `Crea una nueva contraseña · Ritmo Web` y pega el contenido de `supabase/templates/recovery.html`.

### 3.4 Crear tu usuario administrador

1. **Authentication → Users → Add user → Create new user**.
2. Escribe tu correo y una contraseña de al menos 8 caracteres y marca **Auto Confirm User**.
3. El **primer usuario** queda automáticamente como **Administrador**. Los siguientes se invitan desde **Panel → Usuarios**.

### 3.5 Copiar las llaves

En **Project Settings → API Keys**, pestaña **Publishable and secret API keys** (recomendado; si no existe, usa la pestaña de llaves *Legacy* `anon` y `service_role`):

| Dato en Supabase | Variable |
| --- | --- |
| Project URL (**Project Settings → Data API**) | `NEXT_PUBLIC_SUPABASE_URL` |
| Publishable key (`sb_publishable_…`) o `anon` | `NEXT_PUBLIC_SUPABASE_ANON_KEY` |
| Secret key (`sb_secret_…`) o `service_role` | `SUPABASE_SERVICE_ROLE_KEY` (**secreta**) |

Las llaves nuevas (*publishable/secret*) se pueden crear y revocar una por una sin afectar a las demás; por eso son preferibles.

> La llave `service_role` **nunca** debe llevar el prefijo `NEXT_PUBLIC_` ni compartirse. El código solo la usa en el servidor (archivos marcados con `server-only`).

## 4. Publicar en Vercel

1. Sube este proyecto a un repositorio **privado** de GitHub.
2. Entra a <https://vercel.com/new>, elige el repositorio y presiona **Import**. Vercel detecta Next.js solo; no cambies los comandos.
3. En **Environment Variables** agrega las de `.env.example`:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `NEXT_PUBLIC_SITE_URL` = `https://[DOMINIO]` (o la dirección `.vercel.app` mientras conectas el dominio)
   - `LEADS_HASH_SALT` = cualquier texto largo y aleatorio (opcional)
4. Presiona **Deploy**. En 1–2 minutos tendrás tu dirección `https://….vercel.app`.
5. Entra a `https://…vercel.app/admin`, inicia sesión y revisa que todo cargue.

> Cada vez que hagas cambios en el código y los subas a GitHub, Vercel vuelve a publicar solo. Los cambios del **panel** no necesitan esto: se publican con el botón **Publicar**.

## 5. Conectar tu dominio

1. En Vercel: tu proyecto → **Settings → Domains → Add** → escribe `[DOMINIO]` (por ejemplo `ritmoweb.mx`). Acepta también agregar `www.[DOMINIO]` y deja que redirija al dominio principal.
2. Vercel te mostrará los registros DNS que debes crear. Entra al panel de donde compraste el dominio (Akky, GoDaddy, Hostinger, etc.) → **DNS** y crea **exactamente** los registros que indica Vercel. Normalmente son:
   - Tipo **A**, nombre `@`, valor la IP que muestra Vercel.
   - Tipo **CNAME**, nombre `www`, valor el que muestra Vercel.
3. Espera a que Vercel marque el dominio como **Valid Configuration** (de minutos a unas horas). El certificado HTTPS se crea solo.
4. Actualiza la dirección final:
   - Vercel → **Environment Variables:** `NEXT_PUBLIC_SITE_URL=https://[DOMINIO]` y vuelve a publicar (**Deployments → ⋯ → Redeploy**).
   - Supabase → **Authentication → URL Configuration:** **Site URL** `https://[DOMINIO]` y agrega `https://[DOMINIO]/**` en Redirect URLs.

## 6. Medición: GA4, Meta Pixel y Vercel Analytics

El sitio registra estos eventos:

| Evento | Cuándo |
| --- | --- |
| `whatsapp_click` | Cualquier botón de WhatsApp (con la sección y el paquete o servicio). En Meta Pixel: `Contact` |
| `generate_lead` | Alguien termina el cotizador (`source: cotizador`) o envía el formulario de contacto (`source: contacto`). En Meta Pixel: `Lead` |
| `promo_click` | Clic en el botón del banner de promoción |
| `client_site_click` | Clic en "Ver la página del cliente" de un caso del portafolio |

- **Google Analytics 4:** crea una propiedad en <https://analytics.google.com>, copia el ID `G-XXXXXXX` y pégalo en **Panel → WhatsApp y redes → Google Analytics 4 (ID)** y presiona **Publicar**. En GA4 marca `whatsapp_click` y `generate_lead` como **eventos clave**.
- **Meta Pixel:** pega el ID numérico en **Pixel de Meta (ID)**, en la misma pantalla, y publica.
- **Vercel Analytics:** en Vercel → tu proyecto → **Analytics → Enable**. Mide visitas sin cookies. (Los eventos personalizados en Vercel requieren plan de pago; GA4 los registra gratis.)

Si activas GA4 o Meta Pixel, el aviso de privacidad ya los menciona.

## 7. Después de publicar

- **Google Search Console:** <https://search.google.com/search-console> → agrega `[DOMINIO]` → verifica por DNS → **Sitemaps** → envía `https://[DOMINIO]/sitemap.xml`.
- **Perfil de Google Business:** agrega el enlace a tu sitio.
- Prueba en tu celular: el cotizador debe abrir WhatsApp con el resumen y el prospecto debe aparecer en **Panel → Prospectos**.
- Revisa la vista para compartir en <https://developers.facebook.com/tools/debug/> (pega tu dominio).

## 8. Cómo está hecho

### Estructura

```
src/
  app/
    (site)/            Sitio público (inicio, servicios, paquetes, portafolio, cotizar, aviso)
    admin/             Panel: login, recuperar contraseña y (panel)/… secciones
    api/leads          Recibe cotizador y contacto (validación + anti-spam)
    api/admin/leads    Exporta prospectos en CSV o Excel (solo administradores)
    api/preview        Activa/desactiva la vista previa
    auth/confirm       Enlaces de invitación y recuperación de contraseña
    sitemap.ts, robots.ts, opengraph-image.tsx, icon.svg
  components/
    sections/          Secciones del sitio (Hero, Paquetes, Cotizador, …)
    mockups/           Celulares y laptop dibujados con código (sin fotos de stock)
    site/              Header, footer, botones de WhatsApp, pestañas, carrusel…
    admin/             Componentes del panel
  lib/
    data.ts            Lectura del contenido publicado (con caché)
    seed.ts            Contenido inicial (de aquí se genera supabase/seed.sql)
    content-schema.ts  Textos editables del sitio y sus valores por defecto
    admin-schemas.ts   Validación de todo lo que se guarda desde el panel
supabase/
  migrations/0001_init.sql   Tablas, funciones, permisos (RLS) y almacenamiento
  seed.sql                   Contenido inicial
  templates/                 Correos de invitación y recuperación en español
docs/                        Manual del panel y documentación de la base de datos
```

### Borrador y publicación

- Lo que editas en el panel se guarda como **borrador** en las tablas.
- **Vista previa** te muestra el sitio con el borrador (solo tú lo ves).
- **Publicar** toma una "foto" de todo el contenido (`publish_site()`, en la base de datos) y la guarda en `site_snapshots`. El sitio público **solo lee la última foto**, así que nunca ve algo a medias.
- Las páginas se sirven desde la caché de Vercel (rápidas) y se renuevan al publicar y cada hora (por eso una promoción con fecha de fin se apaga sola).
- Se guardan las últimas 30 publicaciones.

### Diseño

- Colores: Tinta `#0A1330`, Pulso `#3D6BFF`, Pulso oscuro `#2F55E0`, Cian `#7FE3FF`, Noche `#16224A`, Nube `#F3F6FB` y verde WhatsApp `#25D366` solo en botones de WhatsApp. Definidos en `src/app/globals.css`.
- Tipografías: Space Grotesk (títulos) e Inter (texto), servidas desde el propio sitio con `next/font`.
- Por accesibilidad, los botones principales usan Pulso oscuro (el azul Pulso con texto blanco no alcanza el contraste mínimo) y los botones de WhatsApp llevan texto oscuro sobre el verde.

### Rendimiento y SEO (resultados medidos)

Lighthouse móvil sobre la versión de producción (en local):

| Página | Rendimiento | Accesibilidad | Buenas prácticas | SEO |
| --- | --- | --- | --- | --- |
| Inicio | 89–92 | 96 | 100 | 100 |
| Paquetes | 96 | 96 | 100 | 100 |
| Servicio (detalle) | 94 | 96 | 100 | 100 |
| Cotizar | 95 | 96 | 100 | 100 |
| Aviso de privacidad | 95 | 96 | 100 | 100 |

- El único aviso de accesibilidad es el contraste del "WEB" azul del logotipo sobre fondo oscuro. Se respeta el color de marca; las normas WCAG eximen a los logotipos.
- Los casos marcados como **Ejemplo** llevan `noindex` a propósito (no deben aparecer en Google como proyectos reales), por eso esas páginas marcan SEO bajo.
- Incluye datos estructurados `ProfessionalService` con catálogo de ofertas, `Offer` por paquete, `Service` por servicio y `FAQPage`; Open Graph con imagen generada; `sitemap.xml` y `robots.txt` (el panel no se indexa).

## 9. Seguridad

- **Ninguna llave secreta en el navegador.** La llave `service_role` solo se usa en el servidor (prospectos, vista previa, invitaciones).
- **RLS (Row Level Security)** en todas las tablas: el público solo puede leer la versión publicada; los prospectos solo los ven los administradores.
- **Roles:** *Administrador* (todo) y *Editor* (solo portafolio, testimonios y textos). Los permisos se validan en la base de datos, no solo en las pantallas.
- **Rutas del panel protegidas** con `src/proxy.ts` y de nuevo en cada página y acción del servidor.
- **Formularios:** validación en el servidor, campo trampa para robots, tiempo mínimo de llenado, verificación de origen y límite de envíos por IP (3 cada 10 minutos, 10 al día). La IP se guarda anonimizada.
- **Imágenes:** solo WebP, JPG o PNG de máximo 5 MB. El panel las recorta y las convierte a WebP antes de subirlas.
- **Exportaciones CSV** protegidas contra fórmulas maliciosas al abrirlas en Excel.
- Encabezados de seguridad (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`).

## 10. Solución de problemas

| Problema | Solución |
| --- | --- |
| El panel dice "Conecta Supabase" | Faltan variables de entorno. Revisa `.env.local` o las de Vercel y vuelve a publicar. |
| Cambié algo y no se ve en el sitio | Presiona **Publicar** en el panel. |
| Entré y dice que no tengo permiso | Tu usuario no tiene rol. Un administrador debe asignarlo en **Panel → Usuarios**. |
| El enlace del correo no funciona | Revisa **Site URL**, **Redirect URLs** y que pegaste las plantillas de correo (sección 3.3). |
| No llegan los correos | Revisa spam. Sin SMTP propio, Supabase solo envía a los correos del equipo del proyecto y pocos por hora: configura SMTP (sección 3.3). |
| Las imágenes no aparecen después de cambiar de proyecto de Supabase | `NEXT_PUBLIC_SUPABASE_URL` se usa al compilar; vuelve a publicar en Vercel. |
| Quiero volver a una versión anterior | Las últimas 30 publicaciones quedan en la tabla `site_snapshots`. Un desarrollador puede restaurar una copiando su columna `data` en una fila nueva. |

## Comandos

| Comando | Para qué |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Compilar para producción |
| `npm run start` | Correr la versión compilada |
| `npm run typecheck` | Revisar tipos de TypeScript |
| `npm run seed:sql` | Regenerar `supabase/seed.sql` desde `src/lib/seed.ts` |
