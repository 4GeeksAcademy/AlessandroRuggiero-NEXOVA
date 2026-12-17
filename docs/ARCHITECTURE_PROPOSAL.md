# Propuesta de arquitectura backend

**Estado: propuesta para revisión; no implementada ni aprobada.**

> **Nota de contexto:** las afirmaciones sobre la ausencia de un backend en la propuesta siguiente describen el estado al redactarla. Actualmente existe `services/api/` para el análisis de incidencias CSV y `uis/backoffice/` consume esa API. Ese desarrollo no aprueba ni implementa la arquitectura de selección de talento que propone este documento.

## Contexto

En el contexto original de esta propuesta, la web pública validaba el formulario localmente sin persistirlo, el gestor interno consultaba una API externa de 4Geeks y existían utilidades TypeScript de selección, pero no un backend propio ni una base de datos definida para esos flujos. Fuentes del estado actual: [contexto tecnológico](../memory-bank/techContext.md) y [progreso](../memory-bank/progress.md).

## Patrón elegido

**Monolito modular con FastAPI**, organizado por dominios y con separación interna entre HTTP, lógica de negocio y acceso a datos.

Un monolito modular es una única aplicación backend cuyos componentes se organizan por responsabilidades de negocio. La propuesta original partía de que Nexova todavía no tenía un backend propio ni una base de datos definida para los flujos de selección, y planteaba centralizar progresivamente sus procesos y conectar sus dos interfaces. Una sola aplicación permite empezar de forma sencilla, mientras que los módulos facilitan localizar cambios y mantener cada responsabilidad separada. Se propone comenzar por selección e incorporar otros dominios cuando sus necesidades se aprueben, sin asumir desde el inicio la complejidad operativa de los microservicios.

- **Capas sin dominios:** separarían responsabilidades técnicas, pero podrían concentrar reglas de distintas áreas en archivos comunes.
- **MVC:** útil para interfaces renderizadas en servidor; no aporta una ventaja clara para una API que sirve a dos frontends independientes.
- **Serverless:** introduce decisiones de plataforma y operación que todavía no están justificadas.
- **Microservicios:** añaden despliegues y comunicación distribuida sin evidencia actual que justifique ese coste.

## Organización propuesta

Estructura conceptual, no existente:

```text
services/api/
├── app/
│   ├── main.py
│   ├── config.py
│   ├── dependencies.py
│   └── recruitment/
│       ├── router.py
│       ├── schemas.py
│       ├── service.py
│       └── repository.py
└── tests/
```

- **main:** configura la aplicación y registra routers.
- **config:** centraliza y valida configuración por entorno.
- **dependencies:** agrupa dependencias compartidas, como controles de acceso cuando se definan.
- **tests:** agrupa las pruebas del backend cuando se implemente.

Dentro de cada módulo de negocio, las responsabilidades se separan así:

- **router:** recibe y gestiona las peticiones HTTP.
- **schemas:** define y valida los datos de entrada y salida.
- **service:** contiene los casos de uso y la lógica de negocio acordada.
- **repository:** gestiona el acceso a los datos.

`recruitment` es el dominio inicial prioritario de la propuesta. Otros, como `training`, `users` o `support`, podrían incorporarse cuando se aprueben sus necesidades; no es necesario crearlos desde el principio. Esta división sigue la idea de múltiples archivos y `APIRouter` de FastAPI, sin reproducir mecánicamente su ejemplo.

## API propuesta

Las rutas son ejemplos de diseño, no contratos definitivos. Un prefijo como `/api/v1` permitiría identificar la versión del contrato.

### Selección: alcance inicial candidato a aprobación

| Router | Ejemplo | Finalidad |
| --- | --- | --- |
| Recepción pública | `POST /api/v1/public/submissions` | Recibir un perfil enviado desde la web pública. |
| Candidaturas | `GET /api/v1/applications` | Listar y filtrar candidaturas para el equipo interno. |
| Candidaturas | `POST /api/v1/applications` | Crear una candidatura desde el gestor interno. |
| Candidaturas | `GET /api/v1/applications/{id}` | Consultar detalle. |
| Candidaturas | `PATCH /api/v1/applications/{id}` | Actualizar datos, estado o etapa según reglas acordadas. |
| Notas | `GET`, `POST /api/v1/applications/{id}/notes` | Consultar o crear notas internas. |
| Notas | `DELETE /api/v1/applications/{id}/notes/{note_id}` | Eliminar una nota, si se mantiene la funcionalidad actual. |

**Pendiente:** decidir si un perfil recibido públicamente crea una candidatura concreta o permanece como registro de talento. El formulario público no recoge exactamente los mismos campos que el tracker. También deben acordarse transiciones de estado, duplicados, formato de errores y paginación.

No se propone una subida de CV como funcionalidad existente: el tracker maneja actualmente una URL.

### Posibles ampliaciones

Si se aprueban sus alcances, podrían añadirse routers para formación, RR. HH. interno, soporte, ventas e indicadores. Sus recursos y contratos aún no están definidos; no se deberían crear módulos vacíos anticipadamente.

## Ejemplo de flujo principal: recepción y seguimiento de candidaturas

**Flujo propuesto; todavía no implementado.**

1. Un profesional envía sus datos desde el formulario de la web pública mediante la API.
2. El backend recibe y valida la información.
3. El módulo de selección guarda el perfil mediante la persistencia que se defina.
4. El equipo de selección consulta el perfil desde el gestor interno.
5. Si corresponde, se crea o relaciona una candidatura con el perfil. Esta relación está pendiente de definición; no se presupone que sea automática.
6. Los consultores consultan y actualizan la candidatura y gestionan sus notas.

## Comunicación e integración

**Propuesta provisional:** mantener frontend y backend en un mismo monorepo, como proyectos separados. Esto facilita coordinar cambios y compartir contexto sin obligar a desplegarlos juntos. La decisión podría revisarse si los equipos o los despliegues pasan a ser independientes.

- La web pública enviaría el formulario a la API mediante HTTPS.
- El gestor interno consultaría endpoints protegidos para candidaturas y notas.
- El backend validaría los datos independientemente de las validaciones del navegador.

### API externa de 4Geeks

No se presupone su sustitución ni integración. Antes de cambiar el tracker deben decidirse la titularidad y persistencia de los datos, compatibilidad de contratos, acceso, migración y estrategia de transición. Hasta entonces, el tracker seguiría usando su API actual; la nueva API no debe presentarse como fuente de verdad.

## Configuración y CORS

- Separar configuración por entorno; validar los valores obligatorios al iniciar.
- Guardar secretos únicamente en el entorno de ejecución o un mecanismo seguro, nunca en el repositorio ni en variables expuestas al navegador.
- Configurar CORS con los orígenes, métodos y cabeceras explícitamente necesarios. Si se usan credenciales, evitar comodines y habilitarlas solo cuando corresponda.
- CORS controla acceso desde navegadores: **no sustituye autenticación ni autorización**. El mecanismo de identidad y permisos está pendiente.

## Riesgos y decisiones pendientes

- **Autenticación y autorización:** las operaciones internas deben identificar a sus usuarios y comprobar permisos según sus responsabilidades. El mecanismo concreto queda pendiente.
- **Persistencia:** falta elegir la base de datos y definir cómo se relacionarán los perfiles recibidos desde la web pública con las candidaturas del gestor interno, incluidos los posibles duplicados.
- **Datos personales:** definir acceso mínimo, conservación, eliminación, consentimiento y registro de acciones antes de operar con datos reales.
- **Seguridad:** proteger operaciones internas; evaluar límites y protección frente a abuso del formulario público.
- **Validación y contratos:** acordar campos, estados, errores y compatibilidad entre ambos frontends.
- **Servicios externos:** revisar condiciones de uso, disponibilidad, fallos y tratamiento de datos antes de integrar o migrar.
- **Escala y mantenimiento:** empezar con un despliegue sencillo y medir necesidades antes de introducir componentes adicionales.
- **IA:** cualquier análisis de CV requeriría alcance, datos y supervisión humana definidos; no forma parte del backend inicial aprobado.

Sin una estructura organizada, las reglas de selección podrían duplicarse y producir resultados inconsistentes; además, cambios en persistencia o API podrían romper simultáneamente distintos flujos y dificultar las pruebas.

## Referencias

- [FastAPI: aplicaciones grandes y múltiples archivos](https://fastapi.tiangolo.com/tutorial/bigger-applications/)
- [FastAPI: CORS](https://fastapi.tiangolo.com/tutorial/cors/)
- [FastAPI: configuración y variables de entorno](https://fastapi.tiangolo.com/advanced/settings/)
