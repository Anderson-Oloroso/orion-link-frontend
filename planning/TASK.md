# TASK — Registro de Tareas Realizadas (`orion-link-frontend`)

Historial de tareas ejecutadas en **`orion-link-frontend`** trazadas contra [`DECISIONS.md`](./DECISIONS.md).

---

## Hitos Integrados y Publicados en GitHub / Netlify

### `v1.5.0` · Gobernanza Documental, Reacondicionamiento de Agentes y Changelog
- [x] **T-015 (ADR-008):** Generar la suite documental completa (`README.md`, `IA_CONTENT.md`, `ARCHITECTURE.md`, `STACK_TECH.md`, `SECURITY.md` con prohibición explícita de `.env`, `DECISIONS.md`, `TASK.md`, `SKILLS.md`).
- [x] **T-016 (ADR-008):** Reacondicionar [`AGENTS.md`](./AGENTS.md) con lineamientos públicos del proyecto (sin referencias de memoria personal) e incorporar [`CHANGELOG.md`](../CHANGELOG.md).

### `v1.4.0` – `v1.4.1` · Cero Datos Demo y Despliegue en Netlify conectado a Railway
- [x] **T-012 (ADR-006):** Eliminar métricas estáticas de [`index.html`](../index.html) y botones/valores de prueba quemados de [`pages/auth.html`](../pages/auth.html).
- [x] **T-013 (ADR-006 / ADR-007):** Actualizar [`js/auth.js`](../js/auth.js) para poblar perfiles activos en tiempo real desde MySQL (`/auth/roles-directory`) y [`js/api.js`](../js/api.js) para enlazar Netlify con Railway.
- [x] **T-014 (ADR-008):** Crear sitio `orion-link-frontend` en Netlify, añadir `.netlify/` a `.gitignore`, desplegar a `https://orion-link-frontend.netlify.app` y documentar URLs cruzadas en `README.md`.

### `v1.3.0` – `v1.3.1` · Arquitectura Multipágina HTML y Logotipo Único
- [x] **T-010 (ADR-004):** Extraer 6 vistas HTML independientes (`topology.html`, `outages.html`, `contracts.html`, `tickets.html`, `dispatches.html`, `users.html`), reducir `dashboard.html` a centro de mando con directorio de módulos e implementar guardia RBAC + carga selectiva en `js/app.js` y `js/role-workspaces.js`.
- [x] **T-011 (ADR-002):** Incorporar logotipo horizontal oficial (`assets/img/orion-link-logo.png`) y enlaces cruzados en `README.md`.

### `v1.1.0` – `v1.2.0` · Identidad Visual, Polimorfismo 4 Roles y Guardia Anti-`bfcache`
- [x] **T-007 (ADR-005):** Implementar guardia `pageshow`/`visibilitychange`, `window.location.replace`, bandera en `sessionStorage` y eliminación de fallback de usuario cacheado.
- [x] **T-008 (ADR-003):** Implementar `RoleWorkspaceStrategy` y sus 4 subclases especializadas para `admin`, `support_agent`, `field_tech` y `customer`.
- [x] **T-009 (ADR-002):** Integrar isotipo vectorial SVG [`orion-link-mark.svg`](../assets/img/orion-link-mark.svg), favicon y paleta oficial bitema en [`css/styles.css`](../css/styles.css) y todas las vistas HTML.

### `v1.0.0` · Fundación Visual y Conexión API
- [x] **T-001 – T-006 (ADR-001 / ADR-008):** Maquetar `index.html`, `pages/auth.html` y `pages/dashboard.html`, diagrama arquitectónico y flujo de 4 roles en `docs/diagrams/`, `netlify.toml`, cliente API dual cookie/Bearer y publicación inicial en GitHub con Gitflow atómico.
