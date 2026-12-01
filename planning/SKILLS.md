# SKILLS — Habilidades Implementadas a los Agentes (`orion-link-frontend`)

Catálogo de habilidades (`skills`) aplicadas por los agentes durante el diseño, modularización, despliegue y documentación de **`orion-link-frontend`**.

---

| Skill | Categoría | Roles que la Aplicaron | Resultado Concreto en `orion-link-frontend` |
|---|---|---|---|
| **`idea-refine`** | Concepción UX/UI | Ingeniero Web Fullstack | Definición de la experiencia para 4 roles operativos FTTH y del monitor público de Cajas NAP. |
| **`diagram-design`** | Diagramación Visual | Arquitecto de Diseño Visual | Diagramas interactivos HTML/SVG de arquitectura desacoplada y flujo de 4 roles en [`docs/diagrams/`](../docs/diagrams/orion-link-architecture.html). |
| **`frontend-design`** | Identidad y Diseño Bitema | Arquitecto de Diseño Visual, Ingeniero Web Fullstack | Paleta bitema oficial Orion Link (Claro y Modo Noche NOC), lockup tipográfico de topbar, isotipo SVG orbital FTTH y semáforo óptico `dBm`. |
| **`frontend-ui-engineering`** | Ingeniería de Interfaces | Ingeniero Web Fullstack | Implementación del patrón Strategy polimórfico (`RoleWorkspaceStrategy`), separación de 7 vistas HTML protegidas, carga selectiva de API, guardia anti-`bfcache` y flujo 100% libre de datos demo. |
| **`netlify-deploy`** | Despliegue Cloud Estático | Líder de Entrega, Ingeniero Web Fullstack | Creación del sitio `orion-link-frontend` en Netlify, configuración de `netlify.toml`, exclusión de `.netlify/` en `.gitignore` y publicación en [`https://orion-link-frontend.netlify.app`](https://orion-link-frontend.netlify.app). |
| **`git-workflow-and-versioning`** | Control de Versiones | Líder de Entrega | Ramas Gitflow (`feature/polymorphic-role-dashboards-and-bfcache-guard`, `feature/brand-visual-identity`, `feature/multipage-html-separation`, `feat/cloud-deploy-netlify-and-zero-demos`, `docs/*`) con commits atómicos y tags `v1.0.0` a `v1.5.0`. |
| **`finishing-a-development-branch`** | Integración y Releases | Líder de Entrega | Validación sintáctica (`node --check` sobre módulos JS) y fusiones ordenadas `--no-ff` a `develop` y `main`. |
| **`dom-architecture-audit`** | Análisis de Dependencias DOM | Subagentes de Auditoría | Inventario completo de selectores `#*`, tablas, formularios y atributos `[data-roles]` antes de desacoplar el dashboard monolítico en páginas HTML independientes. |
