# ARCHITECTURE — Arquitectura Multipágina y Árbol de Directorios (`orion-link-frontend`)

## 1. Arquitectura Modular Multipágina + Estrategia OOP Polimórfica

En lugar de concentrar todos los paneles en un único archivo monolítico, **`orion-link-frontend`** separa cada dominio operativo en su propia vista HTML bajo `pages/` (`<body data-page="...">`), orquestada por clases estáticas y polimórficas en `js/`:

```text
Navegador del Usuario
   │
   ├── Público: index.html (LandingController) · pages/auth.html (AuthPageController)
   │
   └── Vistas Protegidas (DashboardApp en js/app.js + guardia anti-bfcache + guardia RBAC por página):
         ├── pages/dashboard.html   (data-page="dashboard")   ──▶ Centro de mando ejecutivo + KPIs + directorio de módulos
         ├── pages/topology.html    (data-page="topology")    ──▶ [admin, field_tech] Topología OLT & Cajas NAP
         ├── pages/outages.html     (data-page="outages")     ──▶ [admin, support_agent] Fallas Masivas FTTH
         ├── pages/contracts.html   (data-page="contracts")   ──▶ [admin, support_agent, customer] Contratos & Diagnóstico dBm
         ├── pages/tickets.html     (data-page="tickets")     ──▶ [admin, support_agent, customer] Tickets de Soporte & SLA
         ├── pages/dispatches.html  (data-page="dispatches")  ──▶ [admin, support_agent, field_tech] Despacho de Cuadrillas
         └── pages/users.html       (data-page="users")       ──▶ [admin] Auditoría RBAC de Usuarios
                │
                ▼
      [RoleWorkspaceStrategy] (`js/role-workspaces.js`)
         ├── AdminNocWorkspace
         ├── SupportAgentWorkspace
         ├── FieldTechWorkspace
         └── CustomerPortalWorkspace
                │
                ▼
      [ApiClient] (`js/api.js`) ──▶ fetch(..., credentials:'include', cache:'no-store') ──▶ Railway API
```

---

## 2. Responsabilidades de los Módulos JavaScript (`js/`)

| Archivo | Clase(s) | Responsabilidad Principal |
|---|---|---|
| [`js/api.js`](../js/api.js) | `ApiClient` | Resuelve automáticamente la URL base (`localhost` vs Railway producción), envía cookies `HttpOnly` + Bearer con cabeceras `no-store` y limpia sesión ante `401`. |
| [`js/role-workspaces.js`](../js/role-workspaces.js) | `RoleWorkspaceStrategy` + 4 subclases | Define `allowedPages`, menú de navegación por rol, KPIs específicos, widget exclusivo y tarjetas de módulo en `dashboard.html`. |
| [`js/app.js`](../js/app.js) | `DashboardApp` | Verifica sesión contra `/auth/me`, ejecuta guardia `pageshow`/`visibilitychange` contra `bfcache`, impone acceso por página (`isPageAllowed`) y carga únicamente los endpoints de la vista activa (`refreshPageData`). |
| [`js/auth.js`](../js/auth.js) | `AuthPageController` | Consulta cuentas reales por rol desde `/auth/roles-directory`, procesa login/registro y reemplaza historial con `window.location.replace`. |
| [`js/landing.js`](../js/landing.js) | `LandingController` | Hidrata métricas NOC, tabla pública de Cajas NAP y planes simétricos FTTH desde la base de datos. |
| [`js/theme.js`](../js/theme.js) | `ThemeManager` | Conmuta y persiste el tema visual bitema (Modo Claro / Modo Noche NOC) alineado con la marca Orion Link. |
| [`js/utils.js`](../js/utils.js) | `UIUtils` | Escape anti-XSS (`escapeHtml`), notificaciones toast, badges de potencia óptica `dBm` e indicador interactivo de conexión a la API. |

---

## 3. Árbol Completo de Directorios (`orion-link-frontend`)

```text
orion-link-frontend/
├── assets/
│   └── img/
│       ├── orion-link-logo.png            # Logotipo horizontal oficial Orion Link
│       └── orion-link-mark.svg            # Isotipo vectorial SVG oficial y favicon
├── css/
│   └── styles.css                         # Sistema de diseño bitema (tokens Claro y Modo Noche NOC)
├── docs/
│   └── diagrams/
│       ├── orion-link-architecture.html   # Diagrama visual HTML/SVG de arquitectura
│       └── orion-link-role-flow.html      # Diagrama visual HTML/SVG del flujo de 4 roles
├── js/
│   ├── api.js
│   ├── app.js
│   ├── auth.js
│   ├── landing.js
│   ├── role-workspaces.js
│   ├── theme.js
│   └── utils.js
├── pages/
│   ├── auth.html                          # Acceso multi-rol y registro de suscriptores
│   ├── contracts.html                     # Contratos FTTH y Diagnóstico Óptico Remoto
│   ├── dashboard.html                     # Centro de mando ejecutivo polimórfico
│   ├── dispatches.html                    # Órdenes de cuadrilla en campo y certificación dBm
│   ├── outages.html                       # Monitor y declaración de Fallas Masivas FTTH
│   ├── tickets.html                       # Tickets de soporte y triaje N1/N2
│   ├── topology.html                      # Topología de Planta Externa (OLTs y Cajas NAP)
│   └── users.html                         # Directorio y Auditoría RBAC (Exclusivo Admin)
├── planning/
│   ├── AGENTS.md
│   ├── ARCHITECTURE.md
│   ├── DECISIONS.md
│   ├── IA_CONTENT.md
│   ├── SECURITY.md
│   ├── SKILLS.md
│   ├── STACK_TECH.md
│   └── TASK.md
├── .gitignore                             # Excluye .env, .env.local, node_modules/ y .netlify/
├── CHANGELOG.md
├── index.html                             # Landing page y monitor público de red FTTH
├── netlify.toml                           # Reglas de publicación y cabeceras HTTP de seguridad en Netlify
└── README.md
```
