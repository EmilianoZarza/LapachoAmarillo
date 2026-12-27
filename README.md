# Lapacho Amarillo S.R.L. — Nueva Web Institucional

Rediseño completo desde cero de [lapachoamarillo.com](https://lapachoamarillo.com/) como sitio estático moderno, rápido, bilingüe (ES/EN) y sin base de datos ni dependencias pesadas.

## Características principales

- **Diseño editorial B2B agro-exportador** inspirado en Tucumán (verde bosque profundo, amarillo lapacho y tonos travertino).
- **Bilingüe real (ES / EN)** con selector en el header y persistencia local (`localStorage`).
- **Detalles 3D livianos (sin WebGL pesado):**
  - Diagrama isométrico interactivo en capas 3D para la integración vertical (*Fincas 300 ha → Empaque 9.000 m² → Exportación 350 contenedores*).
  - Micro-interacciones de inclinación/profundidad 3D (`[data-tilt]`) en tarjetas, métricas y galería, respetando `prefers-reduced-motion`.
- **Galería con Lightbox** accesible por teclado (`Escape`, `←`, `→`).
- **Calendario visual de campaña** (exportación marzo–agosto y mercado interno todo el año).
- **Correcciones sobre la web original:**
  - Enlaces reales `https://wa.me/...` para los 3 socios gerentes.
  - Teléfono de María Pía Antoni corregido (`+54 9 381 5045820`, sin `381` duplicado).
  - Año dinámico en el footer (corrige `© 20018`).
  - Sin superposición de botones flotantes, sin scroll horizontal y header sticky funcional.
  - Sin rutas huérfanas ni plugins desactualizados.

## Arquitectura y seguridad

- **Sin base de datos** (HTML5 + CSS Vanilla + JS Vanilla sin `innerHTML` inseguro).
- **Cabeceras de seguridad listas para producción** en `_headers` (Netlify / Cloudflare Pages), `vercel.json` (Vercel) y `.htaccess` (Apache):
  - `Content-Security-Policy`
  - `Strict-Transport-Security`
  - `X-Frame-Options: DENY`
  - `X-Content-Type-Options: nosniff`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy`
- **Formulario comercial protegido** con honeypot invisible, control de tiempo mínimo de envío y validación estricta. Abre el cliente de correo hacia `info@lapachoamarillo.com.ar` sin exponer credenciales ni enviar datos a terceros.
- **Ofuscación básica de emails** en el HTML (`data-email-user` / `data-email-domain`) para reducir scraping automático.
- **Iframe de mapa aislado** con `sandbox` y `referrerpolicy`.

## Estructura del proyecto

```text
├── index.html          # Estructura semántica y SEO
├── styles.css          # Sistema de diseño, responsive y capas 3D
├── script.js           # i18n ES/EN, interacciones 3D, lightbox y formulario
├── assets/images/      # Fotografías optimizadas
├── _headers            # Cabeceras de seguridad (Netlify / Cloudflare Pages)
├── vercel.json         # Cabeceras de seguridad (Vercel)
├── .htaccess           # Cabeceras de seguridad (Apache)
├── robots.txt
└── sitemap.xml
```

## Cómo agregar Supabase o backend de formulario en el futuro

Si más adelante necesitan guardar consultas comerciales en base de datos o editar contenidos desde un panel:
1. Crear un proyecto en **Supabase** con **Row Level Security (RLS)** habilitado.
2. Conectar un endpoint serverless (Edge Function o Cloudflare Worker) con **Cloudflare Turnstile** y *rate limiting*.
3. Reemplazar el bloque `mailto:` en `script.js` por un `fetch()` hacia ese endpoint.
