# Especificación: Backend de análisis de incidencias

## Objetivo

Crear un backend con FastAPI para analizar archivos CSV de incidencias de soporte.

## Funcionalidades

- Permitir subir un CSV y analizar sus registros.
- Mostrar un resumen con el total de registros válidos e inválidos, los motivos de invalidez, la distribución por categoría y estado, y las puntuaciones de satisfacción.
- Reutilizar la lógica de análisis de `scripts/analyze.py` para evitar duplicar validaciones y cálculos.
- Permitir descargar las métricas del último análisis en CSV mediante `GET /api/incidents/results/export`, con una métrica por fila y sin incluir datos personales.

## Validaciones

Aplicar las reglas del briefing: `client_company` no vacío; categoría entre `TECHNICAL`, `BILLING`, `ACCESS`, `HR_QUERY` y `COMPLAINT`; descripción de al menos cinco caracteres; `agent_id` con formato `AGT-XX`; email presente y con `@`; puntuación entera entre 1 y 5; y puntuación obligatoria para tickets `CLOSED`.

## Endpoints

- `POST /api/incidents/analyze`: recibe y analiza un archivo CSV.
- `GET /api/incidents/results/export`: descarga las métricas del último análisis en CSV.
- `GET /api/incidents/results.csv`: ruta anterior conservada por compatibilidad.

Si todavía no existe un análisis, los endpoints de descarga devuelven HTTP 404.

## Errores

Informar claramente si el archivo está vacío, tiene un formato incorrecto o no puede procesarse.

## Privacidad y alcance

No mostrar, registrar ni guardar emails individuales. Es un proyecto académico con datos ficticios y no requiere autenticación.
