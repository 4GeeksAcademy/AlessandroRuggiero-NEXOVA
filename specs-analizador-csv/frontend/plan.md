# Plan de implementación: Frontend de análisis de incidencias

## 1. Objetivo

Implementar el dashboard de análisis de incidencias de Nexova dentro de `uis/backoffice/`, siguiendo los requisitos funcionales definidos en `spec.md`.

El frontend utilizará HTML5, CSS3 y JavaScript vanilla, y se comunicará con la API existente mediante `fetch()`.

La implementación respetará el Design System de Nexova y el prototipo exportado de Stitch como referencia visual.

## 2. Alcance

La implementación frontend incluirá:

- Crear la estructura de `uis/backoffice/`.
- Construir la interfaz del dashboard.
- Implementar la selección y carga de archivos CSV.
- Conectar el formulario con el endpoint de análisis.
- Mostrar las métricas devueltas por el backend.
- Representar las métricas mediante indicadores y gráficos.
- Mostrar los registros inválidos y sus motivos.
- Gestionar los estados de carga, éxito y error.
- Implementar la descarga de métricas agregadas mediante el endpoint disponible GET /api/incidents/results/export
- Adaptar la interfaz a escritorio, tablet y móvil.

No se modificarán la lógica de análisis ni las funcionalidades existentes del backend.

## 3. Estructura prevista

Se crearán los siguientes archivos:

```text
uis/
├── website/
└── backoffice/
    ├── index.html
    ├── style.css
    ├── app.js
    └── assets/
```

Responsabilidad de cada archivo:

- `index.html`: estructura semántica del dashboard, navegación, zona de carga, indicadores y contenedores de gráficos.
- `style.css`: estilos, variables visuales, componentes y adaptación responsive.
- `app.js`: interacción, selección de archivos, comunicación con la API, actualización de métricas y gestión de estados.
- `assets/`: recursos gráficos necesarios para el dashboard.

No se modificarán los archivos existentes de `uis/website/`, salvo que se autorice expresamente una integración posterior.

## 4. Fases de implementación

### Fase 1. Preparación de la estructura

- Crear `uis/backoffice/`.
- Crear `index.html`, `style.css` y `app.js`.
- Crear la carpeta `assets/`.
- Preparar la estructura inicial del documento HTML.
- Definir la organización básica de la navegación y el contenido.

**Resultado esperado:** estructura inicial del Backoffice preparada para desarrollar el dashboard.

### Fase 2. Construcción de la interfaz

- Crear la navegación propia de Backoffice.
- Añadir el título y la descripción de la sección de análisis.
- Crear la zona de selección y arrastre de archivos.
- Crear las tarjetas de indicadores principales.
- Preparar las secciones para los gráficos de categorías, estados y satisfacción.
- Crear el espacio para mostrar los registros inválidos y sus motivos.
- Incorporar el botón de descarga de métricas.

La interfaz seguirá el Design System de Nexova y utilizará el prototipo de Stitch como referencia, sin copiar directamente su HTML.

**Resultado esperado:** dashboard visualmente completo, todavía sin depender de datos reales.

### Fase 3. Selección y carga de archivos

- Permitir seleccionar archivos mediante el explorador del sistema.
- Implementar la interacción de arrastrar y soltar.
- Comprobar que el archivo seleccionado tenga extensión CSV.
- Mostrar el nombre del archivo seleccionado.
- Permitir iniciar el análisis.
- Mostrar el estado de procesamiento.
- Evitar envíos duplicados mientras se realiza el análisis.

**Resultado esperado:** flujo de selección y envío de archivos preparado.

### Fase 4. Integración con la API

Configurar la dirección base de la API para facilitar su adaptación entre desarrollo y producción.

Implementar la petición:

`POST /api/incidents/analyze`

Enviar el archivo mediante `FormData`, utilizando el campo `file`.

Gestionar:

- Respuestas correctas.
- Respuestas HTTP 400.
- Errores de conexión.
- Respuestas inesperadas o JSON no interpretable.

Los resultados anteriores se limpiarán al comenzar un nuevo análisis para evitar confusiones si la petición falla.

**Resultado esperado:** el dashboard recibe los resultados reales del backend.

### Fase 5. Visualización de métricas

Utilizar exclusivamente los datos recibidos de la API.

Implementar:

- Indicadores de registros totales, válidos e inválidos.
- Indicador de satisfacción media.
- Distribución de categorías.
- Distribución de estados.
- Distribución de puntuaciones del 1 al 5.
- Recuento de registros inválidos por motivo.
- Información sobre tickets cerrados y puntuados.

Los gráficos deberán actualizarse después de cada análisis correcto.

Si no existen tickets puntuados, la interfaz mostrará esa situación sin inventar valores.

No se implementará una tabla de incidencias individuales, ya que la API no devuelve ese detalle.

**Resultado esperado:** dashboard funcional con métricas reales.

### Fase 6. Descarga de métricas agregadas

Integrar la descarga mediante el endpoint disponible:

`GET /api/incidents/results/export`

La implementación deberá:

- Permitir descargar las métricas agregadas del último análisis.
- Habilitar la descarga únicamente después de un análisis correcto.
- Gestionar los errores HTTP y los errores de conexión.
- Gestionar HTTP 404 cuando todavía no exista un análisis disponible.
- Informar al usuario si la descarga falla.
- Comprobar que el archivo descargado contiene las métricas agregadas y no datos personales.

**Resultado esperado:** descarga de métricas integrada y validada con el backend existente.

**Dependencia:** el endpoint ya está implementado y probado en el backend. No requiere modificaciones adicionales para comenzar su integración frontend.

### Fase 7. Diseño responsive y accesibilidad

- Adaptar la distribución a escritorio, tablet y móvil.
- Mantener la navegación utilizable en pantallas pequeñas.
- Ajustar tarjetas y gráficos a cada tamaño de pantalla.
- Utilizar etiquetas comprensibles.
- Permitir la navegación mediante teclado.
- Mantener un contraste adecuado.
- Mostrar mensajes de estado y error accesibles.

**Resultado esperado:** interfaz adaptable y utilizable en diferentes dispositivos.

### Fase 8. Pruebas y revisión

Comprobar los siguientes escenarios:

1. Acceso al dashboard.
2. Selección de un archivo CSV.
3. Arrastrar y soltar un archivo CSV.
4. Selección de un archivo que no sea CSV.
5. Análisis correcto de un CSV.
6. Visualización de las métricas recibidas.
7. CSV con registros inválidos.
8. CSV sin registros puntuados.
9. Archivo vacío.
10. CSV no procesable.
11. Error de conexión con el backend.
12. Fallo de un nuevo análisis después de uno correcto.
13. Descarga de métricas agregadas mediante el endpoint disponible.
14. Visualización en escritorio, tablet y móvil.

**Resultado esperado:** frontend revisado y preparado para su integración completa.

## 5. Integración y dependencias

### Backend

El frontend utilizará el endpoint de análisis disponible:

`POST /api/incidents/analyze`

La descarga utilizará GET /api/incidents/results/export, endpoint ya implementado y probado. También se conserva GET /api/incidents/results.csv por compatibilidad, pero el frontend utilizará la nueva ruta.

### CORS

Si frontend y backend se ejecutan en orígenes diferentes durante el desarrollo, será necesario configurar CORS en FastAPI en una fase backend independiente.

### Configuración

La dirección base de la API deberá estar centralizada en JavaScript para evitar repetirla en distintas peticiones.

## 6. Restricciones técnicas

- HTML5, CSS3 y JavaScript vanilla.
- No utilizar React, Vue, Next.js ni otros frameworks frontend.
- No duplicar las validaciones de los registros realizadas por el backend.
- No utilizar métricas ficticias en la versión funcional.
- No mostrar datos personales de las incidencias.
- No implementar autenticación ni historial de análisis.
- No modificar la web pública existente.
- No modificar la lógica del backend.

## 7. Criterios de finalización

La implementación frontend se considerará terminada cuando:

- El dashboard esté ubicado en `uis/backoffice/`.
- La interfaz respete la identidad visual de Nexova.
- Se puedan seleccionar y arrastrar archivos CSV.
- El frontend pueda enviar archivos al endpoint de análisis.
- Las métricas se obtengan de la API y se representen correctamente.
- Los registros inválidos se muestren agrupados por motivo.
- Los estados y errores estén gestionados.
- La interfaz sea responsive.
- La descarga esté implementada mediante GET /api/incidents/results/export y validada con el backend existente.
- No se hayan introducido modificaciones no autorizadas en el backend ni en la web pública.

## 8. Orden de trabajo

La implementación se realizará siguiendo este orden:

1. Preparación de estructura.
2. Construcción visual del dashboard.
3. Selección y carga de archivos.
4. Integración con la API.
5. Visualización de métricas.
6. Descarga de métricas agregadas.
7. Responsive y accesibilidad.
8. Pruebas y revisión final.

Cada fase deberá revisarse antes de avanzar a la siguiente.