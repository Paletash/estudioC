---
slug: rag-y-estudio-con-fuentes-cerradas
number: "02"
title: RAG y estudio anclado a fuentes cerradas
duration: 18 min
summary: Aprende cómo funciona la Generación Aumentada por Recuperación (RAG) y cómo trabajar únicamente sobre tus PDFs y apuntes con citas verificables al pasaje exacto.
---

## Escenario real

Mateo tiene examen parcial de historia económica en cuatro días. Su profesor subió cinco archivos distintos a la plataforma escolar: dos capítulos escaneados de libro, un informe estadístico, las diapositivas de clase y una guía de preguntas. En total suman más de noventa páginas. Mateo necesita cruzar qué dice cada autor sobre la crisis de 1929 y localizar definiciones exactas sin perder tiempo buscando página por página ni arriesgarse a que un chat abierto mezcle explicaciones de Wikipedia con lo que su profesor enseñó en clase.

Aquí es donde la diferencia entre un chat genérico y un sistema anclado a tus propios documentos se vuelve decisiva.

---

## Desarrollo paso a paso

### Cómo funciona la arquitectura RAG (Lewis et al., 2020)

En 2020, Lewis et al. publicaron el artículo *Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks* (NeurIPS 2020), donde formalizaron la arquitectura **RAG** (*Generación Aumentada por Recuperación*). La idea central resuelve una debilidad estructural de los modelos de lenguaje: separar la capacidad de redactar y razonar del almacenamiento de hechos concretos.

En lugar de confiar únicamente en la memoria paramétrica aprendida meses atrás durante el entrenamiento, un sistema RAG combina dos componentes:
1. **Memoria paramétrica:** El modelo de lenguaje capaz de comprender preguntas y sintetizar explicaciones claras.
2. **Memoria no paramétrica (índice externo):** Una colección de documentos externos (por ejemplo, tus lecturas del semestre o una base documental controlada) convertida en fragmentos indexados.

Cuando haces una pregunta, el sistema sigue dos pasos antes de escribir la respuesta:
- **Paso de recuperación (*Retrieval*):** Busca en el índice externo los fragmentos más relevantes para tu pregunta.
- **Paso de generación (*Generation*):** Entrega esos fragmentos recuperados al modelo con la instrucción de redactar la respuesta apoyándose en ellos y dejando rastro de procedencia.

Esto reduce de manera importante dos problemas clásicos: evita que el modelo dependa de datos desactualizados y hace posible verificar exactamente de qué documento salió cada afirmación.

### Fuentes cerradas y trazabilidad en NotebookLM

Para estudiantes, el caso de uso más práctico de esta arquitectura son los cuadernos de trabajo anclados a fuentes cerradas (*source-grounded generation*), como **NotebookLM** de Google. A diferencia de un chat general que mezcla lo que subiste con todo lo que recuerda de internet, un cuaderno anclado a fuentes cerradas trata tus documentos como un estante cerrado.

De acuerdo con su documentación oficial de ayuda, reúnes dentro de un mismo cuaderno distintas fuentes de tu materia:
- Documentos de texto (PDF, archivos `.txt`, Markdown, Google Docs) y presentaciones (Google Slides).
- Páginas web por URL y fragmentos de texto copiados directamente.
- URLs públicas de YouTube (aprovechando sus transcripciones) y archivos de audio (como `.mp3`).

En niveles estándar admite hasta **50 fuentes por cuaderno**, con un límite por fuente individual de hasta **500,000 palabras o 200 MB**. Al hacer una consulta, el sistema aplica dos salvaguardas muy útiles en el estudio diario:
1. **Citas numeradas en línea:** Cada punto de la respuesta incluye marcadores numerados (`[1]`, `[2]`); al hacer clic en un número se abre una vista previa que resalta el **pasaje exacto** dentro de tu documento original.
2. **Reconocimiento de vacíos:** Si preguntas por un concepto ausente en todas las fuentes cargadas, el cuaderno avisa que la información no consta en tus archivos en vez de inventar una respuesta externa.

### Tabla comparativa: chat abierto frente a cuaderno anclado a fuentes

| Criterio de estudio | Chat abierto sin archivos | Cuaderno anclado a fuentes propias (RAG cerrado) |
| :--- | :--- | :--- |
| **Fuente de la respuesta** | Memoria paramétrica general (o búsqueda web si está activa). | Únicamente los apuntes, PDFs y enlaces que tú subiste al cuaderno. |
| **Riesgo de mezclar temarios** | Alto: emplea muchas veces definiciones de otro libro o país distinto al de tu clase. | Bajo: responde conforme al vocabulario y enfoque de tus propias lecturas. |
| **Trazabilidad** | Suele entregar texto sin enlace directo al párrafo exacto. | Incluye citas numeradas en línea que abren el pasaje original al instante. |
| **Si un dato falta** | Tiende a rellenar el hueco con conocimiento general plausible. | Indica que el dato no aparece en las fuentes cargadas. |
| **Mejor uso escolar** | Lluvia de ideas, analogías cotidianas y explicaciones introductorias. | Cruzar varias lecturas de un parcial, preparar guías y comprobar definiciones. |

---

## Antes y después: ejemplo resuelto

Compara el resultado de estudiar con las mismas lecturas del semestre en dos flujos distintos.

**Antes (pegar fragmentos sueltos en un chat general):**

*Situación:* Subes un capítulo de 15 páginas y preguntas *"¿Qué causas de la crisis señala el autor y en qué se diferencia de la explicación clásica?"*.

*Resultado típico:* El chat responde con cuatro párrafos ordenados, pero mezcla conceptos del capítulo con resúmenes genéricos de economía que leyó en su entrenamiento, sin marcar qué frase pertenece al autor de tu clase y cuál es contexto externo. Al leer tus apuntes descubres que el examen exige exactamente la clasificación de ese autor.

**Después (cuaderno anclado a tus fuentes cerradas):**

*Situación:* Cargas los tres PDFs obligatorios del parcial en un cuaderno anclado a fuentes. Preguntas: *"Compara en una tabla cómo define cada uno de los tres autores las causas de la crisis. Usa solo mis fuentes y marca con cita cada afirmación"*.

*Resultado esperado:* Obtienes una tabla comparativa con marcadores `[1]`, `[2]` y `[3]`. Al hacer clic en `[2]`, verificas el párrafo literal del segundo PDF y compruebas que no sacó la definición de contexto. Si el tercer PDF no toca un subtema, el sistema lo señala explícitamente.

---

## Práctica guiada: arma un cuaderno de materia en 15 minutos

Aplica este flujo con una asignatura real esta semana:

1. **Reúne tus fuentes limpias (4 minutos):** Descarga en una carpeta de tu computadora el programa oficial de la materia, dos lecturas en PDF y tus diapositivas de clase. Verifica que los PDFs tengan texto seleccionable (si son escaneos sin texto, varios lectores aplican OCR previo).
2. **Carga el corpus cerrado (3 minutos):** Crea un cuaderno nuevo para esa única materia (no mezcles cinco asignaturas distintas en el mismo cuaderno) y sube tus archivos como fuentes.
3. **Haz tres preguntas de contraste (5 minutos):**
   - *"Lista los conceptos clave que se repiten en al menos dos de mis fuentes."*
   - *"¿Qué diferencia concreta existe entre la definición de [término A] en la fuente 1 y en la fuente 2?"*
   - *"Crea 5 preguntas de repaso basadas únicamente en estas lecturas."*
4. **Audita cada cita (3 minutos):** Haz clic en al menos tres citas numeradas de las respuestas y lee el párrafo completo en la fuente original. Recuerda que guardar esa síntesis en notas útiles siempre requiere confirmar que el contexto alrededor de la frase no cambie el sentido.

---

## Cuándo NO aplicar esto

Un sistema anclado a fuentes cerradas tiene límites claros que debes respetar:
- **Cuando todavía no tienes fuentes confiables:** Un cuaderno RAG responde exactamente sobre lo que tú subes; si subes un blog con errores o apuntes incompletos de un compañero, el sistema sintetizará esos mismos errores con formato ordenado.
- **Cuando buscas literatura científica nueva que no posees:** Por diseño cerrado, no explora bases académicas externas como Google Scholar o SciELO; primero busca y valida tus artículos fuera y luego súbelos al cuaderno.
- **Como reemplazo de la lectura completa en textos centrales:** Sirve al mapear, cruzar y verificar dudas rápidas, pero en obras fundamentales o casos clínicos conviene leer el documento completo si quieres captar matices y limitaciones del estudio.

---

## Resumen de bolsillo

- La arquitectura **RAG** (Lewis et al., 2020) combina un modelo de lenguaje con un índice documental externo que recupera fragmentos pertinentes antes de responder.
- Trabajar en un cuaderno de **fuentes cerradas** (como NotebookLM) limita las respuestas a tus propios materiales, muestra citas numeradas al pasaje exacto y avisa cuando un dato no consta.
- La calidad de un cuaderno cerrado depende por completo de la calidad de las fuentes que subas: la búsqueda y selección crítica siempre empiezan contigo.

---

## Autoevaluación

### Pregunta 1
Pregunta: Según Lewis et al. (2020), ¿qué aporta el componente de recuperación externa en una arquitectura RAG frente a un modelo que solo usa su memoria paramétrica?
- [ ] Elimina por completo la necesidad de leer los documentos originales.
- [x] Recupera fragmentos pertinentes de un corpus externo en tiempo de consulta, ancla la respuesta en ellos y ofrece procedencia verificable.
- [ ] Reentrena los pesos internos del modelo cada vez que subes un archivo.
Explicación: RAG combina memoria paramétrica con un índice no paramétrico externo, recuperando pasajes relevantes al momento de la pregunta sin reentrenar el modelo.

### Pregunta 2
Pregunta: Estás preparando un examen con tus propios PDFs en un cuaderno anclado a fuentes cerradas y preguntas por un dato que no aparece en ninguno de tus archivos. ¿Qué comportamiento es esperable?
- [x] Que indique que la información no se encuentra en las fuentes cargadas, en lugar de rellenarlo con conocimiento general externo.
- [ ] Que busque automáticamente en blogs aleatorios y complete la respuesta sin avisar.
- [ ] Que invente el dato citando la página 1 del primer PDF.
Explicación: La generación anclada a fuentes cerradas restringe al modelo a tu corpus cargado y señala vacíos en lugar de fabricar respuestas externas.

### Pregunta 3
Pregunta: Si subes tres artículos de baja calidad o con datos falsos a un cuaderno de fuentes cerradas, ¿qué ocurre con las respuestas que obtienes?
- [ ] El cuaderno corrige automáticamente los datos falsos de los artículos porque usa IA.
- [x] El cuaderno sintetizará y citará los mismos errores presentes en tus archivos, porque depende de la calidad de las fuentes cargadas.
- [ ] El sistema bloquea cualquier archivo que no tenga DOI.
Explicación: El anclaje a fuentes garantiza trazabilidad hacia lo que subiste, no veracidad automática de archivos malos; seleccionar fuentes confiables sigue siendo responsabilidad tuya.
