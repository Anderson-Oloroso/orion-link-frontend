# STACK_TECH — Stack Tecnológico (`orion-link-frontend`)

## 1. Lenguajes y Estándares Web Nativos

| Tecnología | Estándar / Especificación | Rol en el Proyecto |
|---|---|---|
| **HTML5 Semántico** | Living Standard (`<header>`, `<main>`, `<section>`, `<nav>`, `<article>`, `data-page`, `data-roles`) | Estructura multipágina desacoplada en [`index.html`](../index.html) y los 8 archivos de [`pages/`](../pages/dashboard.html). |
| **CSS3 Moderno** | CSS Custom Properties, Grid, Flexbox, `clamp()` | Sistema de diseño bitema en [`css/styles.css`](../css/styles.css) con paleta oficial **Orion Link** (Modo Claro `#F5F8FC`/`#06142E`/`#0077E6` y Modo Noche NOC `#01091D`/`#19B5FE`) y semáforo óptico `dBm`. |
| **JavaScript (ES2022+ Modules)** | Vanilla JS nativo (`<script type="module">`) | 100% Orientado a Objetos sin transpiladores, sin bundlers ni dependencias npm en tiempo de ejecución. |
| **SVG Vectorial** | SVG 1.1 con gradientes lineales | Isotipo oficial orbital FTTH ([`assets/img/orion-link-mark.svg`](../assets/img/orion-link-mark.svg)) usado en topbar, hero y favicon. |
| **Markdown (GFM)** | GitHub Flavored Markdown | Suite documental completa del repositorio. |

---

## 2. Hosting, Seguridad de Red e Integración

| Herramienta / Servicio | Configuración | Propósito |
|---|---|---|
| **Netlify** | [`netlify.toml`](../netlify.toml) (`publish = "."`, cabeceras `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`) | Despliegue estático atómico con HTTPS en [`https://orion-link-frontend.netlify.app`](https://orion-link-frontend.netlify.app). |
| **Fetch API + Cookies** | `credentials: 'include'`, `cache: 'no-store'`, `Authorization: Bearer` | Comunicación segura contra [`orion-link-backend`](https://github.com/Anderson-Oloroso/orion-link-backend) alojado en Railway. |
| **Web Storage API** | `localStorage` + `sessionStorage` + eventos `pageshow` / `visibilitychange` | Persistencia de tema, URL de API y bandera activa de sesión para bloqueo estricto post-logout ante botón "Atrás" (`bfcache`). |
