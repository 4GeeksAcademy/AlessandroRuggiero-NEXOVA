# Nexova | Progress

## Estado observado

En los archivos revisados hay contexto de negocio y necesidades propuestas para todas las áreas, además de una idea personal centrada en selección de talento y RR. HH. Existen interfaces y utilidades desarrolladas, pero no hay evidencia de que todas las propuestas del briefing hayan sido aprobadas como alcance de desarrollo.

## Desarrollo actual

**Desarrollado:**

- Web corporativa pública con formulario de validación local, sin envío ni persistencia.
- Gestor interno de candidaturas conectado a una API externa de 4Geeks.
- Utilidades TypeScript para selección de candidatos.

**Pendiente:**

- Diseñar e implementar un backend propio.
- Conectar el formulario público a un sistema que reciba y conserve sus datos, si se confirma ese alcance.

## Resumen por área

- **Selección de talento:** proceso manual y sin estado visible en tiempo real. Necesidades descritas: scoring/ranking de CV, búsqueda semántica, portal de candidatos y comunicación automática. La idea personal más concreta es filtrar CV por requisitos configurables en etapas.
- **Recursos Humanos:** gestión por correo, hojas de cálculo y formularios. Necesidades descritas: portal interno, onboarding con listas progresivas, métricas HR y agente para políticas y beneficios.
- **Soporte al cliente:** falta de base de conocimiento y visibilidad de carga; resolución media de 48 h frente a SLA de 24 h. Necesidades descritas: chatbot RAG, búsqueda semántica, dashboard y análisis de sentimiento.
- **Ventas:** prospección manual, uso irregular de HubSpot y seguimientos que se pierden. Necesidades descritas: dashboard de pipeline, secuencias automatizadas, alertas y propuestas asistidas por IA.
- **Formación corporativa:** catálogo, inscripciones y registros gestionados manualmente. Necesidades descritas: catálogo buscable, matrícula online, recomendaciones, seguimiento de progreso y chatbot asesor.
- **Marketing:** web desactualizada y poca medición de conversiones. Necesidades descritas: rediseño accesible, SEO/GEO, schema.org, contenido asistido por IA y métricas de marketing.
- **Tecnología e infraestructura:** herramientas desconectadas, sin telemetría/logging centralizados y despliegues manuales. Necesidades descritas: observabilidad, pipeline de datos, alertas y agente para documentación técnica.
- **Dirección ejecutiva:** reportes semanales manuales y atrasados. Necesidades descritas: KPIs unificados, informe automático, alertas y asistente en lenguaje natural.

## Próximos pasos inferidos, no confirmados

1. Concretar el alcance siguiente para selección de talento, dado que es el foco más desarrollado en la idea personal.
2. Definir el flujo, criterios de evaluación y salida esperada para el análisis de CV.
3. Acordar fuentes de datos y reglas de acceso, privacidad y retención para datos de candidatos.
4. Elegir arquitectura e integraciones después de validar el alcance.
5. Definir pruebas y métricas para evaluar la utilidad y calidad de los resultados.

No hay fechas, responsables de implementación, criterios de aceptación ni plan de entregas definidos en los archivos revisados.
