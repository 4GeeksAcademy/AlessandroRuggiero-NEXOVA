# Nexova | Contexto tecnológico

## Sistemas actuales descritos

El briefing de la empresa describe un conjunto de herramientas tecnológicas desconectadas:

- CRM HubSpot.
- Zendesk heredado / sistema de soporte.
- Google Workspace.
- Un sistema propio de seguimiento de candidatos (ATS), creado a principios de la década de 2010.
- Varias hojas de cálculo, formularios, archivos PDF y documentos compartidos que utilizan los equipos.

El briefing indica que no hay telemetría ni logging centralizados, que la visibilidad operativa es limitada y que los despliegues son manuales. No documenta las API, los formatos de datos, el alojamiento, las bases de datos, la gestión de identidades ni los mecanismos de integración de los sistemas actuales.

## Tecnologías del proyecto actual

- **Web pública:** HTML, CSS, JavaScript y Tailwind CSS mediante CDN. El formulario valida localmente, sin enviar ni persistir los datos.
- **Backoffice de análisis de incidencias:** `uis/backoffice/`, implementado con HTML5, CSS3 y JavaScript vanilla. Permite cargar CSV, solicitar su análisis y presentar métricas agregadas.
- **API de análisis de incidencias:** `services/api/`, backend FastAPI que reutiliza `scripts/analyze.py`. Expone `POST /api/incidents/analyze` y `GET /api/incidents/results/export`; conserva `GET /api/incidents/results.csv` por compatibilidad.
- **Gestor interno de candidaturas:** Next.js 16.5.1, React 19.3.1, TypeScript, Tailwind CSS y Fetch; utiliza una API externa de 4Geeks.
- **Utilidades de selección:** TypeScript en `src/`, en la raíz del proyecto.

La web pública y el Backoffice son aplicaciones separadas. Los footers de Inicio y Talento incluyen «Acceso interno», con `../backoffice/index.html`; esta ruta relativa funciona cuando el servidor permite servir tanto `uis/website/` como `uis/backoffice/`. No se encontró una configuración confirmada de ejecución o despliegue ni una URL/puerto local o de producción.

La API del analizador mantiene en memoria los resultados del último análisis y no requiere base de datos. El Backoffice y estos endpoints no implementan autenticación ni autorización: es una decisión consciente para la demostración educativa de 4Geeks. El enlace del footer no restringe el acceso. Antes de usar el sistema en producción con datos reales o sensibles, deben evaluarse controles de acceso.

## Capacidades técnicas solicitadas en el contexto de negocio

- Puntuación y clasificación de CV, y búsqueda semántica sobre los datos de candidatos.
- Automatización del soporte mediante RAG y búsqueda semántica en una base de conocimiento.
- Dashboards operativos, pipelines de datos, alertas y observabilidad centralizada.
- Portales y flujos de trabajo para candidatos, empleados y alumnos.
- Flujos de trabajo de ventas, marketing, formación e ingeniería asistidos por IA.

Estas son necesidades de negocio descritas, no evidencia de que las capacidades existan ni de que se haya elegido una implementación específica.

## Idea de proyecto registrada

`company-choice.md` propone cargar el CV de un candidato, configurar requisitos para el puesto (por ejemplo, experiencia en un sector pertinente) y hacer que un agente evalúe su adecuación mediante filtros cada vez más específicos. Identifica los requisitos del puesto y la información del CV o LinkedIn del candidato como posibles entradas.

## Organización prevista de las aplicaciones

Estas rutas describen la organización prevista y el estado observado de las aplicaciones.

| Ruta | Responsabilidad prevista | Estado comprobado |
| --- | --- | --- |
| `/uis` | Proyectos frontend de Nexova. | Existe; contiene la web pública, el Backoffice del analizador CSV y el gestor interno de candidaturas. |
| `/uis/website` | Sitio corporativo público, con páginas de Inicio y Talento. | Existe; incluye los enlaces «Acceso interno» en los footers de ambas páginas. |
| `/uis/backoffice` | Aplicación interna para analizar incidencias mediante CSV. | Existe; HTML5, CSS3 y JavaScript vanilla, integrada con la API FastAPI de `services/api/`. |
| `/uis/talent-pipeline-tracker` | Gestor interno de candidaturas. | Existe y consume una API externa de 4Geeks. |
| `/services` | APIs y servicios backend. | Existe; contiene la API de análisis de incidencias en `services/api/`. |
| `/services/api` | API FastAPI para el análisis de incidencias. | Existe; analiza CSV y devuelve o exporta métricas agregadas. |

Antes de desarrollar aplicaciones en estas rutas, deben seguirse los README e instrucciones disponibles en cada ubicación. Se debe respetar el contenido existente, no duplicar estructuras y no crear un segundo árbol de frontend o API en otra ubicación.

## Estado de decisiones y restricciones

- **Confirmado:** las herramientas actuales de la empresa están fragmentadas; la búsqueda de candidatos se describe como manual; el flujo de selección propuesto utiliza criterios del puesto y perfiles de candidatos.
- **No especificado:** arquitectura del backend para otros dominios de negocio, base de datos o almacén vectorial, modelo o proveedor, alojamiento, integraciones con los sistemas de la empresa, método de evaluación y estrategia de despliegue.
- **Confirmado para el analizador CSV:** el Backoffice consume la API FastAPI de `services/api/`; no se ha confirmado una configuración de despliegue ni se ha añadido autenticación o autorización.
- **No especificado:** reglas de acceso, conservación, consentimiento, seguridad y privacidad para los CV y la información obtenida de LinkedIn. Son aspectos pendientes de diseño porque el caso de uso propuesto procesa información de candidatos; aquí no se presupone ninguna política.
