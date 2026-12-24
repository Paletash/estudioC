---
slug: depuracion-metodica-y-pruebas
number: "03"
title: Depuración metódica: leer errores y probar casos límite
duration: 16 min
summary: Deja de cambiar líneas al azar cuando un programa falla; domina la lectura de rastros de error (traceback), la reproducción mínima y las pruebas de casos borde.
---

## Escenario real

Lucas escribe un script de veinte líneas en Python que calcula promedios a partir de un archivo de texto. Al ejecutarlo, la consola se detiene con un mensaje rojo de varias líneas: `ValueError: invalid literal for int() with base 10: '8.5'`. Asustado por las letras rojas, Lucas no lee el mensaje completo: empieza a cambiar nombres de variables, quita paréntesis y mueve un bucle `for` de lugar. Diez minutos después el programa tiene tres errores nuevos y ya ni recuerda qué línea falló originalmente.

El mensaje rojo en consola no es un regaño ni una falla misteriosa: es una pista exacta con el archivo, la línea y el tipo de problema.

---

## Desarrollo paso a paso

### Anatomía de un rastro de error (*traceback*)

Cuando un lenguaje se detiene por un error, imprime un **rastro de pila (*traceback* o *stack trace*)**. Leerlo de abajo hacia arriba ahorra el 80% del tiempo de depuración, porque al final aparece exactamente qué falló y en qué línea exacta ocurrió.

Estos cuatro tipos de error aparecen constantemente en los primeros meses de práctica:

| Tipo de error (ej. Python / JS) | Qué significa realmente | Causa habitual en principiantes |
| :--- | :--- | :--- |
| **Error de sintaxis (`SyntaxError`)** | El intérprete no pudo ni empezar a leer el código por escritura inválida. | Falta un paréntesis, dos puntos `:`, comilla sin cerrar o indentación desigual. |
| **Error de tipo (`TypeError`)** | Intentaste operar dos tipos incompatibles entre sí. | Sumar texto `"10"` con número `5` o llamar como función a una variable que guarda un número. |
| **Error de valor (`ValueError`)** | El tipo es correcto (ej. texto), pero su contenido no sirve para la operación. | Intentar convertir `"8.5"` o `"hola"` a entero con `int()` en lugar de `float()`. |
| **Error de índice o clave (`IndexError` / `KeyError`)** | Pediste una posición o clave que no existe en esa lista o diccionario. | Acceder al elemento `[3]` de una lista que solo tiene 3 elementos (índices `0, 1, 2`) o pedir una clave mal escrita. |

### Rutina de depuración en cuatro pasos (sin adivinar)

En cuanto aparezca un fallo o un resultado numérico incorrecto, detente antes de editar y aplica esta secuencia:

1. **Lee el mensaje completo de abajo hacia arriba:** Anota el archivo, el número de línea exacto y la descripción del error. Si dice línea `14`, mira la línea `14` (y la `13`, por si faltó cerrar un paréntesis arriba).
2. **Reproduce el fallo con una entrada mínima:** Si tu programa falla leyendo un archivo de 500 filas, pruébalo con una lista pequeña de 2 o 3 datos conocidos. Aislar el caso mínimo vuelve evidente dónde se rompe la lógica.
3. **Inspecciona el valor y tipo real antes de la línea que falla:** Imprime temporalmente (`print(repr(dato), type(dato))` en Python o `console.log(typeof dato, dato)` en JavaScript) o usa un punto de interrupción (*breakpoint*) en VS Code. Descubrirás enseguida si un dato llegó vacío, como texto o como `None`/`undefined`.
4. **Corrige una sola cosa y vuelve a probar:** Haz un cambio específico, verifica que el caso mínimo pase y luego vuelve a probar el caso completo.

### Pruebas básicas de casos límite

Que un programa funcione con el primer ejemplo fácil no significa que esté terminado. Antes de entregar una función, pruébala contra cuatro escenarios de borde habituales:
- **Entrada vacía:** Lista vacía `[]` o cadena vacía `""`.
- **Valores frontera:** Cero, calificación mínima `0`, calificación máxima `10` o divisor igual a `0`.
- **Tipos o formatos inesperados:** Decimal `"8.5"` cuando esperabas entero, espacios extra al inicio o final (`"  Ana "`) o mayúsculas mezcladas.
- **Un solo elemento frente a muchos:** ¿Funciona tu promedio cuando solo hay 1 dato o cuando hay 100?

---

## Antes y después: ejemplo resuelto

Analicemos el error real de Lucas (`ValueError: invalid literal for int() with base 10: '8.5'`).

**Antes (editar a ciegas sin leer el mensaje):**
> Lucas asume que "algo está mal en el bucle `for`", cambia `for linea in archivo:` por índices numéricos `range(len(...))` y agrega otro error `TypeError` al manipular cadenas, sin tocar nunca la conversión `int()`.

**Después (diagnóstico en 4 pasos):**
> 1. **Leer el mensaje:** `ValueError` indica que el valor `'8.5'` no se convierte con `int()` porque contiene un punto decimal.
> 2. **Entrada mínima:** Prueba `float('8.5')` en la consola interactiva de Python -> funciona y devuelve `8.5`.
> 3. **Inspección de bordes:** Se pregunta qué pasa si una línea del archivo viene vacía `""` o con espacios `" 9.0 \n"`. Usa `.strip()` limpiando espacios y salta líneas vacías antes de convertir con `float()`.
> 4. **Resultado verificado:**
>    ```python
>    texto = linea.strip()
>    if texto:
>        calificaciones.append(float(texto))
>    ```
> *Por qué funciona:* En dos minutos ubicó la línea exacta, entendió el tipo real del dato (`'8.5'`) y protegió también el borde de líneas vacías.

---

## Práctica guiada: provoca y diagnostica tres errores en 12 minutos

Perder el miedo a los mensajes de error se logra provocándolos de forma controlada:

1. **Error de índice o clave (4 minutos):** En un script corto de Python o en la consola del navegador (JavaScript), crea una lista de 3 elementos e intenta leer el cuarto elemento (`lista[3]`), o busca una clave inexistente en un diccionario. Lee exactamente el mensaje y anota número de línea y tipo de error.
2. **Error de tipo o valor (4 minutos):** Intenta sumar `"5" + 2` o convertir `"hola"` con `int("hola")` / `Number("hola")`. Observa qué mensaje devuelve cada lenguaje y corrígelo validando el tipo.
3. **Agrega dos pruebas mínimas (4 minutos):** Toma una función corta que hayas escrito antes y añade al final dos líneas `assert` en Python (o `console.assert` en JavaScript) comprobando un caso normal y un caso límite (como lista vacía o cero).

---

## Cuándo NO aplicar esto

Evita malas prácticas al manejar errores mientras depuras:
- **Nunca silencies errores con bloques vacíos (`try: ... except: pass` o `catch (e) {}` vacío):** Ocultar excepciones no arregla el programa; solo provoca que el fallo reaparezca mucho más adelante con datos corruptos y sea diez veces más difícil de encontrar.
- **No cambies cinco líneas a la vez sin volver a ejecutar entre cada cambio:** Si modificas cinco partes juntas y el error cambia, no sabrás qué ajuste ayudó y cuál empeoró el código.

---

## Resumen de bolsillo

- El mensaje de error en consola (*traceback*) indica archivo, línea exacta y tipo de fallo; **léelo completo antes de tocar el código**.
- La rutina de **leer el rastro -> reproducir con entrada mínima -> inspeccionar valores/tipos -> probar casos límite** resuelve la gran mayoría de fallos iniciales.
- Nunca ocultes errores con bloques `except` o `catch` vacíos; diagnostícalos en su causa raíz.

---

## Autoevaluación

### Pregunta 1
Pregunta: Ejecutas un script de Python y la consola muestra `ValueError: invalid literal for int() with base 10: '8.5'` en la línea 12. ¿Cuál es la primera acción correcta antes de editar otras partes del programa?
- [ ] Reescribir todo el archivo desde la línea 1 con otro nombre de variables.
- [x] Leer la línea 12 señalada en el rastro y verificar qué valor y tipo tiene el dato que intentas convertir con `int()`.
- [ ] Envolver todo el archivo en un bloque `try/except: pass` para que no muestre el mensaje rojo.
Explicación: El rastro indica exactamente la línea y señala que `'8.5'` no se convierte a entero con `int()`; leerlo apunta directo al problema sin romper el resto del código.

### Pregunta 2
Pregunta: Tu script falla al procesar un archivo de 800 líneas y no sabes en qué fila se detiene. ¿Qué paso de depuración facilita más encontrar la causa?
- [x] Reproducir el fallo con una entrada mínima de 2 o 3 filas e imprimir valor y tipo justo antes de la operación que falla.
- [ ] Duplicar el archivo a 1,600 líneas y comprobar si vuelve a fallar.
- [ ] Cambiar todos los bucles `for` por `while` sin revisar los datos.
Explicación: Aislar el problema con una entrada mínima e inspeccionar valores reales muestra al instante qué dato inesperado (vacío, texto o formato distinto) causó la falla.

### Pregunta 3
Pregunta: ¿Por qué se debe evitar poner un bloque `except: pass` (capturar y silenciar cualquier error sin manejarlo) en tus programas?
- [ ] Porque hace que el archivo ocupe el doble de espacio en disco.
- [x] Porque oculta fallos reales y deja continuar el programa con datos rotos o incompletos, volviendo mucho más difícil diagnosticar el problema después.
- [ ] Porque Python prohíbe usar más de dos funciones si hay un `except`.
Explicación: Silenciar excepciones sin registrar ni manejar el caso específico esconde la causa raíz y produce errores silenciosos difíciles de rastrear.
