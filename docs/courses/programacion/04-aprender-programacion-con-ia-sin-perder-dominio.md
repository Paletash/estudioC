---
slug: aprender-programacion-con-ia-sin-perder-dominio
number: "04"
title: Asistentes de código con IA sin perder dominio manual
duration: 17 min
summary: Aplica la evidencia educativa de Kazemitabaar et al. (2023) y usa generadores de código como tutores que aceleran tu práctica sin destruir tu capacidad manual.
---

## Escenario real

Durante todo el semestre de introducción a la programación, Sofía pega cada enunciado de tarea directamente en un asistente de código, copia los bloques completos que le devuelve y los entrega. Como los programas compilan y pasan los tres ejemplos de la tarea, obtiene buenas notas semanales sin esfuerzo.

El día del examen práctico en laboratorio —sin conexión a internet ni asistentes— el profesor le pide modificar un programa sencillo de veinte líneas agregando un filtro y corrigiendo un error de índice. Sofía se queda paralizada: nunca entendió qué hacía cada variable ni cómo leer los mensajes de error por su cuenta.

La pregunta clave no es si usar o no asistentes de código al aprender, sino **cómo usarlos construyendo dominio propio en lugar de depender de ellos**.

---

## Desarrollo paso a paso

### Qué muestra la investigación educativa (Kazemitabaar et al., 2023)

En 2023, Majeed Kazemitabaar y colaboradores publicaron en las actas de **CHI '23** el estudio *Studying the effect of AI Code Generators on Supporting Novice Learners in Introductory Programming* (`DOI: 10.1145/3544548.3580919`, `arXiv:2302.07427`), analizando cómo aprendices principiantes (de 10 a 17 años) aprendían Python usando un generador de código asistido por IA frente a aprender sin él.

Sus hallazgos aportan dos conclusiones valiosas y equilibradas para cualquier estudiante:
1. **Desbloqueo sin pérdida automática de capacidad manual:** El acceso al asistente mejoró de forma significativa la tasa de finalización y puntaje al escribir programas nuevos, sin perjudicar la capacidad de modificar código manualmente durante las sesiones de entrenamiento.
2. **Los fundamentos previos marcan la diferencia en la retención:** Quienes contaban con bases previas de lógica de programación (como experiencia previa con programación por bloques) obtuvieron **retención positiva** en evaluaciones posteriores. Es decir, cuando tienes nociones base de lógica, la IA acelera tu aprendizaje; cuando no tienes base y copias sin leer, no consolidas el conocimiento.

### Tres usos sanos frente al copiado pasivo

| Enfoque al estudiar | Qué le pides al asistente | Qué ocurre en tu aprendizaje |
| :--- | :--- | :--- |
| **Copiado pasivo (evitar)** | *"Resuelve este ejercicio completo en Python y dame el archivo listo."* | Terminas rápido hoy, pero no sabes depurar ni modificar el código mañana sin ayuda. |
| **1. Tutor con pistas graduales** | *"Este es mi código y mi error; no me des la solución completa todavía, dame una pista de dónde falla."* | Practicas diagnóstico y corriges tú mismo el algoritmo. |
| **2. Explicación línea por línea** | *"Explícame qué hace este bucle y traza qué valor toma `acumulado` en cada vuelta con esta lista pequeña."* | Comprendes flujo real y estado de variables en memoria. |
| **3. Generador de pruebas límite** | *"Ya escribí esta función; sugiéreme 4 casos de prueba borde que puedan romperla sin reescribirla aún."* | Fortaleces tu criterio de verificación antes de entregar. |

### La regla de trazado y modificación manual

Adopta una norma personal sencilla antes de dar por terminada cualquier tarea donde hayas consultado un asistente de código:

**Regla de control:** Nunca cierres un bloque de código sugerido por IA sin cumplir dos pruebas fuera del chat: **(1) traza en papel el valor de sus variables con una entrada pequeña**, y **(2) modifica a mano una condición límite y comprueba su salida**.

Si fallas en ambas condiciones en dos minutos, todavía no dominas ese fragmento: pide al asistente que lo simplifique o te lo explique paso a paso antes de avanzar.

---

## Antes y después: ejemplo resuelto

Compara dos formas de pedir ayuda ante el mismo bloqueo en una tarea de Python.

**Antes (delegar el problema entero):**
> *Prompt:* "Hazme un programa en Python que lea calificaciones de un CSV, ignore los alumnos reprobados y guarde el promedio de aprobados en otro archivo."
> *Riesgo:* El asistente usa librerías o comprensiones compactas que aún no viste en clase; si el formato del CSV cambia un punto y coma en el examen, no sabes adaptarlo.

**Después (intento propio + prompt tutor con límites):**

*Intento propio primero:* El estudiante escribe su propia lectura de archivo línea por línea y se atora cuando aparece un texto vacío al final del CSV.

*Prompt tutor:* "Estoy practicando Python inicial. Mi objetivo es calcular el promedio solo de notas >= 6.0 desde un texto separado por comas. Este es mi código actual: `[pega 10 líneas]` y este es el error exacto: `ValueError: could not convert string to float: ''` en la línea 7. No me des todo el código reescrito todavía: dime por qué ocurre en la línea 7, dame una pista que lo resuelva usando un `if` simple y propón dos líneas de prueba que verifiquen que quedó bien."

*Por qué funciona:* Conservas el control de tu arquitectura, resuelves el fallo puntual entendiendo el motivo y terminas capaz de defender cada línea.

---

## Práctica guiada: la prueba de dominio en 15 minutos

Aplica este ejercicio hoy sobre una función corta de Python o JavaScript (propia o sugerida por un asistente):

1. **Lectura y trazado en papel (5 minutos):** Toma una función de 10 a 15 líneas con al menos un bucle o condición. Elige una entrada de 3 elementos y anota en papel el valor de cada variable en cada iteración hasta el `return`.
2. **Modificación manual sin IA (5 minutos):** Cierra el chat y agrega a mano una nueva regla sencilla (por ejemplo: ignorar números negativos o devolver `0` si la lista está vacía) y ejecútala en tu editor.
3. **Prueba de casos borde (5 minutos):** Ahora sí, pide a un asistente que proponga tres entradas difíciles que intenten romper tu función modificada, pruébalas en tu computadora y corrige cualquier fallo que aparezca.

---

## Cuándo NO aplicar esto

- **En exámenes, pruebas prácticas o evaluaciones donde el curso prohíbe asistencia externa:** Usa tus prácticas previas sin chat y llega seguro a ese entorno.
- **Durante tus primeros veinte ejercicios básicos de variables, condicionales y bucles:** Escribir a mano los primeros programas cortos fija la sintaxis esencial y te entrena detectando errores pequeños de escritura sin depender del autocompletado.
- **Pegando código privado, llaves API o datos personales reales de usuarios en chats abiertos:** Limpia siempre credenciales y datos sensibles antes de consultar cualquier ejemplo en línea.

---

## Resumen de bolsillo

- **Kazemitabaar et al. (2023)** mostraron que los asistentes de código con IA ayudan a principiantes a completar tareas sin dañar la modificación manual, siempre que existan bases previas de lógica y comprensión activa.
- Usa la IA como **tutor de pistas graduales, trazado de flujo y generador de casos de prueba**, nunca como máquina que entrega tareas sin leerlas.
- Antes de dar por terminado un programa asistido, asegúrate de saber **trazarlo en papel y modificar una regla a mano** sin volver al chat.

---

## Autoevaluación

### Pregunta 1
Pregunta: Según el estudio de Kazemitabaar et al. (2023) en CHI '23 sobre principiantes aprendiendo Python con generadores de código con IA, ¿qué factor favoreció una retención positiva en evaluaciones posteriores?
- [ ] Copiar soluciones completas de 200 líneas sin leerlas ni ejecutarlas.
- [x] Contar con nociones previas de lógica computacional mientras se practicaba creación y modificación de código.
- [ ] Desactivar todos los mensajes de error en el editor.
Explicación: Kazemitabaar et al. encontraron mejoras en creación de código sin daño a la modificación manual durante la práctica, destacando que quienes tenían fundamentos lógicos previos lograron retención positiva posterior.

### Pregunta 2
Pregunta: Estás atascado en un ejercicio escolar con un error en la línea 9 de tu código y quieres aprender a resolverlo sin depender de copiar soluciones. ¿Qué debes pedirle al asistente de IA?
- [ ] "Dame todo el programa terminado en un solo archivo sin explicar nada."
- [x] Compartir tu intento y el error exacto pidiendo que señale la causa, dé una pista concreta sin reescribir todo el código y sugiera casos de prueba.
- [ ] Pedirle que cambie el ejercicio completo a un lenguaje distinto que no conoces.
Explicación: Usar el asistente como tutor con pistas graduales y casos de prueba te mantiene resolviendo la lógica y entrenando depuración real.

### Pregunta 3
Pregunta: ¿Cuál es la prueba práctica más directa que confirma que realmente dominas un bloque de código sugerido por una IA antes de entregarlo?
- [ ] Que el archivo no tenga errores de color en el editor.
- [ ] Que tenga comentarios largos generados automáticamente arriba de cada línea.
- [x] Trazar en papel qué hacen sus variables con un ejemplo pequeño y modificar una condición manualmente sin ayuda del chat.
Explicación: Trazar valores y modificar la lógica a mano sin asistencia demuestra comprensión real y te prepara para exámenes o mantenimiento posterior.
