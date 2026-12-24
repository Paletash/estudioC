# Investigación de módulo: Creación de prompts

## Ficha de control

| Campo | Valor |
| :--- | :--- |
| Slug en plataforma | `creacion-de-prompts` |
| Ruta temática | Ruta 1 — Inteligencia Artificial y Creación Digital |
| Nivel de entrada | Inicial |
| Audiencia objetivo | Estudiantes de preparatoria, universidad y autodidactas |
| Objetivo operativo | Redactar instrucciones claras, delimitadas y comprobables mediante ejemplos y descomposición de pasos para obtener salidas precisas en estudio y trabajo |

---

## Unidad 1: Principios en los que coinciden todas las guías oficiales

Aunque cada proveedor diseña modelos distintos, las guías oficiales de ingeniería de prompts de **OpenAI**, **Anthropic (Claude)** y **Google (Gemini)** coinciden en cuatro reglas base:

1. **Escribir instrucciones directas y específicas:** Tratar el prompt como una especificación clara de trabajo en lugar de una frase vaga. Indicar longitud, tono, nivel académico y lo que debe evitarse reduce la ambigüedad.
2. **Aportar contexto y material de referencia:** Cuando la tarea depende de un temario, lectura o rúbrica, entregar el texto o contexto explícito impide que el modelo complete la respuesta con generalidades.
3. **Separar instrucciones de datos mediante delimitadores:** Marcar dónde terminan las órdenes y dónde empieza el texto a analizar evita que el modelo confunda contenido externo con instrucciones.
4. **Definir el formato de salida esperado:** Solicitar explícitamente tabla, lista numerada, esquema de secciones o JSON estructurado según dónde vas a reutilizar el resultado.

---

## Unidad 2: Anatomía de un prompt confiable y uso de delimitadores

Un prompt robusto para tareas escolares se organiza en cinco piezas claras:

| Bloque | Función | Ejemplo corto |
| :--- | :--- | :--- |
| **Rol / Enfoque** | Fija perspectiva y nivel de detalle sin adulación. | "Explica como tutor de física de primer semestre universitario." |
| **Contexto** | Indica para qué es la salida y qué material sirve de base. | "Preparo un examen parcial usando únicamente el resumen adjunto." |
| **Tarea concreta** | Describe la acción esperada en orden numerado. | "Extrae 5 conceptos clave y formula 3 preguntas de práctica." |
| **Restricciones** | Marca límites y cómo actuar ante datos faltantes. | "Si un dato no aparece en el texto, indícalo; no inventes ejemplos externos." |
| **Delimitadores** | Aíslan los datos que la IA debe procesar. | Etiquetas XML (`<apuntes>...</apuntes>`) o comillas triples (`"""..."""`). |

Tanto Anthropic como Google destacan las etiquetas XML (`<instrucciones>`, `<contexto>`, `<texto>`) porque los modelos distinguen con limpieza qué parte es mandato y qué parte es insumo. OpenAI también recomienda encabezados Markdown o comillas triples (`"""`) con el mismo fin. Además, Anthropic sugiere autorizar explícitamente al modelo a decir cuando no hay suficiente información en el texto para disminuir respuestas inventadas.

---

## Unidad 3: Aprendizaje en contexto (Zero-shot frente a Few-shot)

En el artículo *Language Models are Few-Shot Learners* (Brown et al., 2020), que presentó GPT-3 en NeurIPS 2020, se demostró que los modelos de lenguaje grandes pueden adaptarse a tareas nuevas sin reentrenar sus pesos, únicamente recibiendo instrucciones y unos pocos ejemplos dentro del propio texto de entrada (*in-context learning*).

- **Zero-shot (sin ejemplos):** Das únicamente la instrucción. Funciona bien en tareas directas como resumir un párrafo o corregir ortografía.
- **Few-shot (con ejemplos):** Incluyes de 1 a 3 pares de entrada y salida esperada antes de darle tu texto real. Esta técnica mejora de forma notable la consistencia cuando necesitas fichas de estudio con un formato exacto, clasificación de respuestas o tablas comparativas uniformes.

En lugar de describir con tres párrafos cómo quieres una tarjeta de repaso, suele ser más rápido mostrar un ejemplo real de tarjeta bien hecha dentro de `<ejemplo>...</ejemplo>` y pedir que siga exactamente ese patrón.

---

## Unidad 4: Razonamiento paso a paso, descomposición e iteración

Cuando una tarea requiere lógica, cálculo, comparación de argumentos o programación, pedir la respuesta final de golpe aumenta la tasa de error. En *Chain-of-Thought Prompting Elicits Reasoning in Large Language Models* (Wei et al., 2022), los investigadores mostraron que pedir al modelo generar pasos intermedios de razonamiento antes de concluir mejora de forma sustancial el desempeño en problemas aritméticos, de sentido común y lógica simbólica (especialmente en modelos de gran escala).

En la práctica estudiantil, esto se combina con dos hábitos de las guías de OpenAI y Google:

1. **Descomposición de tareas:** Si necesitas hacer un reporte largo o estudiar cinco capítulos, divide el trabajo en pasos secuenciales (primero extraer esquema -> luego detectar dudas -> finalmente generar cuestionario) en lugar de pedir todo en un solo prompt gigante.
2. **Proceso iterativo basado en criterio:** Google describe el diseño de prompts como un ciclo de prueba: definir qué es un buen resultado, redactar el primer borrador, probar con un caso real y ajustar delimitadores, ejemplos o restricciones donde la respuesta falló.

---

## Errores frecuentes y mitos

- **Mito: "Un prompt bueno necesita fórmulas secretas largas o palabras mágicas."** Falso. Las guías oficiales recomiendan claridad, orden y ejemplos concretos; el relleno verbal suele empeorar la precisión.
- **Error: Pegar cinco páginas de texto sin delimitadores ni restricción de fuente.** Sin separación clara, el modelo mezcla lo que está en tu texto con conocimiento general.
- **Error: Evaluar el prompt con un solo intento vago y cambiar de tema.** Mejorar un prompt consiste en diagnosticar qué falló (¿faltó contexto?, ¿faltó formato?, ¿faltó un ejemplo?) y corregir ese bloque específico.

---

## Ejercicios de verificación para el estudiante

1. **Antes y después:** Escribe una petición vaga ("Explícame la Revolución Industrial") y observa la respuesta. Luego reescríbela con rol, nivel (preparatoria), formato (tabla de causas, hitos y consecuencias en máximo 200 palabras) y compara la utilidad real para estudiar.
2. **Ejercicio few-shot para memorización:** Toma dos párrafos de un tema que estés cursando, redacta manualmente un ejemplo de ficha (Pregunta / Respuesta corta / Error común) y pide al modelo generar cuatro fichas más siguiendo exactamente esa estructura.
3. **Descomposición en tres pasos:** En lugar de pedir "Hazme una guía de estudio de este PDF", ejecuta tres prompts cortos encadenados: (1) mapa de conceptos del texto, (2) explicación de los dos puntos más difíciles con analogías, (3) cinco preguntas de autoevaluación con respuesta al final.

---

## Plantilla lista para la web

```xml
<instrucciones>
Actúa como tutor de [materia] para nivel [preparatoria / universidad].
Con base únicamente en el texto dentro de <material>, realiza lo siguiente:
1. Explica los pasos intermedios antes de dar la conclusión en los puntos que requieran cálculo o lógica.
2. Resume las ideas centrales en máximo 5 viñetas.
3. Si algún dato necesario no está en <material>, escribe "No consta en el material" sin completarlo por tu cuenta.
</instrucciones>

<ejemplo_formato>
Concepto: [Nombre]
Idea clave: [1 oración directa]
Pregunta de repaso: [Pregunta concreta]
</ejemplo_formato>

<material>
[Pega aquí tus apuntes o fragmento de lectura]
</material>
```

---

## Fuentes verificables

1. **OpenAI.** *Prompt engineering — OpenAI API Documentation*. https://platform.openai.com/docs/guides/prompt-engineering  
   *Qué respalda:* Estrategias oficiales de instrucciones claras, delimitadores, texto de referencia, descomposición en subtareas, razonamiento paso a paso, ejemplos few-shot y jerarquía de mensajes.
2. **Anthropic.** *Prompt Engineering Overview* y *Claude Prompting Best Practices*. https://platform.claude.ai/docs/en/build-with-claude/prompt-engineering/overview | https://platform.claude.ai/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices (Tutorial interactivo oficial: https://github.com/anthropic/prompt-engineering-interactive-tutorial)  
   *Qué respalda:* Instrucciones directas, estructuración con etiquetas XML, ejemplos few-shot, razonamiento paso a paso y autorización explícita para reconocer ausencia de datos.
3. **Google AI for Developers.** *Prompt design strategies (Gemini API Documentation)*. https://ai.google.dev/gemini-api/docs/prompting-strategies  
   *Qué respalda:* Uso de instrucciones precisas sin relleno, delimitadores, ejemplos few-shot frente a zero-shot, descomposición de tareas, salidas estructuradas y flujo iterativo de evaluación.
4. **Brown, T. B., Mann, B., Ryder, N., Subbiah, M., Kaplan, J., Dhariwal, P., et al. (2020).** *Language Models are Few-Shot Learners*. Advances in Neural Information Processing Systems (NeurIPS 2020), Vol. 33 / arXiv:2005.14165. https://arxiv.org/abs/2005.14165  
   *Qué respalda:* Fundamento experimental del aprendizaje en contexto (zero-shot y few-shot) mediante ejemplos incluidos directamente en el prompt.
5. **Wei, J., Wang, X., Schuurmans, D., Bosma, M., Ichter, B., Xia, F., Chi, E., Le, Q., & Zhou, D. (2022).** *Chain-of-Thought Prompting Elicits Reasoning in Large Language Models*. Advances in Neural Information Processing Systems (NeurIPS 2022) / arXiv:2201.11903. https://arxiv.org/abs/2201.11903  
   *Qué respalda:* Evidencia de que solicitar pasos intermedios de razonamiento mejora tareas aritméticas, lógicas y de sentido común en modelos de gran escala.
