
# Nexova | Talent Pipeline Tracker

Aplicación interna de Nexova People & Talent para gestionar candidaturas y realizar seguimiento de los procesos de selección.

## Tecnologías

- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS
- API REST

## Requisitos

- Node.js
- npm

## Instalación

Desde esta carpeta, instala las dependencias:

```bash
npm install
```

## Configuración

Crea un archivo `.env.local` en la raíz de esta aplicación:

```env
NEXT_PUBLIC_API_URL=https://playground.4geeks.com/tracker/api/v1
```

También puedes consultar `.env.example` como referencia.

## Ejecutar en desarrollo

```bash
npm run dev
```

Para Codespaces:

```bash
npm run dev -- --hostname 0.0.0.0
```

Abre http://localhost:3000 en el navegador.

## Compilar para producción

```bash
npm run build
```

Para iniciar la versión compilada:

```bash
npm run start
```

## Funcionalidades

- Listado de candidaturas.
- Búsqueda por nombre y correo electrónico.
- Filtros por estado y etapa.
- Consulta del detalle de cada candidato.
- Creación y edición de candidaturas.
- Actualización del estado y etapa del proceso.
- Gestión de notas asociadas a cada candidatura.

## Estructura

```text
talent-pipeline-tracker/
├── app/
├── components/
├── hooks/
├── services/
├── types/
├── public/
├── .env.example
└── README.md
```

## API

La aplicación utiliza la API REST de Talent Tracker:

https://playground.4geeks.com/tracker/api/v1
