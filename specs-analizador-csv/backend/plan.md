# Plan de trabajo

1. Preparar la estructura del backend y añadir las dependencias necesarias para FastAPI.
2. Reutilizar la lógica de `scripts/analyze.py` para validar los registros y calcular las métricas.
3. Crear un endpoint para subir un CSV, analizarlo y devolver un resumen de resultados.
4. Crear un endpoint para descargar en CSV las métricas del último análisis, sin datos personales.
5. Gestionar los errores de archivos vacíos, incorrectos o que no se puedan procesar, sin exponer emails.
6. Probar los endpoints y comprobar que los resultados coinciden con lo esperado en el briefing.
