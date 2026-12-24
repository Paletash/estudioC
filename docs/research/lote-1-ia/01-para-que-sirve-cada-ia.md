# Investigación de módulo: Para qué sirve cada IA

## Ficha de control

| Campo | Valor |
| :--- | :--- |
| Slug en plataforma | `para-que-sirve-cada-ia` |
| Ruta temática | Ruta 1 — Inteligencia Artificial y Creación Digital |
| Nivel de entrada | Inicial |
| Audiencia objetivo | Estudiantes de preparatoria, universidad y autodidactas |
| Objetivo operativo | Elegir la familia de herramienta adecuada según la tarea (síntesis sobre apuntes propios, búsqueda con fuentes, redacción, creación visual o código) y verificar sus salidas antes de usarlas |

---

## Unidad 1: Cómo genera respuestas un modelo de lenguaje y por qué alucina

Un modelo de lenguaje grande (LLM) no consulta una base de datos de hechos verificados cuando responde en un chat abierto. Durante su entrenamiento ajusta parámetros internos para predecir la continuación más probable de una secuencia de texto. Eso se conoce como conocimiento paramétrico: resulta útil para explicar conceptos consolidados, comparar estructuras o redactar borradores, pero no garantiza exactitud sobre datos puntuales, fechas recientes ni referencias bibliográficas.

Cuando el modelo produce contenido falso o infundado con tono seguro ocurre una alucinación. En la revisión académica de Ji et al. (2023), publicada en *ACM Computing Surveys*, se distinguen dos tipos principales:

| Tipo de alucinación | Definición técnica (Ji et al., 2023) | Ejemplo típico en tareas escolares |
| :--- | :--- | :--- |
| **Intrínseca** | La salida contradice directamente la fuente o el contexto que se entregó al modelo. | Subes un artículo donde un experimento duró 6 semanas y el resumen dice 6 meses. |
| **Extrínseca** | La salida introduce datos que no pueden verificarse a partir de la fuente dada (a menudo fabricados). | Pides cinco referencias APA sobre un tema y el chat inventa títulos o DOIs verosímiles que no existen. |

Conocer esta diferencia evita el error más común entre estudiantes: usar un chat general como si fuera una biblioteca o un buscador académico infalible.

---

## Unidad 2: Generación aumentada por recuperación (RAG) y fuentes cerradas

Para reducir alucinaciones en tareas que dependen de información verificable, Lewis et al. (2020) formalizaron el enfoque de **Generación Aumentada por Recuperación (RAG)**. En lugar de depender únicamente de la memoria paramétrica del modelo, un sistema RAG combina el generador con un índice externo de documentos. Ante una pregunta, primero recupera los fragmentos pertinentes del corpus externo y luego redacta la respuesta apoyándose en esos pasajes.

En el estudio cotidiano, este principio se materializa en herramientas de generación anclada a fuentes cerradas (*source-grounded generation*), como **NotebookLM**. De acuerdo con su documentación de soporte, cuando trabajas dentro de un cuaderno el sistema limita sus respuestas a las fuentes que subiste (PDF, Google Docs, Google Slides, páginas web, texto pegado, archivos de audio o transcripciones públicas de YouTube; hasta 50 fuentes por cuaderno en niveles estándar, con límites por fuente de 500,000 palabras o 200 MB).

La ventaja pedagógica es doble: si el dato no aparece en tus lecturas, la herramienta está diseñada para indicar que no consta en las fuentes en lugar de rellenar el hueco; además, incluye citas numeradas en línea que permiten abrir con un clic el pasaje exacto del documento original para comprobar contexto antes de estudiar o citar.

---

## Unidad 3: Taxonomía práctica de cinco familias de IA para estudiantes

En lugar de memorizar decenas de marcas comerciales que cambian cada mes, conviene clasificar las herramientas en cinco familias funcionales según lo que resuelven bien y la verificación que exigen:

| Familia de herramienta | Qué resuelve bien | Dónde falla o no conviene | Verificación humana obligatoria |
| :--- | :--- | :--- | :--- |
| **1. Asistentes conversacionales generales** (ej. ChatGPT, Claude, Gemini) | Aclarar conceptos difíciles, armar esquemas, revisar tono y generar preguntas de práctica. | Citas bibliográficas abiertas, hechos muy recientes o cálculos largos sin ejecución de código. | Contrastar definiciones y fórmulas con los apuntes o el libro de texto de la materia. |
| **2. Cuadernos anclados a fuentes propias (RAG cerrado)** (ej. NotebookLM) | Resumir tus propios PDFs, cruzar lecturas de un parcial y localizar definiciones con cita exacta al pasaje. | Investigar temas fuera de los archivos cargados o descubrir literatura nueva que no subiste. | Abrir los marcadores de cita y comprobar que el resumen no sacó una frase de contexto. |
| **3. Buscadores con citas web en tiempo real** (ej. Perplexity, buscadores académicos asistidos) | Ubicar punto de partida documental, definiciones actuales y enlaces directos a páginas o estudios. | Sustituir la lectura del artículo completo o validar por sí solo si una revista es seria. | Entrar a la fuente primaria enlazada, revisar autor, año y metodología antes de citar. |
| **4. Herramientas multimodales (imagen, audio, video)** | Bocetar conceptos visuales para diapositivas, limpiar audio grabado o generar subtítulos editables. | Gráficas científicas con datos reales, mapas exactos o diagramas con texto técnico denso. | Revisar legibilidad, ortografía en pantalla y declarar su uso si la materia lo pide. |
| **5. Asistentes de programación y datos** | Explicar mensajes de error, proponer pruebas unitarias, recordar sintaxis de Excel o Python. | Entregar código que no comprendes o asumir que compila sin probar casos límite. | Ejecutar el código o fórmula con datos de prueba reales y entender cada bloque. |

---

## Unidad 4: Agencia humana, ética y privacidad en el estudio

La guía oficial de la UNESCO para IA generativa en educación e investigación (Miao & Holmes, 2023) plantea un criterio central: la tecnología debe mantener un enfoque centrado en el ser humano y preservar la **agencia** del estudiante, entendida como la capacidad de decidir, razonar, cuestionar y hacerse responsable de su aprendizaje.

De esa guía se desprenden cuatro reglas prácticas para cualquier alumno o docente:

1. **No delegar la comprensión:** Si una herramienta redacta el ensayo completo o resuelve la serie de ejercicios por ti, el trabajo entrega papel, pero no genera aprendizaje ni te prepara para el examen presencial.
2. **Proteger datos personales y escolares:** Evita subir documentos con nombres completos de compañeros, datos médicos, números de cuenta o material confidencial a servicios abiertos sin revisar sus políticas de privacidad y entrenamiento.
3. **Respetar la edad mínima y las normas del curso:** Cada institución o profesor fija límites distintos sobre si permite lluvia de ideas, corrección de estilo o prohíbe generadores en ciertas evaluaciones.
4. **Transparencia:** Cuando utilices apoyo para estructurar un texto o ilustrar una portada, acostúmbrate a registrar qué herramienta usaste y qué revisaste manualmente.

---

## Errores frecuentes y mitos

- **Mito: "Si una IA escribe con seguridad y cita un autor con año, la cita es real."** Falso. Sin acceso verificado a un documento recuperado (RAG o enlace comprobado), un modelo puede producir alucinaciones extrínsecas con formato APA perfecto pero inexistente.
- **Error: Pedirle a un chat abierto que resuma un libro sin adjuntarlo.** Si el texto no está en contexto, el modelo mezcla reseñas de internet con fragmentos imprecisos.
- **Error: Usar un generador de imágenes para crear gráficas con cifras reales.** Los generadores visuales dibujan formas plausibles, no grafican datos exactos; las gráficas numéricas se hacen en Excel, Sheets o Python.

---

## Ejercicios de verificación para el estudiante

1. **Prueba de frontera de conocimiento:** Toma un apunte en PDF de una materia actual y hazle dos preguntas idénticas a un chat general (sin adjuntar el archivo) y a un cuaderno con fuentes cerradas (adjuntando el PDF). Marca qué datos inventó o generalizó el chat abierto y verifica las citas en línea del cuaderno cerrado.
2. **Clasificación de tareas semanales:** Escribe las cinco tareas que tienes esta semana (ej. ensayo, ejercicio de Excel, repaso de examen, búsqueda de artículos, exposición). Asigna a cada una cuál de las cinco familias usarías y qué paso harías tú sin asistencia.
3. **Auditoría de alucinación:** Pide a un asistente general tres artículos académicos sobre un tema de tu carrera y verifica manualmente en Google Scholar si cada título, autor y año existen exactamente como los devolvió.

---

## Plantilla lista para la web

```text
MATRIZ DE DECISIÓN ANTES DE ABRIR UNA HERRAMIENTA DE IA

1. ¿La información ya está en mis apuntes o PDFs?
   -> Sí: Usa una herramienta anclada a fuentes cerradas (ej. NotebookLM) y revisa cada cita en línea.
   -> No: Pasa al punto 2.

2. ¿Necesito datos actuales o artículos científicos reales?
   -> Sí: Usa buscadores académicos o con enlaces verificables y abre la fuente original antes de citar.
   -> No: Pasa al punto 3.

3. ¿Quiero entender un tema, organizar ideas o practicar preguntas?
   -> Sí: Usa un asistente conversacional general indicando tu nivel y pidiendo ejemplos.

4. ¿Es cálculo exacto, código o gráfica de datos?
   -> Sí: Usa hoja de cálculo o editor de código y ejecuta pruebas reales con tus datos.
```

---

## Fuentes verificables

1. **Miao, F., & Holmes, W. (2023).** *Guidance for generative AI in education and research*. UNESCO. https://unesdoc.unesco.org/ark:/48223/pf0000386693  
   *Qué respalda:* Enfoque centrado en el ser humano, preservación de la agencia del estudiante, criterios de privacidad de datos, límites de edad y validación pedagógica.
2. **Lewis, P., Perez, E., Piktus, A., Petroni, F., Karpukhin, V., Goyal, N., et al. (2020).** *Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks*. Advances in Neural Information Processing Systems (NeurIPS 2020) / arXiv:2005.11401. https://arxiv.org/abs/2005.11401  
   *Qué respalda:* Fundamento de la arquitectura RAG (memoria paramétrica frente a índice no paramétrico externo) para reducir alucinaciones y dar procedencia verificable.
3. **Ji, Z., Lee, N., Frieske, R., Yu, T., Su, D., Xu, Y., Ishii, E., Bang, Y., Madotto, A., & Fung, P. (2023).** *Survey of Hallucination in Natural Language Generation*. ACM Computing Surveys, 55(12), Article 248. DOI: https://doi.org/10.1145/3571730 (preprint: https://arxiv.org/abs/2202.03629)  
   *Qué respalda:* Definición y taxonomía de alucinaciones intrínsecas y extrínsecas y sus mecanismos de mitigación.
4. **Google.** *NotebookLM Help Center*. https://support.google.com/notebooklm  
   *Qué respalda:* Funcionamiento anclado a documentos subidos por el usuario, tipos de fuentes compatibles, límites operativos por cuaderno y citas numeradas en línea al pasaje exacto.
