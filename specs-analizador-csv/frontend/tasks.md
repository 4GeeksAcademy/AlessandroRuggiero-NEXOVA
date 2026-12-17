# Tareas de implementación: Frontend de análisis de incidencias

## Objetivo

Desglosar la implementación del dashboard de análisis de incidencias de Nexova en tareas concretas, ordenadas por dependencia y fase de desarrollo.

La implementación se realizará en `uis/backoffice/`, utilizando HTML5, CSS3 y JavaScript vanilla.

Las tareas se ejecutarán progresivamente y se comprobarán antes de avanzar a la siguiente fase.

---

## Fase 1. Preparación de la estructura

### Tarea 1.1. Crear la estructura del Backoffice

- [x] Crear el directorio `uis/backoffice/`.
- [x] Crear `index.html`.
- [x] Crear `style.css`.
- [x] Crear `app.js`.
- [x] Crear el directorio `assets/`.

**Criterio de aceptación:** la estructura existe y los archivos están correctamente organizados.

### Tarea 1.2. Preparar el documento HTML

- [x] Configurar el documento HTML5.
- [x] Definir el idioma español.
- [x] Configurar el viewport para dispositivos móviles.
- [x] Vincular `style.css` y `app.js`.
- [x] Preparar la estructura semántica principal.

**Criterio de aceptación:** la página carga correctamente y los archivos CSS y JavaScript están conectados.

---

## Fase 2. Construcción de la interfaz

### Tarea 2.1. Crear la navegación de Backoffice

- [x] Implementar la navegación propia del Backoffice.
- [x] Añadir la opción «Análisis de incidencias» al menú.
- [x] Identificar visualmente la sección activa.
- [x] Mantener la identidad visual de Nexova.

**Criterio de aceptación:** el dashboard dispone de una navegación clara y accesible desde el menú de Backoffice.

### Tarea 2.2. Crear la estructura visual del dashboard

- [x] Añadir el título y la descripción de la página.
- [x] Crear la zona de carga de archivos.
- [x] Crear las tarjetas de indicadores principales.
- [x] Preparar los contenedores de gráficos.
- [x] Crear la sección de registros inválidos.
- [x] Añadir el botón de descarga de métricas.

**Criterio de aceptación:** todos los componentes principales están presentes y organizados.

### Tarea 2.3. Aplicar el Design System de Nexova

- [x] Incorporar los colores definidos en el Design System.
- [x] Utilizar Manrope para títulos y DM Sans para textos.
- [x] Aplicar los estilos de tarjetas, bordes y sombras.
- [x] Mantener una jerarquía visual coherente.
- [x] Utilizar el HTML de Stitch como referencia, sin copiarlo directamente.

**Criterio de aceptación:** la interfaz mantiene una identidad visual coherente con Nexova.

---

## Fase 3. Selección y carga de archivos

### Tarea 3.1. Implementar la selección de archivos

- [x] Permitir seleccionar un archivo mediante el explorador del sistema.
- [x] Aceptar archivos CSV.
- [x] Comprobar la extensión del archivo seleccionado.
- [x] Mostrar el nombre del archivo.
- [x] Permitir cambiar el archivo seleccionado.

**Criterio de aceptación:** el usuario puede seleccionar un CSV y visualizar el archivo elegido.

### Tarea 3.2. Implementar arrastrar y soltar

- [x] Crear una zona de arrastre.
- [x] Detectar los eventos de arrastrar y soltar.
- [x] Aceptar archivos CSV.
- [x] Informar si el archivo no tiene el formato esperado.
- [x] Mantener disponible la selección mediante el explorador.

**Criterio de aceptación:** el usuario puede cargar un CSV mediante selección o arrastrándolo a la zona indicada.

### Tarea 3.3. Gestionar el estado de carga

- [x] Añadir el botón para iniciar el análisis.
- [x] Mostrar un indicador durante el procesamiento.
- [x] Deshabilitar temporalmente el envío mientras exista una petición en curso.
- [x] Evitar solicitudes duplicadas.

**Criterio de aceptación:** el usuario recibe información clara durante el proceso y no puede iniciar envíos duplicados.

---

## Fase 4. Integración con el backend

### Tarea 4.1. Configurar la conexión con la API

- [x] Definir una única variable para la dirección base de la API.
- [x] Centralizar las llamadas HTTP en JavaScript.
- [x] Utilizar `fetch()` para las peticiones.
- [x] Preparar la gestión de respuestas HTTP y errores de conexión.

**Criterio de aceptación:** la dirección de la API puede configurarse sin modificar varias partes del código.

### Tarea 4.2. Implementar el envío del CSV

- [x] Crear un objeto `FormData`.
- [x] Añadir el archivo utilizando el campo `file`.
- [x] Enviar el archivo mediante `POST /api/incidents/analyze`.
- [x] No establecer manualmente el encabezado `Content-Type` de `multipart/form-data`.
- [x] Interpretar la respuesta JSON.
- [x] Comprobar que la respuesta contiene los datos esperados.

**Criterio de aceptación:** el backend recibe el archivo y el frontend puede interpretar correctamente el resumen del análisis.

### Tarea 4.3. Gestionar las respuestas del análisis

- [x] Gestionar respuestas correctas.
- [x] Gestionar HTTP 400 utilizando el campo `detail`.
- [x] Diferenciar los mensajes de archivo vacío y CSV no procesable.
- [x] Gestionar errores de conexión.
- [x] Gestionar respuestas inesperadas o JSON no interpretable.
- [x] Evitar mostrar resultados anteriores como si pertenecieran al nuevo archivo.

**Criterio de aceptación:** los errores se muestran de forma comprensible y no se confunden los resultados de distintos análisis.

---

## Fase 5. Visualización de métricas

### Tarea 5.1. Mostrar indicadores generales

- [x] Mostrar `total_records`.
- [x] Mostrar `valid_records`.
- [x] Mostrar `invalid_records`.
- [x] Mostrar `average_score`.
- [x] Mostrar `closed_tickets`.
- [x] Mostrar `scored_tickets`.

**Criterio de aceptación:** los indicadores reflejan exactamente los valores recibidos del backend.

### Tarea 5.2. Mostrar distribución por categorías

- [x] Utilizar `category_counts`.
- [x] Representar las categorías recibidas.
- [x] Mostrar los recuentos correspondientes.
- [x] Mantener las denominaciones originales de Nexova.

**Criterio de aceptación:** la distribución por categorías coincide con la respuesta de la API.

### Tarea 5.3. Mostrar distribución por estados

- [x] Utilizar `status_counts`.
- [x] Representar los estados recibidos.
- [x] Mostrar los recuentos correspondientes.

**Criterio de aceptación:** la distribución por estados coincide con la respuesta de la API.

### Tarea 5.4. Mostrar satisfacción

- [x] Utilizar `satisfaction_counts`.
- [x] Representar las puntuaciones del 1 al 5.
- [x] Mostrar la cantidad de tickets correspondiente a cada puntuación.
- [x] Mostrar la puntuación media.
- [x] Gestionar el caso en que no existan tickets puntuados.

**Criterio de aceptación:** la información de satisfacción coincide con los datos del backend y no se inventan valores cuando no existen puntuaciones.

### Tarea 5.5. Mostrar registros inválidos

- [x] Mostrar el total de registros inválidos.
- [x] Utilizar `invalid_counts`.
- [x] Mostrar la cantidad correspondiente a cada motivo.
- [x] Evitar mostrar emails, datos personales o contenido del CSV.
- [x] No crear una tabla de incidencias individuales.

**Criterio de aceptación:** los registros inválidos aparecen agrupados por motivo, sin información individual.

---

## Fase 6. Descarga de métricas agregadas

### Tarea 6.1. Preparar la funcionalidad de descarga

- [x] Implementar la petición `GET /api/incidents/results/export`.
- [x] Gestionar la respuesta CSV.
- [x] Permitir descargar el archivo de métricas agregadas.
- [x] Gestionar errores HTTP y de conexión.
- [x] Informar al usuario si la descarga falla.
- [x] Evitar habilitar la descarga si no existe un análisis correcto.

**Dependencia:** el endpoint `GET /api/incidents/results/export` ya está implementado y probado en el backend. No requiere modificaciones adicionales para comenzar su integración frontend.

**Criterio de aceptación:** el usuario puede descargar las métricas agregadas del último análisis mediante el endpoint disponible.

---

## Fase 7. Responsive y accesibilidad

### Tarea 7.1. Adaptar la interfaz a diferentes dispositivos

- [x] Adaptar el dashboard a escritorio.
- [x] Adaptar la distribución a tablet.
- [x] Adaptar la distribución a móvil.
- [x] Ajustar las tarjetas y los gráficos.
- [x] Mantener la navegación utilizable en pantallas pequeñas.

**Criterio de aceptación:** todos los componentes se visualizan y utilizan correctamente en los distintos tamaños de pantalla.

### Tarea 7.2. Revisar la accesibilidad

- [x] Utilizar HTML semántico.
- [x] Añadir etiquetas comprensibles a los controles.
- [x] Permitir navegación mediante teclado.
- [x] Mantener un contraste adecuado.
- [x] Mostrar mensajes de estado comprensibles.
- [x] Evitar depender exclusivamente del color para transmitir información.

**Criterio de aceptación:** las funcionalidades principales pueden utilizarse mediante teclado y la información resulta comprensible.

---

## Fase 8. Pruebas y revisión final

### Tarea 8.1. Comprobar la carga de archivos

- [x] Probar la selección de un CSV válido.
- [x] Probar arrastrar y soltar.
- [ ] Probar un archivo que no sea CSV.
- [ ] Probar un archivo vacío.
- [ ] Probar un CSV no procesable.

**Criterio de aceptación:** cada caso produce el comportamiento y mensaje esperado.

### Tarea 8.2. Comprobar el análisis y las métricas

- [x] Probar un análisis correcto.
- [x] Comparar los indicadores con la respuesta de la API.
- [x] Comprobar las categorías.
- [x] Comprobar los estados.
- [x] Comprobar las puntuaciones.
- [x] Comprobar los registros inválidos.
- [x] Probar un CSV sin tickets puntuados.

**Criterio de aceptación:** las métricas mostradas coinciden con los resultados reales del backend.

### Tarea 8.3. Comprobar errores y estados

- [x] Probar un error de conexión.
- [x] Probar un nuevo análisis que falle después de uno correcto.
- [ ] Comprobar el indicador de procesamiento.
- [ ] Comprobar que no se producen envíos duplicados.
- [x] Comprobar los mensajes de error.

**Criterio de aceptación:** los estados de la interfaz son correctos y no se muestran datos desactualizados como actuales.

### Tarea 8.4. Comprobar la descarga

- [x] Probar la descarga de métricas agregadas mediante `GET /api/incidents/results/export`.
- [x] Comprobar el tratamiento de HTTP 404 cuando todavía no exista un análisis.
- [ ] Comprobar los errores de descarga.
- [x] Verificar que el archivo contiene métricas agregadas y no datos personales.

**Criterio de aceptación:** la descarga funciona correctamente con el endpoint disponible en el backend.

### Tarea 8.5. Revisión final

- [x] Revisar el funcionamiento general.
- [ ] Revisar el diseño responsive.
- [x] Comprobar que no se han introducido frameworks frontend.
- [x] Comprobar que no se ha modificado la web pública.
- [x] Comprobar que no se ha modificado el backend.
- [ ] Revisar los archivos creados y eliminar código innecesario.

**Criterio de aceptación:** el frontend cumple los requisitos de `spec.md` y `plan.md`.

---

## 9. Dependencias externas

Las siguientes tareas dependen de cambios que no forman parte de esta implementación frontend:

| Dependencia | Estado |
|---|---|
| Endpoint `POST /api/incidents/analyze` | Disponible |
| Endpoint `GET /api/incidents/results.csv` | Disponible actualmente |
| Endpoint `GET /api/incidents/results/export` | Disponible |
| Configuración CORS para desarrollo entre orígenes distintos | Pendiente si resulta necesaria |

La implementación del dashboard podrá avanzar con los endpoints disponibles. La configuración CORS solo será necesaria si el frontend y el backend se ejecutan desde orígenes distintos.

## 10. Orden de ejecución

Las tareas se realizarán siguiendo el orden de las fases:

1. Preparación de la estructura.
2. Construcción de la interfaz.
3. Selección y carga de archivos.
4. Integración con el backend.
5. Visualización de métricas.
6. Descarga de métricas agregadas.
7. Responsive y accesibilidad.
8. Pruebas y revisión final.

Cada fase deberá revisarse antes de comenzar la siguiente.

**Importante:** este documento define las tareas de trabajo. No autoriza por sí mismo la implementación ni los cambios en el backend.