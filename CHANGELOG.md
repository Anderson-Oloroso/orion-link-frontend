# CHANGELOG — Historial de Versiones (`orion-link-frontend`)

Todos los cambios relevantes de este repositorio se documentan siguiendo el formato [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/) y [Versionado Semántico (SemVer)](https://semver.org/lang/es/).

---

## [1.5.3] - 2026-12-01

### Cambiado
- Actualizada la URL oficial de producción en Netlify a [`https://orion-link.netlify.app`](https://orion-link.netlify.app) en [`README.md`](./README.md) y documentación bajo [`planning/`](./planning/IA_CONTENT.md).

---

## [1.5.2] - 2026-12-01

### Añadido
- Propagación de cabeceras `Retry-After`, `RateLimit-Limit`, `RateLimit-Remaining` y `RateLimit-Reset` en errores HTTP dentro de [`ApiClient.request()`](./js/api.js).
- Cooldown regresivo en [`AuthPageController.applyRateLimitCooldown()`](./js/auth.js) con deshabilitación accesible (`disabled`, `aria-disabled="true"`) del botón submit ante respuestas `429`.
- Estilo visual `.status-dot.warning`, `.toast.warning` y estados `:disabled` accesibles en [`css/styles.css`](./css/styles.css) para modo claro y modo noche NOC.

### Corregido
- Preservación de la sesión autenticada en [`DashboardApp.verifySessionStrict()`](./js/app.js) ante errores `429` transitorios en `/auth/me`, evitando expulsión falsa a `auth.html`.
- Manejo diferenciado en [`UIUtils.checkHealth()`](./js/utils.js) para reportar `"API Limitada (429)"` en lugar de `"API Desconectada"`.

---

## [1.5.1] - 2026-12-01

### Cambiado
- Unificación de los 8 documentos de planificación, arquitectura y gobernanza (`IA_CONTENT.md`, `ARCHITECTURE.md`, `STACK_TECH.md`, `SECURITY.md`, `DECISIONS.md`, `TASK.md`, `AGENTS.md`, `SKILLS.md`) dentro de la carpeta dedicada [`planning/`](./planning/ARCHITECTURE.md), manteniendo `README.md` y `CHANGELOG.md` en la raíz del repositorio y actualizando todos los enlaces cruzados.

---

## [1.5.0] - 2026-11-30

### Añadido
- Suite completa de gobernanza y documentación técnica del frontend: [`IA_CONTENT.md`](./planning/IA_CONTENT.md), [`ARCHITECTURE.md`](./planning/ARCHITECTURE.md), [`STACK_TECH.md`](./planning/STACK_TECH.md), [`SECURITY.md`](./planning/SECURITY.md) (con prohibición explícita de lectura sobre `.env`), [`DECISIONS.md`](./planning/DECISIONS.md), [`TASK.md`](./planning/TASK.md), [`AGENTS.md`](./planning/AGENTS.md), [`SKILLS.md`](./planning/SKILLS.md) y este `CHANGELOG.md`.

### Cambiado
- Reacondicionado [`AGENTS.md`](./planning/AGENTS.md) con roles públicos de ingeniería, reglas operativas de frontend/seguridad y modelos de IA empleados.
- Actualizado [`README.md`](./README.md) con índice directo hacia todos los documentos técnicos.

---

## [1.4.1] - 2026-11-25

### Añadido
- Enlaces de producción en vivo entre Netlify (`orion-link-frontend`) y Railway (`orion-link-backend`) en [`README.md`](./README.md).

---

## [1.4.0] - 2026-11-25

### Cambiado
- Eliminación total de cifras estáticas en [`index.html`](./index.html) y de credenciales demo quemadas en [`pages/auth.html`](./pages/auth.html): la vista de acceso consulta ahora `GET /api/v1/auth/roles-directory` en vivo desde MySQL InnoDB (`AuthPageController.loadRolesDirectoryFromDatabase()`).
- Detección automática de entorno en [`ApiClient`](./js/api.js) conectando dominios de producción directamente contra `https://orion-link-backend-production.up.railway.app/api/v1`.
- Despliegue del sitio en Netlify (`https://orion-link-frontend.netlify.app`) y exclusión de `.netlify/` en [`.gitignore`](./.gitignore).

---

## [1.3.1] - 2026-11-25

### Cambiado
- Adopción de un único logotipo horizontal oficial (`assets/img/orion-link-logo.png`) y enlaces cruzados entre repositorios hermanos en [`README.md`](./README.md).

---

## [1.3.0] - 2026-11-25

### Cambiado
- Desacoplamiento del dashboard monolítico en **7 vistas HTML protegidas independientes** bajo `pages/`: `dashboard.html` (centro de mando ejecutivo), `topology.html`, `outages.html`, `contracts.html`, `tickets.html`, `dispatches.html` y `users.html`.
- Navegación multipágina filtrada por rol, guardia RBAC por archivo HTML (`isPageAllowed`) y carga selectiva de endpoints por vista (`refreshPageData`) en [`js/role-workspaces.js`](./js/role-workspaces.js) y [`js/app.js`](./js/app.js).

---

## [1.2.0] - 2026-11-25

### Añadido
- Identidad visual oficial de **Orion Link**: isotipo vectorial SVG [`assets/img/orion-link-mark.svg`](./assets/img/orion-link-mark.svg), favicon SVG y sistema de color bitema Claro / Modo Noche NOC en [`css/styles.css`](./css/styles.css).

---

## [1.1.0] - 2026-11-25

### Añadido
- Jerarquía polimórfica [`RoleWorkspaceStrategy`](./js/role-workspaces.js) con 4 espacios de trabajo diferenciados (`AdminNocWorkspace`, `SupportAgentWorkspace`, `FieldTechWorkspace`, `CustomerPortalWorkspace`).
- Guardia estructural anti-`bfcache` para bloquear restauración de sesión al pulsar "Atrás" tras cerrar sesión (`pageshow`, `visibilitychange`, `sessionStorage`, `cache: 'no-store'` y `window.location.replace`).

---

## [1.0.0] - 2026-11-25

### Añadido
- Interfaz inicial HTML5 + CSS3 bitema + Vanilla JS OOP, landing pública de Cajas NAP y planes FTTH, diagramas visuales en `docs/diagrams/` y configuración [`netlify.toml`](./netlify.toml).
