# Especificación: Frontend de análisis de incidencias

## Objetivo

Crear un dashboard para cargar archivos CSV de incidencias, analizarlos con el backend de Nexova y consultar sus métricas.

El dashboard formará parte de la plataforma Nexova como una sección independiente en `uis/backoffice/`. La web pública de `uis/website/` seguirá existiendo con su función actual.

## Funcionalidades

- Permitir seleccionar o arrastrar un archivo CSV.
- Enviar el archivo al backend y mostrar los resultados que devuelve.
- Mostrar el total de registros, los registros válidos e inválidos y los motivos de invalidez.
- Mostrar la distribución de registros válidos por categoría y estado.
- Mostrar la puntuación media de satisfacción, los tickets cerrados y puntuados, y el reparto de puntuaciones.
- Permitir descargar las métricas agregadas del análisis en formato CSV.

## Integración con el backend

El frontend utilizará JavaScript `fetch()` y permitirá configurar la dirección base de la API.

### Análisis de incidencias

El endpoint disponible es:

`POST /api/incidents/analyze`

Recibe el archivo mediante `multipart/form-data`, en el campo `file`, y devuelve el resumen del análisis en JSON.

La respuesta del análisis incluye:

- `total_records`, `valid_records` e `invalid_records`.
- `invalid_counts`: cantidad de registros inválidos por motivo.
- `category_counts` y `status_counts`: distribución de los registros válidos por categoría y estado.
- `scored_tickets`, `closed_tickets` y `average_score`.
- `satisfaction_counts`: cantidad de tickets puntuados para cada valor del 1 al 5.

Los valores mostrados deben proceder de esta respuesta; no se usarán métricas ficticias.

### Descarga de métricas agregadas

El frontend utilizará el endpoint disponible:

`GET /api/incidents/results/export`

Este endpoint descarga las métricas agregadas del último análisis en formato CSV, con una métrica por fila y sin incluir datos personales.

El backend también conserva la ruta anterior `GET /api/incidents/results.csv` por compatibilidad. El frontend utilizará la ruta nueva `/api/incidents/results/export`.

Si todavía no existe un análisis disponible, el endpoint devuelve HTTP 404 con un mensaje descriptivo en el campo `detail`.

La descarga contiene métricas agregadas, no filas con el detalle individual de cada incidencia.

## Carga de archivos

- La zona de carga permitirá elegir un archivo o arrastrarlo.
- Solo se aceptarán archivos CSV.
- Antes de enviar el archivo, se mostrará su nombre y se podrá iniciar el análisis.
- Mientras se procesa, se indicará que el análisis está en curso y se evitarán envíos duplicados.
- Si la respuesta es correcta, se actualizarán los indicadores y gráficos con los datos recibidos.
- La descarga se habilitará después de un análisis correcto y utilizará `GET /api/incidents/results/export`.

## Visualización de resultados

- Mostrar los indicadores principales de registros totales, válidos e inválidos y satisfacción media.
- Mostrar gráficos de categorías y estados, basados en `category_counts` y `status_counts`.
- Mostrar el reparto de puntuaciones de satisfacción del 1 al 5.
- Mostrar los recuentos de invalidez por motivo, basados en `invalid_counts`.
- Si no hay registros puntuados, no se inventarán datos: se mostrará el valor devuelto por el backend y la cantidad de tickets puntuados.

La API actual no devuelve una lista de cada registro inválido. Por tanto, el dashboard mostrará el total inválido y los recuentos por motivo, pero no una tabla por ticket ni identificadores individuales.

## Estados de la interfaz

- **Inicial:** mostrar la zona de carga y explicar qué archivo se puede seleccionar.
- **Archivo seleccionado:** mostrar el nombre del archivo y permitir iniciar el análisis.
- **Carga y análisis:** mostrar un indicador de progreso y bloquear temporalmente nuevas acciones de análisis.
- **Éxito:** presentar las métricas recibidas y habilitar la descarga de resultados mediante el endpoint disponible.

Al iniciar un nuevo análisis, los resultados anteriores dejarán de mostrarse como resultados actuales. Si el nuevo análisis falla, se mostrará el mensaje de error y no se presentarán métricas correspondientes al archivo anterior.

## Errores

El frontend debe informar claramente de los errores durante la carga, el análisis o la descarga:

- **Archivo vacío:** el backend responde HTTP 400 con un mensaje descriptivo.
- **Formato incorrecto o CSV no procesable:** el backend responde HTTP 400 con un mensaje descriptivo.
- **Error de conexión:** informar de que no ha sido posible comunicarse con el backend.
- **Error durante la descarga:** informar de que no se ha podido descargar el archivo de métricas.
- **Sin análisis disponible:** el endpoint de descarga responde HTTP 404 con un mensaje descriptivo en `detail`.

Como los errores de archivo vacío y formato incorrecto comparten HTTP 400, el frontend utilizará el campo `detail` para distinguirlos. Si la respuesta no puede interpretarse o no contiene un mensaje utilizable, mostrará un mensaje genérico.

No se deben mostrar emails, otros datos personales ni contenido del CSV en los mensajes de error.

## Diseño y adaptación

- Respetar el Design System de Nexova definido en `specs-analizador-csv/frontend/references/desing.md` y usar el HTML exportado de Stitch como referencia visual, sin copiarlo directamente.
- Mantener una navegación propia de Backoffice y una identidad visual coherente con Nexova. La web pública podrá ofrecer un enlace para acceder a esta sección.
- Mantener una opción de menú identificada como «Análisis de incidencias» para acceder al dashboard.
- Utilizar los colores de marca, las tipografías Manrope y DM Sans, tarjetas claras y bordes discretos definidos en el Design System.
- Adaptar el dashboard a escritorio, tablet y móvil: varias columnas en escritorio, dos columnas en tablet y una columna en móvil. La navegación debe seguir siendo utilizable en pantallas pequeñas.
- Mantener etiquetas claras, controles accesibles con teclado y mensajes de estado comprensibles.

## Tecnologías y organización

Utilizar HTML5, CSS3 y JavaScript vanilla. No utilizar React, Next.js, Vue ni otros frameworks frontend.

Como estructura inicial para el desarrollo se proponen:

- `index.html`
- `style.css`
- `app.js`
- `assets/`

Todos estos archivos estarán dentro de `uis/backoffice/`.

Esta especificación no crea esos archivos ni define todos los detalles de implementación.

## Validaciones

El frontend no duplicará las reglas de validación de los registros. El backend analiza el CSV y aplica las reglas existentes, entre ellas:

- `client_company` debe tener contenido.
- La categoría debe ser `TECHNICAL`, `BILLING`, `ACCESS`, `HR_QUERY` o `COMPLAINT`.
- La descripción debe tener al menos cinco caracteres.
- `agent_id` debe tener el formato `AGT-XX`, con dos dígitos.
- El email debe estar presente y contener `@`.
- La puntuación debe ser un entero entre 1 y 5; los tickets `CLOSED` deben tener puntuación.

El backend también requiere las columnas definidas por el analizador y rechaza encabezados duplicados o filas con una cantidad incorrecta de columnas.

## Privacidad y alcance

- No mostrar emails ni datos personales de los registros.
- No incluir autenticación ni gestión de usuarios.
- No guardar un historial permanente de análisis. El backend mantiene en memoria únicamente los resultados del último análisis.
- No modificar el backend ni añadir funcionalidades ajenas al análisis de CSV.

## Dependencias técnicas y aspectos pendientes

- **Descarga de métricas:** el endpoint `GET /api/incidents/results/export` ya está implementado y probado. No constituye una dependencia pendiente para el desarrollo del frontend.
- **Comunicación entre frontend y backend (CORS):** durante el desarrollo podrán ejecutarse en orígenes distintos. En ese caso, será necesario configurar CORS en FastAPI en una fase backend separada. Esta configuración no forma parte del alcance de implementación del frontend. En producción, se buscará integrar el Backoffice y la API bajo el mismo dominio de Nexova.
- **Registros inválidos:** el dashboard mostrará el número total de registros inválidos y la cantidad por motivo, utilizando `invalid_records` e `invalid_counts`. No mostrará el detalle individual de cada ticket, ya que el briefing solicita los recuentos y la API no devuelve ese detalle.

No se han identificado otras discrepancias funcionales respecto al briefing original.
