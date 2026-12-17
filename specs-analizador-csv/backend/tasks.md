# Tareas del backend

- [x] Preparar el entorno e instalar las dependencias necesarias para FastAPI.
- [x] Organizar la estructura básica del backend.
- [x] Reutilizar la lógica de `scripts/analyze.py` para validar el CSV y calcular las métricas.
- [x] Crear el endpoint para subir y analizar un CSV, devolviendo el resumen.
- [x] Crear el endpoint para descargar las métricas del último análisis en CSV, sin datos personales.
- [x] Gestionar archivos vacíos, incorrectos o que no se puedan procesar, sin exponer emails.
- [x] Probar la subida y comprobar que el resumen coincide con los resultados esperados en el briefing.
- [x] Probar la descarga y verificar que contiene métricas, no datos personales.

## Verificación adicional

- [x] Añadir `GET /api/incidents/results/export`.
- [x] Mantener `GET /api/incidents/results.csv` por compatibilidad.
- [x] Verificar HTTP 404 cuando no existe un análisis.
- [x] Verificar HTTP 200 y descarga CSV después de analizar un archivo.
- [x] Comprobar que el CSV contiene métricas agregadas y no datos personales.
