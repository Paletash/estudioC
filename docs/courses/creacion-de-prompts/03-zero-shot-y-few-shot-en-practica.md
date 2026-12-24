---
slug: zero-shot-y-few-shot-en-practica
number: "03"
title: Aprendizaje en contexto: cuándo usar zero-shot y few-shot
duration: 16 min
summary: Descubre cómo incluir uno a tres ejemplos concretos dentro de tu prompt guía el formato, estilo y criterio del modelo sin tener que redactar reglas interminables.
---

## Escenario real

Lucía está creando un mazo de tarjetas de estudio para su examen de inglés técnico y busca que todas compartan exactamente la misma estructura antes de importarlas a Anki: término en inglés, traducción precisa en el contexto médico, una oración de ejemplo corta y una nota de error frecuente en español.

En su primer intento describe todo eso en un párrafo de ocho líneas sin mostrar ningún ejemplo. La IA genera tarjetas con subtítulos distintos cada vez: en unas pone párrafos de cuatro líneas, en otras cambia los nombres de los campos y en las últimas agrega pronunciación fonética que Lucía no pidió. Cuando corrige un detalle en el siguiente mensaje, se desajusta otro.

En lugar de seguir agregando reglas largas en texto, Lucía resuelve el problema mostrando un par de ejemplos reales directamente dentro del prompt.

---

## Desarrollo paso a paso

### Qué demostraron Brown et al. (2020) sobre aprender con ejemplos

En 2020, Brown et al. publicaron el artículo *Language Models are Few-Shot Learners* (NeurIPS 2020), donde presentaron GPT-3 y demostraron una propiedad central de los modelos de lenguaje de gran escala: el **aprendizaje en contexto** (*in-context learning*).

A diferencia de los sistemas tradicionales que exigían reentrenar el modelo con miles de ejemplos cada vez que cambiabas de tarea, un LLM se adapta de inmediato leyendo únicamente la instrucción y unos pocos ejemplos incluidos dentro del mismo mensaje de entrada, sin modificar ninguno de sus parámetros internos.

En la práctica cotidiana existen dos modos claros de trabajo:
- **Zero-shot (cero ejemplos):** Le das solo la instrucción, sin ejemplos previos.
- **Few-shot (pocos ejemplos):** Incluyes dentro del prompt entre **1 y 3 ejemplos reales** de entrada y salida esperada (por ejemplo, dentro de `<ejemplos>...</ejemplos>`) antes de pasarle tu texto o tarea nueva.

### Cuándo basta zero-shot y cuándo conviene few-shot

No todas las tareas requieren construir ejemplos. Usar **few-shot** donde basta **zero-shot** gasta tiempo innecesario; usar **zero-shot** donde necesitas formato rígido genera resultados inconsistentes.

| Tipo de tarea académica | Modo recomendado | Por qué |
| :--- | :--- | :--- |
| Resumir un párrafo en cuatro viñetas | **Zero-shot** | Es una tarea estándar donde una instrucción directa basta. |
| Corregir ortografía y puntuación de un correo | **Zero-shot** | La regla es clara sin necesidad de mostrar pares de ejemplo. |
| Generar 20 tarjetas uniformes (Anki/CSV) | **Few-shot (1–2 ejemplos)** | Fija exactamente longitud, tono, campos y separadores sin ambigüedad. |
| Clasificar respuestas abiertas de encuesta escolar | **Few-shot (2–3 ejemplos)** | Muestra qué criterio distingue una categoría de otra en casos límite. |
| Convertir apuntes en un formato específico de ficha | **Few-shot (1–2 ejemplos)** | "Mostrar" un ejemplo real comunica el estilo mucho mejor que describirlo. |

Como resumen práctico, la guía oficial de **Google** (`ai.google.dev`) señala que mostrar de 1 a pocos ejemplos de estilo y estructura mejora de forma notable el desempeño en salidas estructuradas, mientras **Anthropic** y **OpenAI** recomiendan encapsular esos ejemplos para que el modelo replique el patrón con exactitud.

### Cuatro reglas de diseño en ejemplos limpios sin contradicciones

Incluir malos ejemplos confunde al modelo más que no incluir ninguno. Sigue cuatro criterios cuando prepares tus ejemplos few-shot:

1. **Coherencia total entre ejemplo e instrucción:** Si la instrucción dice "máximo 15 palabras por definición", asegúrate de que tu ejemplo tenga realmente 15 palabras o menos. Si el ejemplo viola tus propias reglas, el modelo imitará el ejemplo y romperá la regla.
2. **Representatividad:** En tareas de clasificación o análisis, muestra al menos un ejemplo de cada categoría distinta (no pongas tres ejemplos idénticos del mismo caso fácil).
3. **Claridad visual del par Entrada -> Salida:** Usa etiquetas claras como `<ejemplo><entrada>...</entrada><salida>...</salida></ejemplo>` para que la transición de patrón sea evidente.
4. **Cantidad justa:** En tareas de estudio, entre **1 y 3 ejemplos** suele ser el punto óptimo. Rara vez necesitas más de tres, y demasiados ejemplos largos consumen espacio útil de lectura.

---

## Antes y después: ejemplo resuelto

Volvamos al mazo de tarjetas de estudio de Lucía comparando la diferencia entre describir el formato con palabras y mostrarlo con few-shot.

**Antes (descripción larga en zero-shot):**

*Prompt:* "Crea 10 tarjetas de estudio sobre vocabulario médico en inglés. Quiero el término, cómo se traduce en hospital, un ejemplo muy corto que no pase de una línea y luego una advertencia breve de por qué los hispanohablantes se confunden con esa palabra. No pongas viñetas raras ni pronunciación entre barras."

*Fallo:* Aunque prohibió cosas, cada tarjeta sale con distinta extensión y encabezados variables (`Ejemplo:`, `Uso en oración:`, `Nota:`).

**Después (instrucción breve + 2 ejemplos few-shot):**
> *Prompt:*
> `<instrucciones>`
> Genera 6 tarjetas para los términos dentro de `<terminos>` siguiendo exactamente el formato, longitud y tono de `<ejemplos>`.
> `</instrucciones>`
>
> `<ejemplos>`
> `<ejemplo>`
> Término: Chief complaint
> Equivalente clínico: Motivo de consulta
> Uso breve: The patient's chief complaint is acute abdominal pain.
> Cuidado en español: No traducir literalmente como "queja principal".
> `</ejemplo>`
> `<ejemplo>`
> Término: Prescribe
> Equivalente clínico: Recetar / prescribir
> Uso breve: The physician decided to prescribe oral antibiotics.
> Cuidado en español: No confundir con "proscribe" (prohibir).
> `</ejemplo>`
> `</ejemplos>`
>
> `<terminos>`
> Discharge, Triage, Adverse effect, Follow-up, Over-the-counter, Dosage
> `</terminos>`
>
> *Por qué funciona:* Con dos ejemplos de cuatro líneas, el modelo capta al instante el registro técnico, la longitud exacta de la oración de ejemplo y el tipo de advertencia lingüística buscada.

---

## Práctica guiada: crea tu banco de patrones en 15 minutos

Construye dos plantillas few-shot reales para tus materias actuales:

1. **Elige un formato repetitivo (3 minutos):** Piensa en algo que necesites hacer varias veces este semestre (fichas de conceptos, análisis de artículos, preguntas tipo examen o tablas de fórmulas).
2. **Redacta manualmente un ejemplo perfecto (6 minutos):** Antes de pedirle nada a la IA, escribe tú mismo una sola ficha o fila de ejemplo exactamente como la quieres estudiar. Revisa que cumpla tus propias reglas de longitud y claridad.
3. **Prueba con 5 elementos reales (6 minutos):** Pega tu ejemplo dentro de `<ejemplo>...</ejemplo>`, pide al modelo aplicar ese patrón a cinco conceptos nuevos de tus apuntes y verifica si todas las salidas salieron uniformes. Si alguna se desvió, ajusta el ejemplo en lugar de añadir otro párrafo de reglas.

---

## Cuándo NO aplicar esto

El enfoque few-shot tiene límites claros donde no conviene forzarlo:
- **Cuando todavía no sabes cómo debe lucir la salida:** Si estás explorando ideas generales, pedir ejemplos primero al modelo o usar zero-shot es más ágil.
- **Si tus ejemplos contienen errores factuales o de formato:** El aprendizaje en contexto imita el patrón completo; si pegas un ejemplo con faltas de ortografía o datos imprecisos, la salida heredará esos defectos.
- **Como reemplazo de la verificación de contenido:** Que diez tarjetas salgan con el formato perfecto no garantiza que las definiciones sean correctas; revisa siempre cada definición contra tu libro o glosario oficial antes de estudiar con ellas.

---

## Resumen de bolsillo

- **Brown et al. (2020)** demostraron que los modelos de lenguaje grandes se adaptan a tareas y formatos mediante **aprendizaje en contexto**, usando solo ejemplos dentro del prompt sin reentrenar el modelo.
- Usa **zero-shot** para peticiones simples y directas; usa **few-shot (1 a 3 ejemplos)** cuando necesites consistencia estricta de formato, estilo o criterio de clasificación.
- Cada ejemplo que incluyas debe cumplir exactamente las restricciones de tu instrucción, o el modelo copiará la contradicción del ejemplo.

---

## Autoevaluación

### Pregunta 1
Pregunta: Según Brown et al. (2020), ¿qué permite el aprendizaje en contexto (few-shot prompting)?
- [ ] Modificar permanentemente los pesos internos del modelo cada vez que envías un chat.
- [x] Adaptar al modelo a un formato o tarea específica mostrando unos pocos ejemplos dentro del mismo prompt, sin reentrenar.
- [ ] Evitar que el modelo necesite leer las instrucciones del usuario.
Explicación: Brown et al. (2020) mostraron que los LLMs aprovechan demostraciones incluidas en el texto de entrada y siguen patrones o tareas nuevas sin actualizaciones de gradiente ni reentrenamiento.

### Pregunta 2
Pregunta: Tu instrucción dice "escribe cada resumen en máximo 20 palabras", pero el único ejemplo que pegaste dentro de `<ejemplos>` tiene 55 palabras. ¿Qué suele ocurrir?
- [ ] El modelo ignora el ejemplo y acorta siempre a 10 palabras.
- [x] Se genera una contradicción entre instrucción y ejemplo, y el modelo tiende a imitar la extensión larga del ejemplo.
- [ ] El chat marca error de sintaxis y detiene la respuesta.
Explicación: Los modelos toman los ejemplos few-shot como guía directa del patrón esperado; si el ejemplo contradice la restricción numérica, la consistencia cae.

### Pregunta 3
Pregunta: ¿En cuál de estas tareas aporta mayor ventaja pasar de zero-shot a few-shot con 2 ejemplos?
- [x] Generar 15 fichas de estudio con campos fijos, tono técnico específico y extensión idéntica listas en formato de tabla.
- [ ] Preguntar qué significa una palabra suelta en español.
- [ ] Saludar al asistente antes de empezar una lluvia de ideas.
Explicación: Few-shot destaca en tareas estructuradas y repetitivas donde describir el formato con palabras es largo pero mostrar 1–3 ejemplos fija el patrón de inmediato.
