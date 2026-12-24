# Investigación de módulo: Cómo unir las IAs con trabajos y aplicaciones para agilizar procesos

## Ficha de control

| Campo | Valor |
| :--- | :--- |
| Slug en plataforma | `unir-ias-con-trabajos-y-aplicaciones` |
| Ruta temática | Ruta 1 — Inteligencia Artificial y Creación Digital |
| Nivel de entrada | Intermedio |
| Audiencia objetivo | Estudiantes de preparatoria, universidad, docentes y autodidactas |
| Objetivo operativo | Diseñar flujos de trabajo entre herramientas de texto, hojas de cálculo, calendarios y conectores manteniendo control humano y mitigando riesgos de seguridad |

---

## Unidad 1: Anatomía de un flujo de trabajo (determinista frente a probabilístico)

Conectar una IA con tus aplicaciones no significa entregarle tu correo o tus entregas escolares para que actúe sin freno. Un flujo bien diseñado separa dos tipos de pasos:

1. **Pasos deterministas (reglas fijas):** Mover un archivo a una carpeta, añadir una fila a una hoja de cálculo, crear un evento en el calendario o enviar una alerta dos días antes de una fecha. Aquí no hace falta un modelo generativo: las automatizaciones tradicionales ejecutan la regla siempre igual.
2. **Pasos probabilísticos (criterio o transformación de texto):** Clasificar respuestas abiertas de una encuesta escolar, extraer fechas límite de un temario en PDF o resumir notas desordenadas de clase. Aquí aporta valor la IA, siempre entregando una salida en formato limpio (Markdown, CSV o JSON estructurado) que la siguiente aplicación pueda leer sin errores.

---

## Unidad 2: Tres niveles de integración técnica (de lo más simple al estándar abierto)

Según las herramientas que ya usas en la escuela o proyectos personales, existen tres niveles claros para unir IAs y aplicaciones:

| Nivel | Enfoque | Herramientas documentadas | Cuándo conviene |
| :--- | :--- | :--- | :--- |
| **Nivel 1: Suites de oficina y automatización nativa** | Scripts y flujos dentro del mismo ecosistema donde ya guardas documentos, hojas y correos. | **Google Apps Script** (JavaScript serverless en Drive con disparadores por tiempo o evento en Gmail, Sheets, Docs, Calendar y Forms) y **Microsoft Power Automate** (flujos en la nube, RPA de escritorio y acciones generativas en Microsoft 365). | Trabajos en equipo en Google Workspace o Microsoft 365 sin contratar herramientas externas. |
| **Nivel 2: Conectores visuales sin código** | Enlazar aplicaciones distintas mediante disparadores y acciones sin escribir código de servidor. | **Zapier** (flujos visuales y soporte MCP sobre miles de apps con OAuth gestionado) y **Make** (escenarios visuales y webhooks para transformar y enrutar datos). | Conectar formularios, gestores de tareas, hojas de cálculo y correo entre plataformas distintas. |
| **Nivel 3: Estándar abierto de conexión (MCP)** | Protocolo universal cliente-servidor para exponer contexto, datos y herramientas a un asistente de IA. | **Model Context Protocol (MCP)** (`modelcontextprotocol.io`), estándar abierto creado por Anthropic con arquitectura **Host – Client – Server** sobre JSON-RPC (`stdio` o HTTP); incluye implementaciones como **Zapier MCP**. | Cuando quieres que un asistente autorizado consulte datos o prepare acciones en tus apps bajo un protocolo único. |

La arquitectura de **MCP** define tres piezas claras: el **Host** (la aplicación o entorno de IA que inicia la conexión), el **Client** (mantiene la conexión 1:1 con cada servidor en nombre del host) y el **Server** (expone recursos, prompts o herramientas concretas). Entender esta separación ayuda a comprender que el modelo no "entra solo" a tus cuentas: únicamente ve las herramientas que un servidor autorizado expone de forma explícita.

---

## Unidad 3: Seguridad, riesgos reales y control humano (Human-in-the-Loop)

Conectar modelos de lenguaje con correos, documentos compartidos y calendarios introduce riesgos específicos que no existen cuando solo chateas en una pestaña cerrada. La guía **OWASP Top 10 for Large Language Model Applications** y el marco **NIST AI Risk Management Framework (AI RMF 1.0)** ofrecen pautas claras para evitar incidentes:

1. **Inyección de instrucciones (*Prompt Injection*, OWASP):** Si conectas una IA para resumir correos o formularios de terceros, un texto externo podría contener órdenes ocultas intentando que el modelo ignore tus reglas o filtre información. Nunca des permisos automáticos de ejecución a entradas que vengan de personas desconocidas.
2. **Agencia excesiva (*Excessive Agency*, OWASP):** Ocurre cuando otorgas a un asistente demasiados permisos o acciones irreversibles (borrar archivos, modificar notas finales o enviar correos automáticamente sin confirmación). La regla segura en proyectos escolares es **borrador + revisión humana**: la automatización crea la fila en Sheets, el borrador en Gmail o la tarea en estado "Por revisar", y tú confirmas antes de enviar o publicar.
3. **Divulgación de información sensible (OWASP):** No envíes contraseñas, datos personales de compañeros, calificaciones privadas ni documentos confidenciales a conectores de terceros sin revisar permisos OAuth y políticas de retención.
4. **Gestión continua del riesgo (NIST AI RMF 1.0):** El marco de NIST organiza el control en cuatro funciones: *Govern* (definir reglas claras sobre qué puede tocar el flujo), *Map* (identificar impacto si el flujo falla), *Measure* (probar con pocos datos antes de activar) y *Manage* (monitorear y apagar permisos que ya no usas).

---

## Unidad 4: Tres flujos prácticos seguros para estudiantes

1. **Del programa de la materia al calendario y lista de tareas:** Tomas el PDF del programa del curso, extraes con la IA una tabla CSV con columnas (`Entrega, Fecha límite, Ponderación`) y la revisas contra el documento original. Una vez verificada, la importas en Google Sheets o tu gestor de tareas y creas recordatorios con 7 días y 48 horas de anticipación.
2. **Clasificación de encuestas escolares en Forms + Sheets:** Recoges respuestas en Google Forms, exportas o lees las respuestas abiertas en Sheets (manualmente o vía Apps Script / flujo visual) para agrupar categorías temáticas, pero conservas la columna original sin sobrescribir para auditar errores de clasificación.
3. **Preparación de minutas y seguimiento de equipo:** Al terminar una reunión de proyecto, transformas las notas en tres bloques (acuerdos, pendientes por responsable y dudas abiertas) y guardas el resultado como borrador compartible que el equipo aprueba antes de dar por cerrados los compromisos.

---

## Errores frecuentes y mitos

- **Mito: "Conectar una IA elimina la necesidad de revisar el trabajo."** Falso. Un error pequeño al inicio de un flujo automatizado (por ejemplo, una fecha mal interpretada) se propaga automáticamente a todo el calendario del equipo.
- **Error: Automatizar un proceso desordenado.** Si no tienes claras tus carpetas, nombres de archivos y criterios de fecha, conectar aplicaciones solo acelera el desorden.
- **Error: Dejar tokens, llaves API o permisos amplios en flujos que ya no utilizas.** Aplica el principio de mínimo privilegio: solo permisos de lectura donde baste leer, y revoca accesos al terminar el semestre.

---

## Ejercicios de verificación para el estudiante

1. **Mapeo antes de conectar:** Dibuja en papel un flujo de tres pasos que repitas cada semana en tus estudios (Entrada -> Transformación -> Salida). Marca con color distinto qué paso es determinista (regla fija) y cuál requiere IA.
2. **Auditoría OWASP de un flujo propio:** Toma una idea de automatización (ej. resumir correos de profesores y agendar fechas) y responde tres preguntas: ¿qué pasa si llega un correo engañoso (*Prompt Injection*)?, ¿puede el flujo enviar o borrar algo sin mi permiso (*Excessive Agency*)? y ¿qué dato sensible saldría de mi cuenta?
3. **Prueba puente con CSV:** Pide a un asistente que convierta una lista de cinco tareas tuyas en formato CSV limpio con encabezados (`Tarea, Materia, Fecha, Prioridad`), guárdalo como `.csv` y ábrelo en Excel o Google Sheets para comprobar que las columnas cargan sin romperse.

---

## Plantilla lista para la web

```text
FICHA DE DISEÑO Y SEGURIDAD DE FLUJO (ANTES DE ACTIVARLO)

1. NOMBRE DEL PROCESO: [Ej. Notas de clase a plan semanal]
2. DISPARADOR (ENTRADA): [Ej. Nuevo resumen guardado manualmente en carpeta]
3. PASO CON IA (SOLO TRANSFORMACIÓN): [Ej. Extraer 3 puntos clave y lista CSV de tareas]
4. ACCIÓN DETERMINISTA: [Ej. Insertar filas en hoja "Pendientes por revisar"]
5. PUNTO DE CONTROL HUMANO (OBLIGATORIO):
   [ ] Confirmo que el flujo NO envía correos ni borra archivos automáticamente.
   [ ] Verifico fechas y cifras contra el documento original antes de ejecutar.
   [ ] Ningún dato sensible o contraseña viaja en texto plano.
```

---

## Fuentes verificables

1. **Model Context Protocol.** *Official Documentation & Architecture*. https://modelcontextprotocol.io/  
   *Qué respalda:* Definición oficial del estándar abierto MCP y su arquitectura Host–Client–Server sobre JSON-RPC (`stdio` y HTTP) para conectar modelos con fuentes de datos y herramientas.
2. **Google Developers.** *Google Apps Script Overview*. https://developers.google.com/apps-script  
   *Qué respalda:* Funcionamiento serverless basado en JavaScript para automatizar Gmail, Sheets, Docs, Calendar y Forms mediante disparadores simples e instalables.
3. **Microsoft Learn.** *Power Automate Documentation*. https://learn.microsoft.com/en-us/power-automate/  
   *Qué respalda:* Tipos de flujos en Microsoft 365 (flujos en la nube por eventos o programación, flujos de escritorio RPA y acciones generativas).
4. **National Institute of Standards and Technology (NIST). (2023).** *Artificial Intelligence Risk Management Framework (AI RMF 1.0)* (NIST AI 100-1). DOI: https://doi.org/10.6028/NIST.AI.100-1 | Portal: https://www.nist.gov/itl/ai-risk-management-framework  
   *Qué respalda:* Marco de gestión de riesgos en sistemas de IA mediante las cuatro funciones (*Govern, Map, Measure, Manage*).
5. **OWASP GenAI Security Project.** *OWASP Top 10 for Large Language Model Applications*. https://genai.owasp.org/llm-top-10/  
   *Qué respalda:* Taxonomía de riesgos de seguridad al conectar LLMs con datos y herramientas externas, incluyendo *Prompt Injection*, divulgación de información sensible y *Excessive Agency*.
6. **Zapier.** *Zapier Model Context Protocol (MCP)*. https://mcp.zapier.com  
   *Qué respalda:* Implementación gestionada de MCP para conectar clientes de IA con aplicaciones externas mediante autenticación OAuth controlada.
