---
slug: como-genera-respuestas-y-por-que-alucina
number: "01"
title: Cómo genera respuestas un modelo de lenguaje y por qué alucina
duration: 15 min
summary: Comprende la diferencia entre predecir texto y consultar hechos verificados, y aprende a detectar alucinaciones intrínsecas y extrínsecas antes de entregar un trabajo.
---

## Escenario real

Sofía cursa segundo año de universidad y tiene que entregar un ensayo sobre políticas de conservación del agua al día siguiente. Como va justa de tiempo, abre un chat de inteligencia artificial general y le pide: *"Dame cinco estudios científicos recientes sobre recarga de acuíferos en zonas semiáridas, con autor, año, revista y un resumen de tres líneas cada uno"*.

En diez segundos aparece una lista impecable. Los nombres de los autores suenan académicos, las revistas tienen títulos reales como *Journal of Hydrology*, los años están entre 2021 y 2024 y cada resumen suena convincente. Sofía pega las referencias en su bibliografía y entrega el trabajo. Una semana después, su profesora revisa las citas: tres de esos artículos no existen, uno mezcla el apellido de un investigador con el título de un informe de otro país y las cifras de otro resumen no coinciden con el artículo real.

Lo ocurrido no fue mala suerte ni un fallo aislado de conexión. Sofía usó un modelo de lenguaje como si fuera una biblioteca indexada de hechos verificados, cuando por diseño funciona de otra manera.

---

## Desarrollo paso a paso

### Memoria paramétrica frente a biblioteca de hechos

Cuando buscas una palabra en un diccionario o un libro en el catálogo de tu universidad, el sistema consulta un registro exacto donde cada dato está guardado en una fila o ficha fija. Un modelo de lenguaje grande (LLM) no opera así durante una conversación abierta sin herramientas externas.

Durante su entrenamiento, el modelo procesa enormes cantidades de texto y ajusta miles de millones de parámetros internos. Así aprende patrones estadísticos de lenguaje: qué conceptos suelen aparecer juntos, cómo se redacta una bibliografía en formato APA, qué tono usa un resumen científico y cuál es la continuación más probable después de una frase. A ese conocimiento almacenado dentro de los pesos del modelo se le llama **conocimiento paramétrico**.

El conocimiento paramétrico resulta muy útil en tres tareas cotidianas:
- Explicar conceptos consolidados (por ejemplo, la diferencia entre mitosis y meiosis o qué es la oferta y la demanda).
- Reestructurar tus propios borradores cuando buscas mayor claridad.
- Proponer esquemas de estudio, analogías cotidianas o preguntas de repaso.

Sin embargo, ese mismo mecanismo vuelve poco confiable al modelo cuando le pides datos puntuales que no están frente a él en ese instante: números de página, estadísticas específicas de un año reciente, citas textuales exactas o referencias bibliográficas abiertas. Si el modelo no "recuerda" el dato exacto dentro de sus parámetros, no detiene la generación ni abre una base de datos por sí solo; continúa prediciendo palabras plausibles que encajen con el patrón de una cita académica.

### Taxonomía de Ji et al. (2023): alucinación intrínseca y extrínseca

En la literatura científica sobre generación de lenguaje natural, cuando un modelo produce texto fluido y seguro pero falso o sin respaldo en la fuente, se denomina **alucinación**. En una revisión publicada en *ACM Computing Surveys*, Ji et al. (2023) clasificaron este fenómeno en dos categorías prácticas que conviene distinguir en el estudio diario:

| Tipo de alucinación | Definición según Ji et al. (2023) | Cómo aparece en una tarea escolar | Riesgo principal |
| :--- | :--- | :--- | :--- |
| **Intrínseca** | El texto generado contradice directamente la información presente en el documento o fuente que entregaste. | Adjuntas un estudio donde la intervención duró 6 semanas con 40 alumnos, y el resumen del chat afirma que duró 6 meses con 400 participantes. | Distorsiona datos que sí tenías en tus manos porque no comparaste el resumen contra el texto original. |
| **Extrínseca** | El texto introduce afirmaciones, nombres, cifras o fuentes que no figuran en el material de origen y carecen de respaldo allí. | Pides analizar tus apuntes de clase y la IA agrega una cita de un libro externo o una fecha histórica inventada que nunca apareció en tu apunte. | Te hace entregar referencias inexistentes o datos falsos creyendo que salieron de tu lectura. |

Detectar ambas cambia la forma de revisar cualquier salida: frente a una **alucinación intrínseca**, el remedio es contrastar las cifras y conclusiones contra el documento adjunto; frente a una **alucinación extrínseca**, el remedio es desconfiar de todo dato externo que no traiga un enlace comprobable o que no conste en tu material base.

### Por qué el tono seguro engaña al estudiante

Los seres humanos asociamos la redacción ordenada, sin faltas de ortografía y con vocabulario técnico con autoridad y precisión. En un ensayo humano, alguien que inventa datos suele dudar o escribir de forma confusa. En un modelo de lenguaje, la fluidez gramatical está desacoplada de la veracidad factual: la máquina redacta con la misma seguridad una definición impecable de física clásica que el título de un artículo que jamás se publicó.

Por esa razón, la verificación no se apoya en "si suena lógico". Tampoco basta con preguntarle al propio chat *"¿estás seguro de que esa cita es real?"*. Al recibir esa pregunta en la misma conversación sin acceso a bases externas, el modelo reafirma con frecuencia la respuesta previa o inventa una disculpa con otra referencia igualmente falsa.

---

## Antes y después: ejemplo resuelto

Observa cómo cambia la utilidad y seguridad de una consulta escolar cuando pasas de confiar en memoria paramétrica abierta a trabajar con control de contexto.

**Intento inicial (con riesgo alto de alucinación extrínseca):**
> *Prompt:* "Resume los resultados principales del informe de la UNESCO sobre IA en educación de 2023 y dame tres citas textuales con número de página para mi ensayo."
> *Problema:* Sin el PDF adjunto, el modelo rellena de memoria datos generales del informe y fabrica con facilidad citas entrecomilladas o números de página incorrectos (alucinación extrínseca), o bien atribuye recomendaciones de otro documento.

**Versión corregida (anclada al documento y con salida verificable):**

*Prompt:* "Trabaja únicamente con el PDF adjunto del informe de la UNESCO (2023). Extrae en una tabla las recomendaciones clave sobre privacidad de datos y límites de edad. En cada fila incluye el encabezado exacto de la sección donde aparece la idea, de modo que yo compruebe cada dato en el PDF. Si algún punto no aparece en el archivo adjunto, escribe 'No consta en este fragmento'."

*Por qué funciona:* Cambias una petición abierta por una extracción acotada a una fuente entregada y exiges la sección de origen. Eso detecta al instante tanto una alucinación extrínseca como una intrínseca.

---

## Práctica guiada: auditoría real en 12 minutos

Realiza esta comprobación una sola vez sobre una materia que estés cursando. Así calibrarás hasta dónde confiar en un chat abierto:

1. **Prepara un apunte propio:** Elige un PDF corto de clase (entre 3 y 8 páginas) o un artículo académico que ya hayas descargado.
2. **Prueba sin contexto (3 minutos):** En un chat nuevo, sin adjuntar el archivo, pídele tres datos específicos de ese tema y dos referencias bibliográficas completas (autor, año, título, revista o DOI).
3. **Verifica manualmente (5 minutos):** Busca en Google Scholar o en la página oficial de la revista si esas dos referencias existen con el título, año y autores exactos que devolvió el chat. Anota qué partes fueron reales y qué partes se mezclaron o inventaron.
4. **Prueba con fuente cerrada (4 minutos):** Abre otra conversación, adjunta tu PDF y pide un resumen de tres cifras o argumentos concretos exigiendo que indique en qué apartado aparece cada uno. Comprueba directamente en tu PDF si alguna cifra cambió (alucinación intrínseca).

---

## Cuándo NO aplicar esto

No utilices un asistente conversacional abierto (sin fuente adjunta ni verificación externa) en los siguientes escenarios:
- **Construir la bibliografía final de un ensayo o tesis:** Nunca copies referencias generadas desde memoria paramétrica sin abrir el enlace o DOI original.
- **Consultar normativas vigentes, leyes, dosis médicas o trámites escolares actuales:** Las fechas límite de inscripción, reglamentos universitarios y cambios normativos cambian cada año y requieren consulta directa en el portal oficial de tu institución.
- **Calcular resultados estadísticos o contables largos en texto plano:** Un modelo de lenguaje predice tokens, no ejecuta una calculadora determinista a menos que corra código en Python o uses una hoja de cálculo.

---

## Resumen de bolsillo

- Un modelo de lenguaje responde por predicción estadística apoyada en su memoria paramétrica, no consultando una base de hechos verificados.
- Las alucinaciones resultan **intrínsecas** (contradicen la fuente entregada) o **extrínsecas** (inventan datos o citas fuera de la fuente), según la taxonomía de Ji et al. (2023).
- El tono seguro y bien redactado nunca es prueba de veracidad: exige fuente adjunta, pide ubicación de sección y verifica manualmente toda referencia antes de entregar.

---

## Autoevaluación

### Pregunta 1
Pregunta: Adjuntas un artículo de biología en PDF donde un experimento duró 4 semanas con 30 plantas, pero el resumen generado dice que duró 4 meses con 300 plantas. Según Ji et al. (2023), ¿qué tipo de alucinación ocurrió?
- [x] Alucinación intrínseca, porque contradice directamente los datos de la fuente que proporcionaste.
- [ ] Alucinación extrínseca, porque el dato es favorable al experimento.
- [ ] Error de sintaxis paramétrica por falta de formato APA.
Explicación: Ji et al. (2023) definen la alucinación intrínseca como aquella salida que entra en contradicción directa con el documento o contexto de origen entregado al modelo.

### Pregunta 2
Pregunta: Pides a un chat abierto cinco artículos científicos recientes para tu ensayo sin darle ningún archivo, y te entrega un título que suena muy académico pero no existe en ninguna revista. ¿Cómo se clasifica ese fallo?
- [ ] Alucinación intrínseca.
- [x] Alucinación extrínseca, porque introduce información no verificable ni respaldada en ninguna fuente real presente.
- [ ] Aprendizaje en contexto (few-shot).
Explicación: Cuando un modelo fabrica nombres, fechas o referencias que no constan en ninguna fuente proporcionada ni tienen respaldo allí, se trata de una alucinación extrínseca.

### Pregunta 3
Pregunta: ¿Cuál es la forma más confiable de verificar una referencia bibliográfica que apareció en la respuesta de un asistente de IA?
- [ ] Preguntarle en el mismo chat si está completamente seguro de que el artículo existe.
- [ ] Confiar si el nombre de la revista y el año tienen formato APA correcto.
- [x] Buscar el título o DOI en un índice académico o portal oficial y abrir el documento original antes de citarlo.
Explicación: La fluidez y el formato APA correcto no garantizan veracidad, y preguntar en el mismo chat genera muchas veces una confirmación igualmente inventada; siempre hay que comprobar la fuente primaria directamente.
