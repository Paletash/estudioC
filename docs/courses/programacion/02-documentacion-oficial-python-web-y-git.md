---
slug: documentacion-oficial-python-web-y-git
number: "02"
title: Ruta oficial gratuita: Python, Web (MDN) y control de versiones con Git
duration: 16 min
summary: Aprende directamente de las referencias oficiales gratuitas (The Python Tutorial, MDN Web Docs y Pro Git) y protege cada proyecto desde el día uno con control de versiones.
---

## Escenario real

Andrea quiere aprender programación por su cuenta durante las vacaciones. Busca en redes sociales y guarda quince listas de reproducción distintas. Empieza un curso grabado en 2019 donde la mitad de los comandos de instalación ya cambiaron, luego cambia a otro tutorial que explica todo a medias y, cuando por fin logra que su proyecto web funcione, hace un cambio el viernes por la noche que rompe toda la página. Como nunca guardó historial y sobrescribió su única carpeta, pasa el fin de semana intentando recordar qué borró.

Apoyarse en documentación oficial gratuita y usar Git desde el primer proyecto pequeño elimina tanto las guías obsoletas como la pérdida accidental de trabajo.

---

## Desarrollo paso a paso

### Elegir tu primera ruta oficial: Python o Web (MDN)

No hace falta comprar cursos costosos si quieres construir una base sólida y actualizada. Dos de las referencias técnicas mejor mantenidas del mundo son abiertas, gratuitas y se actualizan junto con el software real:

| Tu objetivo principal | Recurso oficial recomendado | Qué aprenderás desde el primer bloque |
| :--- | :--- | :--- |
| **Lógica general, análisis de datos y automatización** | **The Python Tutorial** (`docs.python.org/3/tutorial/`) mantenido por la Python Software Foundation. | Tipos de datos, control de flujo (`if`, `for`), funciones, listas, diccionarios, lectura de archivos, módulos y manejo de excepciones. |
| **Páginas y aplicaciones web** | **MDN Web Docs — Learn Web Development** (`developer.mozilla.org/en-US/docs/Learn`) de Mozilla. | Estructura semántica en HTML, diseño responsivo en CSS, programación interactiva en JavaScript y principios de accesibilidad web. |

Si estudias ciencias, ingeniería, finanzas o quieres automatizar tablas y archivos en tu computadora, empieza por el tutorial oficial de **Python**. Si tu interés es construir sitios, interfaces visuales y herramientas en el navegador, sigue el camino estructurado de **MDN Web Docs**.

### Cómo leer documentación oficial sin abrumarte

Muchos estudiantes evitan la documentación oficial pensando que es "solo para ingenieros avanzados". El secreto está en no leerla como una enciclopedia de principio a fin, sino usarla con dos modos claros:
1. **Modo ruta guiada:** Tanto *The Python Tutorial* como *MDN Learn* ofrecen una secuencia ordenada por capítulos que enseña paso a paso con ejemplos cortos ejecutables.
2. **Modo consulta puntual:** Cuando olvidas los parámetros exactos de `sorted()` en Python o cómo funciona `Array.prototype.filter()` en JavaScript, buscas esa página oficial, miras los ejemplos mínimos y verificas en dos minutos el comportamiento real sin ver un video de veinte minutos.

### Control de versiones desde el día uno con Pro Git

Incluso en proyectos pequeños de una sola materia, guardar copias manuales llamadas `proyecto_v1`, `proyecto_final` y `proyecto_final_este_si` acaba provocando confusión. El libro oficial y abierto **Pro Git** de Scott Chacon y Ben Straub (`git-scm.com/book`) explica el estándar de la industria: **Git**.

Con solo cuatro acciones cotidianas proteges cualquier tarea o proyecto personal:
- `git init`: Inicia el historial de versiones dentro de tu carpeta de proyecto.
- `git status`: Muestra exactamente qué archivos modificaste desde la última fotografía guardada.
- `git add <archivo>` y `git commit -m "Mensaje claro"`: Guarda una fotografía estable del proyecto a la que vuelves con un comando si algo se rompe después.
- **Ramas (*branches*):** Prueban una idea nueva o refactorizan código en una línea paralela sin tocar tu versión estable que se entrega mañana.

---

## Antes y después: ejemplo resuelto

Observa cómo cambia el flujo de trabajo de un proyecto escolar cuando pasas de tutoriales sueltos y carpetas duplicadas a documentación oficial más Git.

**Antes (trabajo frágil sin historial):**
> *Situación:* Andrea modifica directamente su único archivo `app.js` a medianoche al agregar un filtro nuevo, rompe la pantalla principal y presiona `Ctrl+Z` veinte veces hasta que pierde el orden de lo que ya servía el día anterior.

**Después (flujo con commits cortos y rama de prueba):**
> 1. **Base estable guardada:** Antes de tocar nada, tiene un commit limpio: `git commit -m "Agrega lista inicial de módulos funcionando"`.
> 2. **Consulta rápida en MDN:** Revisa en `developer.mozilla.org` la sintaxis oficial de `filter()` con un ejemplo mínimo de 3 líneas.
> 3. **Prueba aislada en rama:** Crea una rama corta (`git switch -c prueba-filtro`), implementa el cambio y verifica en el navegador. Si falla, vuelve con un comando a la versión estable anterior sin perder ni una línea del trabajo previo.

---

## Práctica guiada: configura tu entorno limpio en 15 minutos

Realiza esta rutina única para cualquier proyecto o carpeta de ejercicios de este semestre:

1. **Elige una sola ruta oficial (3 minutos):** Abre `docs.python.org/3/tutorial/` (capítulos 3 y 4) o `developer.mozilla.org/en-US/docs/Learn` y marca tu punto de arranque esta semana.
2. **Crea una carpeta de práctica con Git (6 minutos):** En una carpeta nueva con un archivo `notas.txt` o `hola.py`, ejecuta `git init`, haz un primer cambio, ejecuta `git add .` y `git commit -m "Version inicial de practica"`.
3. **Simula un error y vuelve atrás (6 minutos):** Modifica el archivo rompiéndolo a propósito, revisa la diferencia con `git status` / `git diff` y recupera tu archivo estable usando Git. Comprobar que deshaces un error con seguridad te quita el miedo a experimentar.

---

## Cuándo NO aplicar esto

- **No intentes leer toda la referencia técnica completa de un lenguaje antes de escribir tu primer programa:** Lee un capítulo corto de la ruta oficial, escribe tres ejercicios pequeños en tu computadora y vuelve a leer el siguiente.
- **No subas contraseñas, llaves API ni archivos privados de calificaciones o compañeros a repositorios públicos en internet:** Usa `.gitignore` excluyendo archivos de entorno (`.env`) y mantén privados los repositorios escolares que no deban ser públicos.

---

## Resumen de bolsillo

- **The Python Tutorial** (`docs.python.org/3/tutorial/`) y **MDN Web Docs Learn** (`developer.mozilla.org/en-US/docs/Learn`) ofrecen rutas gratuitas, actualizadas y confiables desde cero.
- Aprender a consultar ejemplos oficiales en dos minutos reemplaza horas de videos desactualizados.
- **Pro Git** (`git-scm.com/book`) enseña cómo guardar fotografías estables (`commit`) y probar cambios seguros en ramas desde proyectos pequeños.

---

## Autoevaluación

### Pregunta 1
Pregunta: Si tu prioridad es aprender desarrollo web desde cero (HTML semántico, CSS responsivo, JavaScript y accesibilidad), ¿cuál de estas referencias oficiales está diseñada específicamente como ruta de aprendizaje?
- [ ] Un blog anónimo sin fecha con capturas viejas de 2014.
- [x] MDN Web Docs — Learn Web Development (`developer.mozilla.org/en-US/docs/Learn`).
- [ ] El manual impreso de un procesador de textos.
Explicación: MDN Web Docs mantiene módulos estructurados y actualizados que enseñan HTML, CSS, JavaScript y accesibilidad directamente desde la documentación de referencia web.

### Pregunta 2
Pregunta: Estás a punto de hacer un cambio arriesgado en el código de tu proyecto final que ya funciona. Según Pro Git, ¿qué práctica te protege mejor si el experimento falla?
- [ ] Sobrescribir todo sin guardar copia y confiar en deshacer con Ctrl+Z.
- [x] Guardar un `commit` limpio de la versión funcional y trabajar el cambio en una rama (*branch*) separada.
- [ ] Copiar toda la carpeta al Escritorio diez veces con distintos nombres.
Explicación: Crear un commit estable y probar modificaciones en una rama paralela mantiene intacta la versión funcional y facilita comparar o revertir cambios de forma ordenada.

### Pregunta 3
Pregunta: ¿Cuál es la forma más productiva de aprovechar la documentación oficial como *The Python Tutorial* cuando estás aprendiendo?
- [ ] Memorizar las 500 páginas antes de abrir tu editor de código.
- [x] Combinar lectura secuencial de los capítulos iniciales con práctica inmediata en código y consultas puntuales cuando necesites confirmar una función.
- [ ] Evitarla por completo y depender únicamente de copiar respuestas completas de un chat.
Explicación: Alternar capítulos breves de la ruta oficial con ejercicios propios y consultas puntuales consolida autonomía técnica sin saturar la memoria.
