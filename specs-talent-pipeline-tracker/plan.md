# Talent Pipeline Tracker – Plan de Implementación

**Basado en:** spec.md (Especificación Funcional Definitiva)

---

## 1. Estructura del Proyecto

```
/uis/talent-pipeline-tracker/
├── app/
│   ├── layout.tsx
│   ├── page.tsx                   # Listado (/)
│   └── candidates/[id]/page.tsx   # Detalle
├── components/
│   ├── RecordList.tsx             # Tabla candidaturas
│   ├── RecordDetail.tsx           # Vista detalle
│   ├── RecordForm.tsx             # Formulario crear/editar
│   ├── NotesList.tsx              # Gestión notas
│   ├── SearchBar.tsx
│   ├── FilterBar.tsx
│   ├── LoadingSpinner.tsx
│   ├── Toast.tsx
│   └── ConfirmDialog.tsx
├── hooks/
│   ├── useRecords.ts              # Listar y filtrar
│   ├── useRecord.ts               # Obtener detalle
│   ├── useNotes.ts                # CRUD notas
│   ├── useSearch.ts               # Búsqueda con debounce
│   ├── useFilter.ts               # Filtros en URL
│   └── useToast.ts                # Notificaciones
├── services/
│   ├── api.ts                     # Cliente HTTP
│   ├── recordService.ts           # API records
│   └── noteService.ts             # API notas
├── types/
│   ├── record.ts                  # Tipos candidatura
│   └── note.ts                    # Tipos notas
├── utils/
│   ├── validators.ts              # Esquemas Zod
│   └── constants.ts               # Enums estados/etapas
└── styles/globals.css
```

---

## 2. Stack Tecnológico

- **Next.js 15** (App Router)
- **React 18**, **TypeScript** (strict mode)
- **Tailwind CSS** (identidad Nexova)
- **Fetch API** (HTTP nativo)
- **React Hooks** (estado local, sin Redux/Zustand)
- **Validación:** React + TypeScript nativo; Zod opcional si se requiere complejidad

---

## 3. Implementación

**Páginas:**
- `/` Listado con SearchBar, FilterBar, RecordList
- `/candidates/[id]` Detalle con RecordDetail, NotesList, RecordForm

**Hooks (5 mínimo):**
- `useRecords()` → GET /records con filtros y búsqueda
- `useRecord(id)` → GET /records/:id
- `useNotes(recordId)` → GET/POST/DELETE /records/:id/notes
- `useSearch()` → Debounce 300ms
- `useFilter()` → useSearchParams para conservar URL

**Servicios:**
- `recordService.ts` → GET/POST/PUT/PATCH /records
- `noteService.ts` → GET/POST/DELETE /records/:id/notes

**Validación:** Zod schemas para RecordCreate, RecordEdit, NoteCreate

---

## 4. Fases de Implementación

**Fase 1: Setup e Integración API**
- Crear proyecto Next.js 15 con estructura de carpetas
- Implementar cliente HTTP (Fetch) + servicios recordService y noteService
- Definir tipos TypeScript para Record, Note, respuestas de API
- Crear esquemas de validación básica

**Fase 2: Páginas y Navegación**
- Implementar página `/` con tabla de candidaturas
- Implementar página `/candidates/[id]` con detalle
- Implementar SearchBar y FilterBar (búsqueda y filtros en URL con useSearchParams)
- Hooks: useRecords, useRecord, useSearch, useFilter

**Fase 3: Formularios y Notas**
- RecordForm reutilizable para crear y editar candidaturas
- NotesList y gestión de notas (consulta, creación, eliminación)
- Hook useNotes para sincronizar notas
- Validación de campos con React + TypeScript

**Fase 4: UX y Finalización**
- Toast para estados de éxito y error (requisito spec.md 14)
- ConfirmDialog para confirmación de eliminación de notas
- Estilos Nexova (colores: midnight, teal, mint, cloud)
- Interfaz responsive mobile-tablet-desktop

---

## 5. Componentes y Validación

**Componentes clave:**
- RecordList (tabla listado), RecordDetail (vista detalle)
- RecordForm (crear/editar reutilizable)
- SearchBar, FilterBar, NotesList
- Toast (estado éxito/error), ConfirmDialog (confirmaciones)
- LoadingSpinner

**Validación:** React nativo (required, pattern, type checking) + TypeScript strict. Zod solo si la complejidad lo justifica.

**Notas sobre testing:** No incluye pruebas E2E ni unitarias; no son requisitos del spec.md.

---

## 6. Finalización

✓ Todos los endpoints del spec.md integrados  
✓ Búsqueda y filtros sin recargar página  
✓ Estados de carga/éxito/error visibles (Toast)  
✓ Validaciones funcionando  
✓ Colores y tipografía Nexova aplicados  
✓ URLs compartibles con contexto de filtros  
✓ RecordForm reutilizable para crear y editar
