---
slug: razonamiento-descomposicion-e-iteracion
number: "04"
title: Razonamiento paso a paso, descomposición e iteración
duration: 17 min
summary: Aplica Chain-of-Thought, divide tareas complejas en subtareas encadenadas y mejora tus prompts mediante pruebas cortas en lugar de pedir todo en un solo mensaje gigante.
---

## Escenario real

Andrés prepara un proyecto de estadística aplicada y decide verificar su planteamiento antes de redactar el reporte final. Pega en un solo prompt enorme la descripción del problema, cinco tablas de datos resumidos, pide que calcule probabilidades condicionales, interprete los resultados, proponga tres limitaciones del estudio y redacte las conclusiones completas en formato académico.

La respuesta parece impecable a primera vista, pero cuando Andrés revisa el cálculo intermedio descubre un error en el paso dos que arrastró una conclusión equivocada en los tres párrafos siguientes. Como todo venía mezclado en un bloque gigante generado de golpe, ni siquiera queda claro en qué suposición se desvió el razonamiento.

Para problemas que exigen lógica, cálculo o varias etapas de análisis, pedir el resultado completo en un solo salto aumenta el riesgo de error silencioso.

---

## Desarrollo paso a paso

### Chain-of-Thought: pedir pasos intermedios (Wei et al., 2022)

En 2022, Wei et al. publicaron *Chain-of-Thought Prompting Elicits Reasoning in Large Language Models* (NeurIPS 2022). Su hallazgo fue claro: cuando un modelo debe resolver problemas aritméticos, de sentido común o de lógica simbólica de varios pasos, pedirle que entregue únicamente la respuesta final suele producir fallos; en cambio, instruirlo para que genere una **cadena de pensamiento** (*chain of thought*) —una secuencia explícita de pasos intermedios en lenguaje natural antes de concluir— mejora de forma sustancial el desempeño en modelos de gran escala.

Por eso tanto **OpenAI** ("dar tiempo de análisis al modelo"), como **Anthropic** y **Google** coinciden en una recomendación práctica en tareas analíticas: pedir explícitamente que el modelo desglose sus pasos intermedios o razone antes de dar el veredicto final. En estudio universitario esto suma un beneficio extra: **auditas el razonamiento paso por paso** y detectas de inmediato dónde falló una premisa o una fórmula, en lugar de recibir un número final opaco.

### Descomposición de tareas complejas en subtareas encadenadas

Pedir diez entregables distintos dentro de un mismo prompt sobrecarga la atención del modelo: suele cumplir bien los dos primeros requisitos y descuidar los últimos. Las guías de **OpenAI** y **Google** recomiendan **descomponer tareas complejas en subtareas secuenciales** donde la salida revisada de un paso sirve de entrada limpia para el siguiente.

Un flujo típico de trabajo escolar de tres etapas funciona así:

| Etapa | Objetivo del prompt corto | Qué verificas tú antes de pasar al siguiente |
| :--- | :--- | :--- |
| **Paso 1: Estructura y extracción** | Extraer ideas centrales, variables o esquema del material adjunto. | Confirmar que no falte ningún dato ni haya alucinaciones contra tus apuntes. |
| **Paso 2: Análisis o cálculo guiado** | Analizar paso a paso los dos puntos más complejos o resolver ejercicios mostrando desarrollo. | Comprobar fórmulas, lógica y supuestos de cada paso intermedio. |
| **Paso 3: Producto o autoevaluación** | Generar cuestionario de repaso o pulir claridad de tu borrador final. | Revisar tono propio, ortografía y cumplimiento de la rúbrica del curso. |

Dividir un trabajo en tres prompts cortos de 5 líneas cada uno suele dar mejores resultados —y en menos tiempo total— que pelear veinte minutos con un mega-prompt de cuarenta líneas.

### Flujo iterativo basado en criterio (Google AI)

Ningún prompt complejo queda perfecto al primer intento. La documentación de **Google AI for Developers** (`ai.google.dev`) describe la ingeniería de prompts como un **proceso iterativo guiado por pruebas** en cuatro pasos:

1. **Definir el criterio de éxito:** Antes de escribir, decide qué hace buena a la salida (por ejemplo: *"tabla de 4 columnas, sin salir del PDF, vocabulario de preparatoria"*).
2. **Redactar el borrador inicial:** Combina instrucciones claras, delimitadores y, si hace falta, un ejemplo few-shot.
3. **Probar con un caso real:** Ejecuta el prompt sobre un fragmento real de tu materia y evalúa dónde falló frente al criterio del paso 1.
4. **Refinar el bloque específico que falló:** Si inventó datos, refuerza la restricción y el permiso de decir "No consta"; si se desvió del formato, agrega un ejemplo; si se saltó un cálculo, pide razonamiento paso a paso o divide la tarea en dos prompts.

Iterar con diagnóstico evita el mal hábito de borrar todo y volver a redactar desde cero sin saber qué provocó el fallo.

---

## Antes y después: ejemplo resuelto

Comparemos el mega-prompt de Andrés para estadística frente a una secuencia descompuesta con razonamiento paso a paso.

**Antes (un solo mega-prompt de golpe):**
> *Prompt:* "Con estos datos de encuesta [5 tablas], calcula la probabilidad condicional de B dado A, dime qué significa para la hipótesis, escribe las limitaciones y redacta las conclusiones finales del reporte."
> *Fallo:* Mezcla datos de dos tablas, entrega un resultado numérico sin mostrar las frecuencias usadas en el numerador y escribe conclusiones demasiado seguras basadas en un cálculo equivocado.

**Después (descomposición en 2 pasos con Chain-of-Thought + verificación):**
> *Paso 1 (Verificación de datos y cálculo paso a paso):*
> "Usando únicamente la tabla dentro de `<datos>`, calcula P(B|A).
> Antes de dar el porcentaje final:
> 1. Identifica el total de casos que cumplen A.
> 2. Identifica cuántos de esos casos cumplen también B.
> 3. Escribe la fracción exacta y luego el resultado decimal paso a paso."
> *(Andrés comprueba manualmente los conteos de los pasos 1 y 2 en su hoja de cálculo antes de seguir).*
>
> *Paso 2 (Análisis crítico sobre resultado ya verificado):*
> "Con el resultado verificado P(B|A) = [valor comprobado] y el tamaño de muestra n = [valor], señala tres posibles limitaciones metodológicas que debería considerar antes de redactar mis conclusiones."
>
> *Por qué funciona:* Al exigir pasos intermedios visibles, Andrés detecta si el conteo es exacto; al separar el cálculo de la interpretación, evita que un error matemático contamine la redacción posterior.

---

## Práctica guiada: descompón una tarea compleja en 15 minutos

Aplica este método a un trabajo o guía de estudio que tengas pendiente esta semana:

1. **Elige una tarea de varios pasos (2 minutos):** Por ejemplo, analizar un caso de estudio, preparar la exposición de un capítulo largo o resolver una serie de problemas de física/matemáticas.
2. **Divídela en tres sub-prompts cortos (5 minutos):** Escribe en una nota qué pedirás en el Paso 1 (extracción/esquema), Paso 2 (razonamiento paso a paso sobre los puntos difíciles) y Paso 3 (autoevaluación o revisión).
3. **Ejecuta e itera una sola vez (8 minutos):** Corre el Paso 1, verifica su resultado contra tus apuntes y anota qué ajuste puntual harías si algo salió impreciso; solo cuando el Paso 1 sea correcto, pasa al Paso 2.

---

## Cuándo NO aplicar esto

El razonamiento paso a paso y el encadenamiento tienen casos donde no aportan ventaja:
- **Consultas simples de recuperación directa:** Si solo necesitas la definición de un concepto o una lista corta de verificación, pedir pasos largos de razonamiento solo alarga innecesariamente la lectura.
- **Sustituir software especializado en cálculos complejos:** Aunque pedir pasos intermedios mejora el razonamiento en lenguaje natural, para regresiones estadísticas, cálculos financieros largos o matrices grandes debes usar Excel, R o Python y revisar el código ejecutado.
- **Iterar sin leer el resultado completo:** Refinar un prompt cinco veces sin verificar los datos contra tu fuente solo pule la apariencia de un posible error.

---

## Resumen de bolsillo

- **Wei et al. (2022)** demostraron que pedir pasos intermedios de razonamiento (**Chain-of-Thought**) mejora el desempeño en lógica, aritmética y problemas de varios pasos, y además facilita auditar dónde ocurre un error.
- Dividir tareas grandes en **subtareas secuenciales** (extraer -> analizar/calcular -> sintetizar) evita que un fallo inicial arruine todo el resultado.
- Mejorar un prompt es un ciclo iterativo de diagnóstico: prueba con un caso real, ubica qué bloque falló (contexto, delimitador, ejemplo o paso intermedio) y ajusta solo esa parte.

---

## Autoevaluación

### Pregunta 1
Pregunta: Según Wei et al. (2022), ¿qué logra el Chain-of-Thought prompting en problemas lógicos o aritméticos de varios pasos?
- [ ] Reduce el tamaño de la respuesta a una sola palabra sin explicación.
- [x] Mejora la resolución al guiar al modelo a generar pasos intermedios de razonamiento antes de dar la conclusión final.
- [ ] Garantiza que no exista ningún error de cálculo sin necesidad de revisión humana.
Explicación: Wei et al. (2022) mostraron que generar una cadena de pasos intermedios en lenguaje natural desbloquea mejoras importantes en razonamiento complejo, aunque la verificación humana sigue siendo necesaria.

### Pregunta 2
Pregunta: Pediste en un solo mensaje resumir un informe, hacer cálculos y redactar conclusiones, y notaste que el cálculo falló y contaminó la conclusión. ¿Qué estrategia oficial de OpenAI y Google corrige este problema?
- [x] Descomponer la tarea en subtareas secuenciales y verificar el cálculo paso a paso antes de pasar a la etapa de análisis o redacción.
- [ ] Repetir exactamente el mismo mega-prompt en mayúsculas.
- [ ] Quitar todas las restricciones y ejemplos del prompt.
Explicación: Dividir cargas complejas en subtareas secuenciales facilita validar la salida de cada etapa antes de usarla como entrada de la siguiente.

### Pregunta 3
Pregunta: Probaste un prompt nuevo sobre un texto de clase y notaste que respondió bien el resumen, pero inventó datos externos en la última pregunta. Según el flujo iterativo de Google, ¿qué debes hacer?
- [ ] Borrar todo el proyecto y buscar otra aplicación de IA distinta.
- [x] Diagnosticar el bloque específico que falló y refinar la restricción de fuente cerrada más el permiso de señalar datos faltantes.
- [ ] Agregar cinco párrafos de contexto irrelevante al inicio del prompt.
Explicación: El flujo iterativo evalúa el resultado frente al objetivo y ajusta de forma puntual el componente responsable del fallo (en este caso, restricciones de alcance y manejo de vacíos).
