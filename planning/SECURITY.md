# SECURITY — Seguridad en Cliente, Sesión y Reglas de Secretos (`orion-link-frontend`)

---

> [!CAUTION]
> ## REGLA EXPLÍCITA Y OBLIGATORIA: PROHIBICIÓN ABSOLUTA SOBRE `.env`
>
> **ESTÁ TERMINANTEMENTE PROHIBIDO LEER, ABRIR, IMPRIMIR, INDEXAR, COPIAR O EXPONER EL ARCHIVO `.env`.**
>
> Esta prohibición aplica de manera absoluta a **todo agente de IA, subagente, herramienta automatizada, script de diagnóstico o colaborador**.
>
> - **ÚNICAMENTE está permitido leer [`.env.example`](https://github.com/Anderson-Oloroso/orion-link-backend/blob/main/.env.example)** en el repositorio hermano cuando se requiera consultar la plantilla de variables de entorno.
> - En `orion-link-frontend`, `.env` y `.env.local` están bloqueados en `.gitignore` y el navegador jamás debe almacenar secretos de servidor, cadenas de conexión ni contraseñas en código fuente o HTML.

---

## 1. Protección de Sesión y Bloqueo del Botón "Atrás" (`bfcache` Guard)

1. **Bandera Activa de Sesión + Limpieza Total (`ApiClient`):**
   - [`js/api.js`](../js/api.js) combina `orion_link_session_active` en `sessionStorage` con la cookie `HttpOnly` emitida por el servidor.
   - Ante cualquier respuesta `401 Unauthorized` o al cerrar sesión, `ApiClient.clearSession()` purga token, usuario en `localStorage` y la bandera de `sessionStorage`.
2. **Reemplazo de Historial (`window.location.replace`):**
   - Tanto el login exitoso en [`js/auth.js`](../js/auth.js) como el logout en [`js/app.js`](../js/app.js) usan `window.location.replace(...)` en vez de `window.location.href` para no dejar rutas privadas apiladas en el historial.
3. **Guardia `pageshow` y `visibilitychange` (`DashboardApp.installBackButtonGuard`):**
   - Si el usuario cierra sesión y presiona **"Atrás"**, el navegador detecta `event.persisted` (restauración desde `bfcache`), `navigation.type === 'back_forward'` o la ausencia de bandera activa, **vacía inmediatamente `document.body.innerHTML = ''`**, verifica `GET /auth/me` (que rechaza tokens revocados por `jti`) y redirige a `auth.html`.
4. **Metadatos Anti-Caché en Todas las Vistas Protegidas:**
   - Las 7 páginas protegidas en `pages/` declaran `<meta http-equiv="Cache-Control" content="no-cache, no-store, must-revalidate">` y `ApiClient` realiza cada `fetch` con `cache: 'no-store'`.

---

## 2. Prevención de XSS, Control de Acceso RBAC y Cabeceras Netlify

| Amenaza / Riesgo | Defensa Implementada | Archivo Responsable |
|---|---|---|
| **XSS (Cross-Site Scripting)** | Toda cadena proveniente de la API o base de datos pasa por `UIUtils.escapeHtml()` antes de inyectarse en tablas, badges o banners. | [`js/utils.js`](../js/utils.js), [`js/app.js`](../js/app.js), [`js/role-workspaces.js`](../js/role-workspaces.js) |
| **Acceso Directo por URL a Vistas de Otro Rol** | `DashboardApp.init()` verifica `workspaceStrategy.isPageAllowed(currentPageId)` antes de descargar datos y redirige a `dashboard.html` si el rol no tiene permiso sobre esa vista HTML. | [`js/app.js`](../js/app.js), [`js/role-workspaces.js`](../js/role-workspaces.js) |
| **Fuga de Datos Demo o Credenciales Quemadas** | Se eliminaron todas las credenciales y métricas estáticas del HTML; las cuentas de acceso rápido se consultan en vivo desde MySQL (`/auth/roles-directory`). | [`pages/auth.html`](../pages/auth.html), [`js/auth.js`](../js/auth.js), [`index.html`](../index.html) |
| **Clickjacking / MIME Sniffing** | Cabeceras globales `X-Frame-Options = "DENY"`, `X-Content-Type-Options = "nosniff"` y `Referrer-Policy = "strict-origin-when-cross-origin"`. | [`netlify.toml`](../netlify.toml) |
| **Exposición de Archivos de Entorno / CLI** | `.gitignore` excluye `.env`, `.env.local` y `.netlify/`; rige la prohibición estricta de no leer `.env` (solo `.env.example`). | [`.gitignore`](../.gitignore) |
