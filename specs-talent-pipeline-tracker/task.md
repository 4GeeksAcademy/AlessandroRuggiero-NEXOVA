# Talent Pipeline Tracker – Checklist de Implementación

---

## Fase 1: Setup e Integración API

- [x] Crear proyecto Next.js 15 con App Router y estructura de carpetas
- [x] Definir tipos TypeScript para Record, Note, respuestas de API
- [x] Crear cliente HTTP con Fetch API (services/api.ts)
- [x] Implementar recordService.ts (GET/POST/PUT/PATCH /records)
- [x] Implementar noteService.ts (GET/POST/DELETE /records/:id/notes)

## Fase 2: Páginas y Navegación

- [x] Crear página `/` (app/page.tsx) con estructura base
- [x] Implementar componente RecordList (tabla de candidaturas)
- [x] Implementar componente SearchBar (búsqueda por nombre/email)
- [x] Implementar componente FilterBar (filtros por status/stage con useSearchParams)
- [x] Crear página `/candidates/[id]` (app/candidates/[id]/page.tsx)
- [x] Implementar componente RecordDetail (vista de candidatura con cambio de status/stage)
- [x] Implementar LoadingSpinner y manejo de estados (carga/error/éxito)

## Fase 3: Formularios y Notas

- [x] Implementar componente RecordForm (crear y editar candidaturas)
- [x] Implementar validaciones con React + TypeScript
- [x] Implementar componente NotesList (consulta, creación y eliminación de notas)
- [x] Implementar lógica de confirmación para eliminación de notas

## Fase 4: UX y Finalización

- [x] Implementar componente Toast para estados éxito/error
- [x] Aplicar estilos Nexova (colores: midnight, teal, mint, cloud; tipografía: Manrope, DM Sans)
- [x] Validar interfaz responsive mobile-tablet-desktop
- [x] Validar URLs compartibles con contexto de filtros
- [ ] Testing manual: búsqueda, filtros, creación, edición y gestión de notas

---

**Total:** 20 tareas en 4 fases
