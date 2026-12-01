# IA_CONTENT — Contexto Integral de Orion Link Frontend (`orion-link-frontend`)

Este documento resume el propósito, los flujos de usuario, las reglas de negocio visibles y el mapa de integración del cliente web **`orion-link-frontend`** para contexto rápido de agentes de IA y desarrolladores.

---

## 1. ¿Qué es Orion Link Frontend?

**Orion Link Frontend** es una aplicación web multipágina **sin frameworks pesados ni datos demo quemados**, escrita con **HTML5 semántico**, **CSS3 bitema (Modo Claro / Modo Noche NOC)** y **JavaScript ES2022+ Modules 100% Orientado a Objetos**. Consume directamente la API REST de [`orion-link-backend`](https://github.com/Anderson-Oloroso/orion-link-backend) respaldada por **MySQL 8.0 InnoDB** en Railway.

---

## 2. Flujo de Interfaz por Vistas y 4 Roles Operativos

1. **Monitor Público ([`index.html`](../index.html)):** Muestra métricas globales, salud en vivo de Cajas NAP y planes simétricos FTTH consultados directamente desde `GET /api/v1/dashboard/summary`, `GET /api/v1/topology/naps` y `GET /api/v1/plans`.
2. **Portal de Autenticación ([`pages/auth.html`](../pages/auth.html)):** Consulta en tiempo real `GET /api/v1/auth/roles-directory` para mostrar las cuentas activas por rol en MySQL InnoDB, además de ofrecer login dual y registro de nuevos suscriptores con DPI (13 dígitos).
3. **Centro de Mando Polimórfico ([`pages/dashboard.html`](../pages/dashboard.html)):** Instancia la estrategia OOP correspondiente al rol autenticado (`RoleWorkspaceStrategy`) para mostrar KPIs dedicados, widget operativo exclusivo y tarjetas hacia las vistas HTML autorizadas:

| Rol | Estrategia OOP (`js/role-workspaces.js`) | Vistas HTML Autorizadas (`allowedPages`) | Enfoque Visual y Operativo |
|---|---|---|---|
| **`admin`** | `AdminNocWorkspace` | `dashboard`, `topology`, `outages`, `contracts`, `tickets`, `dispatches`, `users` | Radar NOC de Cajas NAP, 6 KPIs ejecutivos, declaración manual de fallas masivas y auditoría RBAC de usuarios. |
| **`support_agent`** | `SupportAgentWorkspace` | `dashboard`, `tickets`, `contracts`, `outages`, `dispatches` | Protocolo de triaje N1/N2, simulador dBm para diagnóstico remoto, resolución N1 y escalamiento a cuadrillas. |
| **`field_tech`** | `FieldTechWorkspace` | `dashboard`, `dispatches`, `topology` | Hoja de ruta activa de cuadrilla, marcado `on_site` y cierre con certificación obligatoria `-14.00` a `-25.00 dBm`. |
| **`customer`** | `CustomerPortalWorkspace` | `dashboard`, `contracts`, `tickets` | Resumen de velocidad/cuota, estado del router ONU, autodiagnóstico en un clic (sin campos técnicos de inyección) y tickets propios. |

---

## 3. Ecosistema y Despliegues en Vivo

| Componente | Repositorio GitHub | URL en Producción |
|---|---|---|
| **Frontend (`orion-link-frontend`)** | [github.com/Anderson-Oloroso/orion-link-frontend](https://github.com/Anderson-Oloroso/orion-link-frontend) | [`https://orion-link-frontend.netlify.app`](https://orion-link-frontend.netlify.app) |
| **Backend (`orion-link-backend`)** | [github.com/Anderson-Oloroso/orion-link-backend](https://github.com/Anderson-Oloroso/orion-link-backend) | [`https://orion-link-backend-production.up.railway.app/api/v1/health`](https://orion-link-backend-production.up.railway.app/api/v1/health) |
