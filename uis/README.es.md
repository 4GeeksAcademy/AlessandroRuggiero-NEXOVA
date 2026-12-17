# Carpeta `uis`

Esta carpeta contiene las aplicaciones de interfaz de Nexova, separadas por propósito.

## Web pública: `uis/website/`

Sitio corporativo de Nexova con dos páginas:

- `index.html`: Inicio.
- `application.html`: Talento.

Ambos footers incluyen el enlace «Acceso interno» con `href="../backoffice/index.html"`. Es un enlace HTML normal: no se añadió JavaScript ni CSS específico para esta integración; utiliza el estilo existente de enlaces del footer.

La ruta relativa llega a `uis/backoffice/index.html` cuando el servidor permite servir tanto `uis/website/` como `uis/backoffice/` desde una raíz común. El repositorio no define una configuración confirmada de servido o despliegue, ni una URL o puerto local o de producción.

## Backoffice: `uis/backoffice/`

Aplicación interna de análisis de incidencias mediante CSV, desarrollada con HTML5, CSS3 y JavaScript vanilla. Consume la API FastAPI de `services/api/`:

- `POST /api/incidents/analyze` para analizar un archivo CSV.
- `GET /api/incidents/results/export` para descargar métricas agregadas.

El flujo implementado permite seleccionar o arrastrar CSV, validar el archivo, analizarlo mediante la API y mostrar indicadores, distribuciones por categorías y estados, puntuaciones de satisfacción y motivos de registros inválidos. También permite exportar métricas agregadas y gestiona estados y errores de interfaz. El diseño es responsive y contempla accesibilidad.

Las fases 1 a 8 del frontend están completadas. Se realizaron pruebas de análisis y exportación desde el Backoffice; no se ha confirmado una suite automatizada para este flujo.

## Acceso y seguridad

El Backoffice y sus endpoints no requieren autenticación ni autorización; es una decisión consciente para la demostración educativa de 4Geeks. El enlace «Acceso interno» solo facilita la navegación y no protege la aplicación. Antes de utilizarla en producción con datos reales o sensibles, será necesario evaluar mecanismos de control de acceso.

> _These instructions are also available in [English](./README.md)._
