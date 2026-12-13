# Talent Pipeline Tracker – Especificación Funcional

**Versión:** 1.0  
**Fecha:** Diciembre 2024  
**Estado:** Especificación definitiva  
**Ubicación:** `/uis/talent-pipeline-tracker/`

---

## 1. Descripción y Objetivo

**Talent Pipeline Tracker** es una aplicación web interna para Nexova que centraliza la gestión de candidaturas y facilita el seguimiento de los procesos de selección de talento.

**Destinatarios:** Equipo de Operaciones de Selección de Talento (Javier Almeida, 40 consultores).

**Propósito:**
- Centralizar las candidaturas en un único sistema.
- Proporcionar visibilidad en tiempo real del estado de cada candidatura.
- Eliminar la dependencia de hojas de cálculo, emails dispersos y seguimiento manual.
- Facilitar la comunicación interna mediante notas y actualizaciones de estado.

---

## 2. Funcionalidades

| # | Funcionalidad | Descripción |
|---|---|---|
| 1 | Listado de candidaturas | Tabla con nombre, email, puesto, estado, etapa, fecha de aplicación y conteo de notas |
| 2 | Búsqueda por nombre o email | Campo de búsqueda sin recargar la página, busca en full_name y email con debounce |
| 3 | Filtros por estado y etapa | Usar `useSearchParams` para filtrar por `status` y `stage`, conservados en URL |
| 4 | Detalle de candidatura | Ruta `/candidates/[id]` con información completa del candidato |
| 5 | Actualización de estado | Cambiar status (received, in_progress, selected, discarded) mediante PATCH |
| 6 | Actualización de etapa | Cambiar stage (pending, review, personal_interview, technical_interview, offer_presented) mediante PATCH |
| 7 | Creación de notas | Formulario para agregar notas internas vía POST /records/:id/notes |
| 8 | Eliminación de notas | Eliminar notas existentes vía DELETE /records/:id/notes/:note_id |
| 9 | Creación de candidaturas | Formulario para crear nuevas candidaturas vía POST /records |
| 10 | Edición de candidaturas | Formulario para editar candidaturas vía PUT /records/:id |

---

## 3. Requisitos Técnicos

| Requisito | Especificación |
|---|---|
| **Framework** | Next.js 16.5.1 con App Router |
| **Lenguaje** | React + TypeScript |
| **Gestión de estado** | Hooks de React (useState, useContext, useCallback, useReducer) |
| **API** | REST con Fetch API nativo o wrapper personalizado |
| **Comunicación** | Peticiones asíncronas con async/await |
| **Styling** | Tailwind CSS (compilado en build, no CDN) |
| **Formularios** | Validación con React y TypeScript |
| **Tipos** | TypeScript strict (sin `any`) |
| **Navegación** | Sin recargas de página completa |
| **Feedback** | Estados de carga, éxito y error con spinners y mensajes |
| **Restricción** | Sin Redux, Zustand, Jotai ni librerías externas de gestión de estado |

---

## 4. Rutas

| Ruta | Descripción |
|---|---|
| `/` | Listado de candidaturas (con filtros y búsqueda) |
| `/candidates/[id]` | Detalle de candidatura y gestión de notas |

---

## 5. Integración con API

**Base URL:** `https://playground.4geeks.com/tracker/api/v1`

### Endpoints

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/records` | Listar candidaturas |
| GET | `/records/:id` | Obtener detalle de candidatura |
| POST | `/records` | Crear candidatura |
| PUT | `/records/:id` | Editar candidatura |
| PATCH | `/records/:id` | Actualizar estado o etapa |
| GET | `/records/:id/notes` | Listar notas de candidatura |
| POST | `/records/:id/notes` | Crear nota |
| DELETE | `/records/:id/notes/:note_id` | Eliminar nota |

---

## 6. Modelo de Datos

### Campos de Candidatura

| Campo | Tipo | Obligatorio | Notas |
|-------|------|-------------|-------|
| `id` | string | Sí | Generado por servidor |
| `full_name` | string | Sí | Nombre completo del candidato |
| `email` | string | Sí | Email del candidato |
| `phone` | string | Sí | Teléfono con código de país |
| `position` | string | Sí | Puesto o rol al que aplica (ej: "Senior Developer", "Manager - Valencia") |
| `experience_years` | number | Sí | Años de experiencia (0-50) |
| `linkedin_url` | string \| null | No | URL a perfil LinkedIn |
| `cv_url` | string \| null | No | URL a CV o documento |
| `status` | enum | Sí | received, in_progress, selected, discarded |
| `stage` | enum | Sí | pending, review, personal_interview, technical_interview, offer_presented |
| `notes_count` | integer | Sí | Contador de notas (generado por servidor) |
| `applied_at` | datetime | Sí | Fecha de aplicación (no editable) |
| `updated_at` | datetime | Sí | Última actualización (no editable) |

### Enums

**Status:**
- `received`: Candidatura recibida
- `in_progress`: En proceso de evaluación
- `selected`: Seleccionado
- `discarded`: Descartado

**Stage:**
- `pending`: Pendiente de revisión
- `review`: En revisión
- `personal_interview`: Entrevista personal
- `technical_interview`: Entrevista técnica
- `offer_presented`: Oferta presentada

### Notas

| Campo | Tipo | Obligatorio |
|-------|------|-------------|
| `id` | string | Sí |
| `content` | string | Sí |
| `created_at` | datetime | Sí |

**Notas sobre campos:**
- El campo `position` representa el **puesto o rol específico** al que aplica el candidato. Para vacantes geo-específicas, incluir la ubicación en este campo (ej: "Manager - Valencia"). No representa sector de interés ni una categoría comercial.
- En esta fase no se incluyen campos de sector de interés ni país de residencia.

---

## 7. Terminología

**Interfaz (en español):**
- Departamento: "Operaciones de Selección de Talento"
- Entrada: "Candidatura"
- Persona: "Candidato/a" o "Perfil"
- Títulos y etiquetas: completamente en español

**Técnico (en inglés):**
- Modelos de API: "Record"
- Campos de base de datos: nombres en inglés según especificación de API
- Parámetros de endpoints: nombres en inglés según especificación de API

---

## 8. Experiencia de Usuario

### Principios de Diseño

- **Profesional:** Interfaz seria y confiable, coherente con identidad de Nexova
- **Intuitiva:** Navegación clara, flujos simples, acciones obvias
- **Responsive:** Funcional en escritorio, tablet y móvil (mobile-first)
- **Coherente:** Colores, tipografía y estilos alineados con marca Nexova
- **Accesible:** Labels, aria-describedby, aria-invalid, focus visible
- **Feedback claro:** Spinners en cargas, toasts en éxito/error, confirmaciones antes de destructivas

### Identidad Visual Nexova

- **Colores:** midnight (#0b1220), teal (#0d9488), mint (#5eead4), cloud (#f4f7fb)
- **Tipografía:** Manrope (display), DM Sans (body)

---

## 9. Criterios de Aceptación

### Listado
- [ ] Se carga la lista de candidaturas desde GET /records
- [ ] Se muestran: nombre, email, puesto, estado, etapa, fecha, conteo de notas
- [ ] Se puede cambiar de página sin recargar (si la API soporta paginación)
- [ ] No hay errores en consola

### Búsqueda
- [ ] Campo de búsqueda ejecuta GET /records?search=término sin recargar la página
- [ ] Busca por full_name y email
- [ ] Debounce evita llamadas innecesarias
- [ ] Indicador visual durante búsqueda

### Filtros
- [ ] Filtro por status funciona vía useSearchParams
- [ ] Filtro por stage funciona vía useSearchParams
- [ ] Combinación de filtros funciona
- [ ] URL contiene query params correctos
- [ ] Se pueden compartir URLs con filtros activos
- [ ] Botón "Limpiar" reinicia todos los filtros

### Detalle de Candidatura
- [ ] Se carga desde GET /records/:id
- [ ] Se muestran todos los campos editables de la candidatura
- [ ] Enlaces a LinkedIn y CV son funcionales (si existen)
- [ ] Botón "Volver" regresa al listado

### Cambio de Estado y Etapa
- [ ] Se puede cambiar status desde interfaz
- [ ] Se puede cambiar stage desde interfaz
- [ ] Cambios se guardan con PATCH /records/:id
- [ ] Se muestra spinner durante guardado
- [ ] Se muestra confirmación de éxito o mensaje de error

### Gestión de Notas
- [ ] Se cargan notas desde GET /records/:id/notes
- [ ] Se puede crear nota con POST /records/:id/notes
- [ ] Se puede eliminar nota con DELETE /records/:id/notes/:note_id
- [ ] Confirmación antes de eliminar
- [ ] Campo de nota se limpia tras crear

### Creación de Candidaturas
- [ ] Formulario valida campos obligatorios
- [ ] Validación: nombre (2+ palabras), email válido, teléfono, años (0-50)
- [ ] Se crea candidatura con POST /records
- [ ] Se redirecciona a detalle tras crear
- [ ] Mensajes de error descriptivos

### Edición de Candidaturas
- [ ] Formulario carga datos actuales
- [ ] Se puede editar todos los campos excepto id, applied_at, updated_at
- [ ] Cambios se guardan con PUT /records/:id
- [ ] Feedback de éxito/error tras guardar

### Estados de Carga y Error
- [ ] Spinner visible durante peticiones HTTP
- [ ] Toast de éxito tras operación exitosa
- [ ] Toast de error con mensaje descriptivo
- [ ] Accesibilidad con aria-live

### Navegación
- [ ] Navegación sin recargas de página
- [ ] URLs reflejan estado actual
- [ ] Botón atrás del navegador funciona correctamente
- [ ] URLs compartibles mantienen contexto de filtros y búsqueda

---

## 10. Restricciones y Exclusiones

La siguiente funcionalidad **NO se incluirá** en esta fase:

- Eliminación de candidaturas (DELETE /records/:id)
- Roles y permisos de acceso
- Asignación individual de candidaturas a consultores
- Integración con el sitio web público (formulario de `/uis/website`)
- Exportación a CSV/Excel
- Notificaciones automáticas
- Historial de cambios
- Filtros avanzados (rango de experiencia, etc.)
- Campos de sector de interés o país de residencia
- Paginación garantizada (dependerá del soporte de API)

---

## 11. Notas Finales

- **API:** Completamente disponible. Todos los endpoints necesarios están soportados.
- **Contexto:** Proyecto alineado con la descripción de "Talent Selection Operations" en CONTEXT.md.
- **Implementación:** Este documento describe la especificación funcional. No incluye código.
