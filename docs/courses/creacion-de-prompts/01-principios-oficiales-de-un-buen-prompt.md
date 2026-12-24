---
slug: principios-oficiales-de-un-buen-prompt
number: "01"
title: Principios oficiales de un buen prompt
duration: 15 min
summary: Deja atrás las peticiones vagas y aplica las cuatro reglas en las que coinciden las guías oficiales de OpenAI, Anthropic y Google. Así obtendrás respuestas útiles desde el primer intento.
---

## Escenario real

Valeria tiene examen de historia moderna el viernes y abre un asistente de texto como apoyo en dos temas que le costaron trabajo en clase. En la ventana de chat escribe: *"Hola, por favor ayúdame a estudiar el periodo entre guerras, ¿explicas lo más importante de forma clara? Muchas gracias"*.

El asistente devuelve dos páginas seguidas de texto enciclopédico sin saltos claros, mezclando fechas ajenas a su temario escolar y sin una sola pregunta que compruebe si entendió. Valeria vuelve a escribir: *"Hazlo más corto pero mejor"*. Otra vez recibe un resumen demasiado superficial donde desaparecen las causas económicas que su profesor explicó en clase. Después de cuatro intentos frustrantes, siente que perdió veinte minutos peleando con el chat en lugar de estudiar.

El problema no era la capacidad del modelo ni la falta de cordialidad en la pregunta. El fallo estaba en tratar el prompt como una charla abierta ambigua en vez de redactarlo como una especificación clara de tarea.

---

## Desarrollo paso a paso

### Por qué los prompts vagos producen respuestas genéricas

Cuando envías una petición de una línea sin decir qué nivel estudias, qué material utilizas ni en qué formato reutilizarás la respuesta, el modelo adivina todas esas decisiones por ti. Con el público indefinido, la respuesta cae en el promedio más seguro: un texto estándar, de tono general y extensión media, que rara vez coincide con lo que pide tu materia.

Además, muchas personas llenan el mensaje de rodeos conversacionales (*"hola, estoy un poco estresado porque mañana tengo examen y quería ver si de casualidad..."*). Como advierte la documentación oficial de Google para Gemini (`ai.google.dev`), los preámbulos largos y el relleno verbal diluyen la instrucción central y favorecen la **deriva semántica**: el modelo presta atención a detalles secundarios del texto en lugar de concentrarse en el objetivo concreto.

Escribir un buen prompt no exige memorizar fórmulas secretas ni copiar listas de "palabras mágicas" de internet. Exige responder con claridad qué necesitas, sobre qué base trabajar y cómo quieres leer el resultado.

### Convergencia real entre OpenAI, Anthropic y Google

Aunque cada empresa entrena modelos con características distintas, sus guías oficiales de ingeniería de prompts —**OpenAI** (`platform.openai.com`), **Anthropic** (`platform.claude.ai`) y **Google AI for Developers** (`ai.google.dev`)— coinciden prácticamente punto por punto en cuatro principios fundamentales:

| Principio compartido | Qué indica OpenAI | Qué indica Anthropic (Claude) | Qué indica Google (Gemini) |
| :--- | :--- | :--- | :--- |
| **1. Instrucciones directas y detalladas** | Especificar longitud, tono, estilo, formato y restricciones de la salida. | Ser claro, directo y explícito en lugar de dejar reglas implícitas. | Ser preciso y conciso, evitando párrafos redundantes o charla vacía. |
| **2. Material de referencia y contexto** | Entregar texto base de modo que no adivine hechos ni los invente. | Explicar el contexto de uso y autorizar al modelo a decir cuando faltan datos. | Incluir información de respaldo y acotar así la respuesta al caso real. |
| **3. Separar órdenes de datos** | Usar delimitadores como encabezados Markdown o comillas triples (`"""`). | Estructurar bloques mediante etiquetas XML (`<instrucciones>`, `<texto>`). | Usar fronteras visuales claras (`##` o etiquetas XML) entre órdenes y datos. |
| **4. Definir el formato de salida** | Pedir formato exacto (tabla, lista, esquema o JSON según el uso). | Indicar estructura exacta (tablas Markdown, viñetas, JSON o inicio prefijado). | Especificar la estructura esperada y apoyarse en ejemplos concretos. |

Esta coincidencia es una gran noticia para cualquier estudiante: si aprendes una sola forma ordenada de redactar prompts basada en estos cuatro pilares, te servirá igual en ChatGPT, Claude, Gemini o cualquier herramienta similar que uses este año o el próximo.

### Del saludo conversacional a la especificación de tarea

Transformar una petición vaga en una instrucción útil consiste en pasar por tres decisiones rápidas antes de presionar Enviar:

1. **Define el destinatario y el nivel:** No es lo mismo explicar un concepto de biología para segundo de preparatoria que para tercer semestre de medicina. Decir explícitamente *"para un estudiante de preparatoria que prepara examen parcial"* calibra de inmediato el vocabulario y la profundidad.
2. **Fija una acción verificable y una extensión:** Sustituye *"explícame esto bien"* por órdenes concretas: *"resume en 5 puntos de máximo 20 palabras cada uno"* o *"contrasta en una tabla de tres columnas las causas, el detonante y las consecuencias"*.
3. **Indica dónde terminará el texto:** Si estudias con tarjetas, pide pares de Pregunta y Respuesta; si vas a pegarlo en Excel o Google Sheets, pide salida en formato de tabla o CSV; si te cuesta comprender un tema difícil, pide una explicación gradual con un ejemplo cotidiano.

---

## Antes y después: ejemplo resuelto

Volvamos al caso de Valeria preparando su examen de historia moderna. Observa cómo cambia la utilidad real de la respuesta cuando aplicamos los cuatro principios oficiales.

**Antes (petición vaga de estilo chat):**
> *Prompt:* "Hola, por favor ayúdame a estudiar el periodo entre guerras, ¿explicas lo más importante de forma clara? Muchas gracias."
> *Qué falla:* No dice el nivel académico, no aporta el temario de clase, no fija formato ni extensión y no incluye verificación de aprendizaje. El resultado es un texto largo difícil de repasar.

**Después (especificación clara y accionable):**
> *Prompt:*
> "Actúa como tutor de historia contemporánea para nivel preparatoria.
> Con base únicamente en el temario y notas que pego al final entre comillas triples, elabora una guía breve de repaso para examen parcial sobre el periodo entre guerras:
> 1. Resume en una tabla comparativa las causas económicas y políticas principales en máximo 4 filas.
> 2. Explica en 1 párrafo sencillo la relación entre la crisis de 1929 y el ascenso de regímenes autoritarios en Europa.
> 3. Formula 3 preguntas de repaso de opción múltiple con sus respuestas explicadas al final.
> Restricción: No agregues temas que no aparezcan en mis notas; si un punto está incompleto en ellas, indícalo.
>
> `\"\"\"`
> [Notas de clase de Valeria]
> `\"\"\"`"
> *Por qué funciona:* Especifica nivel, acota la fuente a sus notas de clase, exige dos formatos concretos (tabla + párrafo + preguntas) y deja marcada una restricción explícita contra relleno externo.

---

## Práctica guiada: convierte tres peticiones vagas en 12 minutos

Abre una nota o documento y realiza este ejercicio con tres consultas reales de tus materias esta semana:

1. **Elige tres tareas actuales (3 minutos):** Anota cómo las pedirías normalmente en una sola oración corta (ejemplo: *"Resúmeme este capítulo de economía"*, *"Ayúdame con mi ensayo de literatura"*, *"Explícame esta fórmula de química"*).
2. **Reescribe aplicando los cuatro principios (6 minutos):** Para cada una, agrega: (a) nivel educativo, (b) formato exacto de salida (tabla, esquema o preguntas), (c) extensión máxima y (d) un límite claro sobre qué material usar o qué evitar.
3. **Compara en pantalla (3 minutos):** Prueba la versión original y la versión reescrita en conversaciones nuevas separadas. Evalúa cuál de las dos te ahorró más lectura innecesaria y te dio material listo en el repaso.

---

## Cuándo NO aplicar esto

No siempre hace falta redactar un prompt largo de diez líneas; aplicar estructura pesada a consultas mínimas hace perder tiempo:
- **Dudas puntuales de una línea sobre sintaxis o definiciones simples:** Si solo necesitas recordar qué hace una función específica de Excel o el significado de un término en un contexto claro, una pregunta directa de dos líneas es más rápida.
- **Cuando todavía no sabes qué buscar:** Si estás explorando por primera vez un tema desconocido, empieza con una consulta breve pidiendo un mapa general de 4 conceptos antes de armar especificaciones detalladas.
- **Ante la falta total de material base en trabajos evaluados:** Ninguna técnica de prompts compensa no tener los apuntes o lecturas primarias del curso; primero reúne tus fuentes y luego redacta la instrucción.

---

## Resumen de bolsillo

- Las guías oficiales de **OpenAI**, **Anthropic** y **Google** convergen en cuatro reglas: instrucciones directas, contexto de referencia, delimitadores entre órdenes y datos, y formato de salida definido.
- El relleno conversacional y las peticiones vagas obligan al modelo a adivinar tu nivel, tu objetivo y tu formato, produciendo respuestas genéricas.
- Tratar cada prompt importante como una especificación clara de tarea ahorra iteraciones innecesarias desde el primer intento.

---

## Autoevaluación

### Pregunta 1
Pregunta: Según las guías oficiales de OpenAI, Anthropic y Google, ¿qué provoca el relleno verbal excesivo o las instrucciones ambiguas al inicio de un prompt?
- [ ] Hace que el modelo sea más amable y busque mejores fuentes académicas automáticamente.
- [x] Aumenta la ambigüedad y la deriva semántica, obligando al modelo a adivinar nivel, formato y profundidad.
- [ ] Mejora la precisión matemática del modelo al darle más palabras de contexto.
Explicación: Google AI y OpenAI señalan que el lenguaje impreciso o sobrecargado de preámbulos diluye la instrucción central; el lenguaje directo y específico orienta mejor la respuesta.

### Pregunta 2
Pregunta: ¿Por qué conviene especificar explícitamente el formato de salida (como tabla comparativa, viñetas numeradas o CSV) dentro del prompt?
- [x] Porque el resultado sale listo en tus apuntes, hojas de cálculo o guías de estudio sin que tengas que reordenar párrafos largos.
- [ ] Porque sin formato de tabla el modelo se niega a responder preguntas escolares.
- [ ] Porque las tablas eliminan por sí solas cualquier posibilidad de error factual.
Explicación: Especificar el formato reduce tiempo de edición y organiza la información según tu necesidad real, aunque siempre debes verificar los datos por separado.

### Pregunta 3
Pregunta: Si estás repasando para un examen de preparatoria con apuntes propios, ¿cuál de los cuatro principios compartidos evita mejor que la IA mezcle temarios de otra carrera o país?
- [ ] Saludar con cordialidad al inicio y agradecer al final del prompt.
- [ ] Pedirle que responda "como el mejor experto del mundo".
- [x] Aportar tus apuntes como material de referencia delimitado e indicar tu nivel educativo y la restricción de ceñirse a ese texto.
Explicación: Dar material de referencia explícito, delimitarlo y fijar restricciones de alcance acota la respuesta a lo que realmente necesitas estudiar para tu evaluación.
