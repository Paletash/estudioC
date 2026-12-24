# Investigación de módulo: Programación

## Ficha de control

| Campo | Valor |
| :--- | :--- |
| Slug en plataforma | `programacion` |
| Ruta temática | Ruta 1 — Inteligencia Artificial y Creación Digital |
| Nivel de entrada | Inicial / Intermedio |
| Audiencia objetivo | Estudiantes de preparatoria, universidad y autodidactas |
| Objetivo operativo | Desarrollar pensamiento computacional, aprender fundamentos con documentación oficial, depurar fallos con método y usar asistentes de código sin perder comprensión propia |

---

## Unidad 1: Pensamiento computacional antes de elegir lenguaje

Quien empieza a programar suele creer que el reto principal consiste en memorizar comandos de Python o JavaScript. En un artículo clásico de *Communications of the ACM* (*Computational Thinking*, 2006), Jeannette M. Wing definió el pensamiento computacional como una competencia básica —al nivel de leer, escribir o calcular— basada en formular problemas de modo que puedan resolverse de forma sistemática.

Cuatro operaciones mentales sostienen cualquier programa, sin importar el lenguaje:

1. **Descomposición:** Dividir un problema grande en subtareas pequeñas con entradas y salidas definidas.
2. **Abstracción:** Quedarse con los datos esenciales del problema e ignorar detalles irrelevantes en esa capa.
3. **Control de flujo y estructuras de datos:** Decidir cómo se representan los datos (listas, diccionarios, tablas) y bajo qué condiciones o repeticiones cambian.
4. **Verificación y manejo de bordes:** Pensar qué pasa cuando el usuario ingresa texto vacío, cero, datos duplicados o un archivo inexistente.

---

## Unidad 2: Tres pilares con documentación oficial gratuita

Para evitar tutoriales desactualizados o incompletos, conviene anclar la ruta inicial en tres referencias mantenidas por sus comunidades y autores principales:

| Área | Recurso oficial de referencia | Qué cubre desde cero |
| :--- | :--- | :--- |
| **Lógica, scripts y datos** | **The Python Tutorial** (`docs.python.org/3/tutorial/`) | Tipos de datos, control de flujo, funciones, estructuras (listas, diccionarios), módulos, lectura de archivos y manejo de excepciones. |
| **Web (HTML, CSS y JS)** | **MDN Web Docs — Learn Web Development** (`developer.mozilla.org/en-US/docs/Learn`) | Estructura semántica en HTML, diseño responsivo en CSS, programación en JavaScript y accesibilidad en el navegador. |
| **Historial y respaldo** | **Pro Git** de Scott Chacon y Ben Straub (`git-scm.com/book`) | Registro de cambios con `git`, creación de ramas para probar sin romper lo que ya funciona y colaboración en equipo. |

Aprender a leer documentación oficial desde el primer mes elimina la dependencia de buscar videos de dos horas cada vez que olvidas cómo funciona una función o un método.

---

## Unidad 3: Depuración metódica frente al ensayo y error

Cuando un programa falla, el hábito que separa a quien avanza de quien se frustra es leer el mensaje de error completo antes de cambiar código al azar. Una rutina de depuración en cuatro pasos resuelve la mayoría de fallos iniciales:

1. **Leer el rastro del error (*traceback*):** Ubicar exactamente en qué archivo, número de línea y tipo de excepción (`SyntaxError`, `TypeError`, `KeyError`, etc.) se detuvo la ejecución.
2. **Reproducir con la entrada mínima:** Probar la función con un caso pequeño y conocido (por ejemplo, una lista de dos números en lugar de un archivo de mil filas).
3. **Inspeccionar el estado real:** Imprimir o revisar en el depurador qué valor tiene cada variable justo antes de la línea que falla; muchas veces el dato llegó con tipo distinto (texto en vez de número) o como valor nulo.
4. **Probar casos límite tras corregir:** Verificar entradas vacías, ceros, tildes o valores fuera de rango para asegurar que el arreglo no rompió otro caso.

---

## Unidad 4: Uso de asistentes de código con IA para aprender (evidencia empírica)

¿Los generadores de código con IA ayudan a aprender a programar o atrofian a quien empieza? Kazemitabaar et al. (2023) investigaron exactamente esta pregunta en su estudio publicado en **CHI '23** (*Studying the effect of AI Code Generators on Supporting Novice Learners in Introductory Programming*), evaluando a aprendices principiantes (10 a 17 años) trabajando con Python y un generador de código.

Los resultados mostraron un matiz importante:
- Contar con el asistente mejoró de forma significativa las tasas de finalización y puntajes al escribir programas nuevos, sin perjudicar la capacidad de modificar código manualmente durante las sesiones de práctica.
- Además, quienes contaban con nociones previas de lógica (por ejemplo, experiencia previa con programación por bloques) lograron retención positiva en evaluaciones posteriores.

La conclusión práctica para estudiar es clara: la IA funciona bien como **desbloqueador y tutor**, pero falla si sustituye tu lectura. Regla de control para cualquier entrega: **no entregues ni des por terminado un bloque de código que no puedas trazar en papel ni modificar sin ayuda de la IA**. Pide explicaciones línea por línea, pistas graduales cuando te atores y casos de prueba para comprobar bordes.

---

## Errores frecuentes y mitos

- **Mito: "Si uso un asistente de código ya no necesito entender bucles, tipos ni errores."** Falso. Cuando el programa falla en producción o en un examen práctico sin acceso a chat, quien no entiende el flujo no puede diagnosticar ni corregir la causa raíz.
- **Error: Saltar entre cinco lenguajes en dos meses.** Dominar fundamentos (variables, funciones, listas, diccionarios, archivos y depuración) en un solo lenguaje como Python o JavaScript vuelve mucho más fácil aprender el segundo después.
- **Error: No usar Git desde proyectos pequeños.** Terminar con carpetas llamadas `proyecto_final_v2_bueno_ahora_si` provoca pérdida de trabajo; tres comandos básicos de Git (`init`, `add`, `commit`) evitan ese problema.

---

## Ejercicios de verificación para el estudiante

1. **Algoritmo en papel primero:** Antes de abrir el editor, escribe en lenguaje natural los pasos para calcular el promedio ponderado de cinco materias validando que los porcentajes sumen 100%. Luego impleméntalo en Python o JavaScript.
2. **Lectura de error sin IA (5 minutos):** Introduce a propósito un error de índice fuera de rango o división entre cero en un script corto, lee el mensaje de consola y escribe en una línea qué lo causó y en qué número de línea ocurrió.
3. **Prueba de dominio tras usar IA:** Si un asistente te sugiere una función de 10 líneas, léela, agrega una prueba con un caso inválido (ej. lista vacía) y modifica una condición a mano para comprobar que controlas su comportamiento.

---

## Plantilla lista para la web

```text
PROTOCOLO DE DEPURACIÓN + PROMPT TUTOR PARA APRENDER PROGRAMACIÓN

1. ANTES DE PREGUNTAR A UNA IA, ANOTA:
   - Qué entrada enviaste exactamente.
   - Qué salida esperabas.
   - Qué salida o error completo devolvió la consola (archivo y línea).

2. PROMPT TUTOR (NO PIDE LA SOLUCIÓN COMPLETA DE GOLPE):
Estoy practicando [Python / JavaScript].
Mi objetivo es: [describe en 2 líneas qué debe hacer la función].
Este es mi código actual:
```
[Pega tu intento]
```
Este es el error completo o comportamiento inesperado:
```
[Pega el error]
```
No me entregues todavía el código completo corregido.
1. Señala la línea exacta o suposición donde está el problema.
2. Explica por qué ocurre con un ejemplo mínimo.
3. Dame una pista concreta para corregirlo yo mismo y dos casos de prueba límite.
```

---

## Fuentes verificables

1. **Wing, J. M. (2006).** *Computational Thinking*. Communications of the ACM, 49(3), 33–35. DOI: https://doi.org/10.1145/1118178.1118215  
   *Qué respalda:* Definición formal del pensamiento computacional (descomposición, abstracción, diseño de sistemas) como base previa a la sintaxis.
2. **Kazemitabaar, M., Chow, J., Ma, C. K. T., Ericson, B. J., Weintrop, D., & Grossman, T. (2023).** *Studying the effect of AI Code Generators on Supporting Novice Learners in Introductory Programming*. Proceedings of the 2023 CHI Conference on Human Factors in Computing Systems (CHI '23). DOI: https://doi.org/10.1145/3544548.3580919 (preprint: https://arxiv.org/abs/2302.07427)  
   *Qué respalda:* Evidencia empírica en aprendices principiantes sobre mejora en creación de código asistida por IA, preservación de modificación manual y rol de los fundamentos previos para la retención.
3. **Python Software Foundation.** *The Python Tutorial*. https://docs.python.org/3/tutorial/  
   *Qué respalda:* Referencia oficial de sintaxis, estructuras de datos, módulos, entrada/salida y manejo de errores en Python.
4. **Mozilla / MDN Web Docs.** *Learn Web Development*. https://developer.mozilla.org/en-US/docs/Learn  
   *Qué respalda:* Ruta estructurada oficial para fundamentos de HTML, CSS, JavaScript y accesibilidad web.
5. **Chacon, S., & Straub, B.** *Pro Git* (2nd ed.). https://git-scm.com/book  
   *Qué respalda:* Guía oficial de acceso abierto sobre control de versiones, historial de cambios y trabajo con ramas en Git.
