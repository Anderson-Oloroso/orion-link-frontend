# AGENTS — Roles de Agentes IA, Reglas del Repositorio y Modelos Utilizados (`orion-link-frontend`)

Este documento define las directrices operativas para cualquier agente de IA que colabore en **`orion-link-frontend`**, los roles especializados aplicados durante su desarrollo y los modelos de IA de la suscripción utilizados.

---

## 1. Reglas Operativas para Agentes en este Repositorio

1. **Prohibición Absoluta de Lectura de Secretos (`.env`):**
   - Todo agente tiene **estrictamente prohibido** leer, abrir, imprimir, indexar o copiar `.env` o `.env.local` en cualquier entorno o repositorio hermano.
   - Para consultar variables de referencia del backend únicamente se permite revisar [`.env.example`](https://github.com/Anderson-Oloroso/orion-link-backend/blob/main/.env.example).
   - Nunca se deben introducir secretos, contraseñas ni datos demo estáticos en HTML, CSS o módulos JS.
2. **Arquitectura Multipágina & Estrategia Polimórfica OOP:**
   - Respetar la separación por dominio bajo `pages/` (`dashboard.html`, `topology.html`, `outages.html`, `contracts.html`, `tickets.html`, `dispatches.html`, `users.html`) y declarar `<body data-page="...">`.
   - Toda vista o permiso por rol se gestiona desde [`js/role-workspaces.js`](../js/role-workspaces.js) (`RoleWorkspaceStrategy`).
3. **Seguridad en Cliente (`bfcache` & XSS):**
   - Mantener la guardia `pageshow`/`visibilitychange` en [`js/app.js`](../js/app.js), navegación por `window.location.replace(...)` y saneamiento obligatorio con `UIUtils.escapeHtml(...)`.
4. **Flujo de Versionado (Gitflow):**
   - Trabajar cambios atómicos en ramas `feature/*`, `fix/*`, `refactor/*` o `docs/*`, integrar hacia `develop` con `--no-ff` y publicar hacia `main` con etiqueta SemVer.

---

## 2. Roles de Agentes Especialistas Empleados

| Rol de Ingeniería | Fase / Alcance | Responsabilidad y Entregables |
|---|---|---|
| **Ingeniero Web Fullstack** | Fundación, dashboards polimórficos, separación multipágina y producción (`v1.0.0`, `v1.1.0`, `v1.3.0`, `v1.4.0`) | Desarrollar los módulos Vanilla JS ES2022+ OOP (`ApiClient`, `DashboardApp`, `RoleWorkspaceStrategy`, `AuthPageController`, `LandingController`), extraer las 6 vistas HTML desde `dashboard.html`, eliminar datos demo y conectar Netlify con Railway. |
| **Arquitecto de Diseño Visual y Diagramas** | Identidad de marca bitema y diagramas (`v1.0.0`, `v1.2.0`) | Diseñar los diagramas HTML/SVG (`docs/diagrams/`), construir el isotipo SVG [`assets/img/orion-link-mark.svg`](../assets/img/orion-link-mark.svg) e implementar la paleta bitema Claro / Modo Noche NOC en [`css/styles.css`](../css/styles.css). |
| **Auditor de Seguridad en Cliente** | Sesión post-logout, XSS y política de secretos (`v1.1.0`, `v1.5.0`) | Implementar la protección anti-`bfcache`, el reemplazo de historial, el control RBAC por vista HTML y fijar en [`SECURITY.md`](./SECURITY.md) la regla explícita sobre `.env`. |
| **Líder de Entrega y Gitflow** | Control de versiones y despliegue Netlify (`v1.0.0` – `v1.5.0`) | Organizar commits atómicos por archivo/módulo, fusiones `--no-ff` a `develop` y `main`, tags SemVer y publicación continua en Netlify. |
| **Subagentes de Auditoría (Solo-Lectura)** | Inspección previa a refactorización (`v1.0.0`, `v1.3.0`) | Inventariar selectores DOM, formularios, tablas y reglas `[data-roles]` antes de dividir `dashboard.html` en 7 vistas protegidas independientes, y validar limpieza de archivos `.md`. |

---

## 3. Modelos de IA de la Suscripción Utilizados

Distribución de modelos de la suscripción por nivel técnico y complejidad de tarea:

| Nivel de Responsabilidad | Modelo de la Suscripción | Uso Aplicado en `orion-link-frontend` |
|---|---|---|
| **Diseño UI, Arquitectura Multipágina y Despliegue Cloud** | **Gemini 4 Neon** / **Gemini 4 Argon** | Implementación del sistema bitema, jerarquía polimórfica de 4 dashboards, eliminación total de datos demo, despliegue en Netlify y redacción de la suite documental (`README.md`, `ARCHITECTURE.md`, `SECURITY.md`, `DECISIONS.md`, `CHANGELOG.md`). |
| **Refactorización Crítica y Cumplimiento Estructural** | **Claude Opus 5.5** | Estructuración de planes de modularización, verificación estricta de permisos RBAC y consistencia entre repositorio frontend y backend. |
| **Subagentes de Investigación en Solo-Lectura** | **Modelos rápidos / equilibrados de la suscripción** | Mapeo de IDs DOM en `dashboard.html` y `js/app.js`, además de auditoría de higiene documental sin recargar el contexto principal. |
