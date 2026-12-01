# Orion Link — Frontend (`orion-link-frontend`)

<p align="center">
  <img src="./assets/img/orion-link-logo.png" alt="Orion Link Logo Oficial" width="420">
</p>

Interfaz web desacoplada para **Orion Link**, Sistema CRM de Soporte Técnico y Operaciones ISP (FTTH), construida con **HTML5 semántico**, **CSS3 Bitema (Modo Claro / Modo Noche NOC)** y **JavaScript Vanilla modular (ES Modules 100% Orientado a Objetos)**, conectada en tiempo real con [`orion-link-backend`](https://github.com/Anderson-Oloroso/orion-link-backend).

## Ecosistema de Repositorios Hermanos y Despliegues en Producción (`Orion Link`)

| Componente | Plataforma Cloud / URL en Vivo | Enlace Oficial en GitHub |
|---|---|---|
| **`orion-link-frontend`** *(este repositorio)* | **Netlify (HTML5, CSS3 Bitema & Vanilla JS OOP Multipágina):** [`https://orion-link-frontend.netlify.app`](https://orion-link-frontend.netlify.app) | [github.com/Anderson-Oloroso/orion-link-frontend](https://github.com/Anderson-Oloroso/orion-link-frontend) |
| **`orion-link-backend`** *(repositorio hermano)* | **Railway (Node.js 20+ + MySQL 8.0 InnoDB):** [`https://orion-link-backend-production.up.railway.app/api/v1/health`](https://orion-link-backend-production.up.railway.app/api/v1/health) · **Swagger UI:** [`/api-docs`](https://orion-link-backend-production.up.railway.app/api-docs) | [github.com/Anderson-Oloroso/orion-link-backend](https://github.com/Anderson-Oloroso/orion-link-backend) |

---

## ¿Qué es en realidad Orion Link y cómo funciona?

**Orion Link** es una plataforma operativa para proveedores de internet por fibra óptica (**ISP / FTTH GPON**) que conecta en tiempo real a las **4 áreas críticas** de una operación de telecomunicaciones:

1. **Planta Externa y NOC (`admin`):** Monitorea cabeceras ópticas (`OLTs`), cajas de distribución en postes (`Cajas NAP` con splitters `1:8` y `1:16`) y terminales ópticas en hogares (`ONUs`), detectando de inmediato cuando un corte de fibra deja sin luz óptica (`LOS`) a un sector entero.
2. **Mesa de Ayuda y Soporte Técnico N1/N2 (`support_agent`):** Recibe los reportes de avería, lanza pruebas remotas de potencia láser (`rx_power_dbm`, latencia, pérdida de paquetes) para resolver problemas de primer nivel sin desplazar vehículos, o escala el ticket a una cuadrilla cuando confirma daño físico en la fibra.
3. **Cuadrillas Técnicas en Campo (`field_tech`):** Reciben su hoja de ruta geolocalizada, marcan su arribo al poste o domicilio (`en_route` → `on_site`) y **certifican la reparación con medidor de potencia óptica** (`-14.00` a `-25.00 dBm`) junto con los metros de cable drop utilizados.
4. **Portal de Autogestión del Cliente Suscriptor (`customer`):** Permite al titular del contrato revisar la salud de su router ONU, ejecutar un autodiagnóstico remoto en un clic, verificar si su zona tiene una falla masiva reportada y dar seguimiento a sus tickets.

---

## Arquitectura Polimórfica de Dashboards por Rol (`js/role-workspaces.js`)

En lugar de mostrar la misma pantalla genérica a todos los usuarios, `orion-link-frontend` implementa el patrón **Strategy Polimórfico Orientado a Objetos** (`RoleWorkspaceStrategy` y sus 4 subclases especializadas), de modo que cada rol recibe un **espacio de trabajo, KPIs, widgets exclusivos y pestañas radicalmente distintos**:

| Rol | Clase Polimórfica OOP | Vista Inicial por Defecto | Pestañas Habilitadas | Widget Exclusivo y Capacidades Únicas del Dashboard |
|---|---|---|---|---|
| **`admin`** | `AdminNocWorkspace` | **Topología FTTH (`panel-topology`)** | 6 pestañas: `Topología FTTH`, `Fallas Masivas`, `Contratos & Diagnóstico`, `Tickets Soporte`, `Despacho Cuadrillas`, `Usuarios & RBAC` | **Radar NOC de Planta Externa:** 6 KPIs ejecutivos de red, formulario para **declarar manualmente Fallas Masivas de Fibra**, aprovisionamiento de nuevas Cajas NAP y **Directorio de Auditoría de Usuarios y Roles RBAC**. |
| **`support_agent`** | `SupportAgentWorkspace` | **Cola de Tickets (`panel-tickets`)** | 4 pestañas: `Cola de Tickets (Triaje)`, `Diagnóstico de Contratos`, `Fallas Masivas Activas`, `Escalamiento a Cuadrillas` | **Protocolo Rápido de Triaje N1/N2:** 4 KPIs de mesa de ayuda (Cola abierta, SLA Crítico/Alto, Diagnósticos ejecutados, Fallas masivas), simulador de telemetría GPON en `dBm`, botón de **Resolución Remota N1 en 1 clic** y despacho a cuadrilla N2. |
| **`field_tech`** | `FieldTechWorkspace` | **Mis Órdenes de Campo (`panel-dispatches`)** | 2 pestañas de campo: `Mis Órdenes de Campo`, `Mapa de Cajas NAP & Postes` | **Hoja de Ruta Activa de Cuadrilla:** 4 KPIs de terreno (Órdenes pendientes, En sitio, Certificadas y Metros de fibra usados), tarjeta destacada con la próxima intervención, botón rápido **`Marcar En Sitio`** y modal de **Certificación Óptica en `dBm`** (`-14.00` a `-25.00 dBm`). |
| **`customer`** | `CustomerPortalWorkspace` | **Mi Fibra & Router ONU (`panel-contracts`)** | 2 pestañas personales: `Mi Fibra & Router ONU`, `Mis Solicitudes de Soporte` | **Resumen de Mi Servicio Instalado:** 4 KPIs personales (Velocidad simétrica contratada, Estado de mi router ONU, Nivel de señal óptica en `dBm` y Cuota mensual), botón de **Autodiagnóstico de Mi Router** (sin controles internos de inyección de `dBm`) y apertura de tickets. |

---

## Seguridad de Sesión y Bloqueo del Botón "Atrás" Post-Logout (`bfcache` Guard)

El frontend implementa una defensa multicapa en `js/api.js`, `js/auth.js` y `js/app.js` para garantizar que, una vez cerrada la sesión, sea imposible volver a visualizar el dashboard presionando el botón **"Atrás"** del navegador:

1. **Revocación Real en Servidor + Limpieza de `localStorage` y `sessionStorage`:** Al cerrar sesión, `DashboardApp` invoca `POST /api/v1/auth/logout` (que revoca el `jti` del JWT en el backend y borra la cookie `HttpOnly`) y ejecuta `ApiClient.clearSession()`.
2. **Navegación con Reemplazo de Historial (`window.location.replace`):** Tanto el login como el logout utilizan `window.location.replace(...)` en lugar de `window.location.href`, evitando que la vista privada quede apilada en el historial de retroceso.
3. **Guardia contra Back-Forward Cache (`pageshow` + `visibilitychange`):** `DashboardApp.installBackButtonGuard()` intercepta el evento `pageshow` (incluyendo restauraciones desde `bfcache` con `event.persisted === true`). Si `ApiClient.hasLocalSessionFlag()` es falso o `GET /auth/me` devuelve `401`, vacía inmediatamente el DOM (`document.body.innerHTML = ''`) y redirige a `auth.html`.

---

## Estructura del Proyecto

```text
orion-link-frontend/
├── assets/
│   └── img/
│       ├── orion-link-logo.png        # Logotipo horizontal oficial Orion Link
│       └── orion-link-mark.svg        # Isotipo vectorial SVG (anillo orbital 3D + nodo FTTH de 4 puntas)
├── css/
│   └── styles.css                  # Sistema de diseño bitema, tokens CSS de marca y semáforo óptico dBm
├── docs/
│   └── diagrams/                   # Diagramas editoriales HTML/SVG (Arquitectura y Flujo de 4 Roles)
├── js/
│   ├── api.js                      # Clase ApiClient (fetch wrapper no-store, Cookie HttpOnly + Bearer y guardia 401)
│   ├── app.js                      # Clase DashboardApp (orquestador multipágina RBAC y guardia anti-bfcache en botón Atrás)
│   ├── auth.js                     # Clase AuthPageController (login, registro y selector rápido de 4 roles)
│   ├── landing.js                  # Clase LandingController (monitor público de Cajas NAP y planes FTTH)
│   ├── role-workspaces.js          # Jerarquía polimórfica RoleWorkspaceStrategy (navegación multipágina y KPIs por rol)
│   ├── theme.js                    # Clase ThemeManager (Modo Claro / Modo Noche NOC)
│   └── utils.js                    # Clase UIUtils (Escape anti-XSS, Toasts, badges dBm y healthcheck)
├── pages/
│   ├── auth.html                   # Portal de inicio de sesión y registro con DPI
│   ├── dashboard.html              # Centro de mando ejecutivo polimórfico (KPIs, widget exclusivo y directorio de módulos)
│   ├── topology.html               # Vista independiente: Topología de Planta Externa (OLTs, Cajas NAP y Splitters)
│   ├── outages.html                # Vista independiente: Monitor y declaración de Fallas Masivas FTTH
│   ├── contracts.html              # Vista independiente: Contratos FTTH y Motor de Diagnóstico Óptico Remoto (dBm)
│   ├── tickets.html                # Vista independiente: Bandeja de Tickets de Soporte Técnico y Triaje N1/N2
│   ├── dispatches.html             # Vista independiente: Despacho de Cuadrillas y Certificación Óptica en Campo
│   └── users.html                  # Vista independiente: Directorio y Auditoría RBAC de Usuarios (Exclusivo Admin)
├── .gitignore
├── planning/                       # Documentación técnica unificada (IA_CONTENT, ARCHITECTURE, STACK_TECH, SECURITY, DECISIONS, TASK, AGENTS, SKILLS)
├── index.html                      # Landing page y monitor público de red FTTH
├── netlify.toml                    # Configuración lista para despliegue en Netlify
├── CHANGELOG.md
└── README.md
```

## Cómo Ejecutarlo

1. Asegúrese de que `orion-link-backend` esté corriendo en `http://localhost:5000/api/v1`.
2. Sirva la carpeta `orion-link-frontend` con cualquier servidor estático local:
   ```bash
   npx serve -l 5500 .
   ```
3. Abra `http://localhost:5500` en su navegador. En `pages/auth.html` dispone de los **4 botones de acceso rápido por rol** (`Admin NOC`, `Soporte N1/N2`, `Técnico Campo`, `Cliente FTTH`) para comprobar cada dashboard especializado.

## Documentación Técnica del Proyecto (`planning/`)

| Documento | Propósito |
|---|---|
| [`planning/IA_CONTENT.md`](./planning/IA_CONTENT.md) | Contenido integral del portal web FTTH, flujo de los 4 roles y consumo sin demos. |
| [`planning/ARCHITECTURE.md`](./planning/ARCHITECTURE.md) | Arquitectura multipágina (`9` vistas HTML), jerarquía OOP `RoleWorkspaceStrategy` y árbol de archivos. |
| [`planning/STACK_TECH.md`](./planning/STACK_TECH.md) | Lenguajes (HTML5, CSS3 bitema, Vanilla JS ESM OOP), SVG y despliegue en Netlify. |
| [`planning/SECURITY.md`](./planning/SECURITY.md) | Guardia anti-`bfcache`, RBAC por vista HTML, anti-XSS y regla explícita sobre `.env`. |
| [`planning/DECISIONS.md`](./planning/DECISIONS.md) | Registro de Decisiones de Arquitectura (`ADR-001` a `ADR-008`). |
| [`planning/TASK.md`](./planning/TASK.md) | Tareas ejecutadas trazadas contra cada ADR desde `v1.0.0` hasta la fase actual. |
| [`planning/AGENTS.md`](./planning/AGENTS.md) | Roles de agentes de ingeniería, reglas operativas del repo y modelos de IA empleados. |
| [`planning/SKILLS.md`](./planning/SKILLS.md) | Habilidades (`skills`) aplicadas a los agentes del frontend y sus entregables. |
| [`CHANGELOG.md`](./CHANGELOG.md) | Historial cronológico de versiones (`v1.0.0` → `v1.5.1`) bajo formato Keep a Changelog. |

## Autoría

- **Autor:** Henrik Anderson Oloroso García ([Anderson-Oloroso](https://github.com/Anderson-Oloroso)).
