---
slug: accesibilidad-subtitulos-y-wcag
number: "04"
title: Accesibilidad audiovisual: subtítulos, transcripciones y W3C WAI
duration: 15 min
summary: Aplica las guías oficiales de la W3C Web Accessibility Initiative al producir videos comprensibles sin sonido, con subtítulos corregidos manualmente, transcripción y contexto visual descrito.
---

## Escenario real

Un equipo entrega un video excelente de química analítica con audio limpio y explicación clara en cuatro minutos. Sin embargo, cuando el docente o un compañero lo abre desde la biblioteca en silencio usando subtítulos automáticos, aparece un desastre: el subtitulado automático escribió *"ácido acético"* como *"asido ascético"*, juntó dos frases de distinto hablante sin puntuación y, en el minuto 2:10, el expositor dice *"como ven en esta curva azul, aquí ocurre el punto crítico"* sin explicar qué valor marca la curva ni en qué eje está.

Tanto una persona con discapacidad auditiva como cualquier estudiante que repasa en transporte público o con baja visión pierde información esencial. Cumplir con criterios básicos de accesibilidad desde la grabación mejora el video para todo el mundo.

---

## Desarrollo paso a paso

### Estándares oficiales de W3C WAI y niveles WCAG

La iniciativa **Web Accessibility Initiative (WAI)** del consorcio **W3C** (`w3.org/WAI/media/av/`) publica las guías oficiales sobre cómo hacer accesibles los medios de audio y video conforme a las Pautas de Accesibilidad para el Contenido Web (**WCAG**).

Su principio práctico es claro: cualquier persona necesita acceder al contenido esencial del video, ya sea que no escuche el audio, no vea la pantalla o utilice tecnologías de asistencia como lectores de pantalla y teclado. Bajo esa meta, la guía WAI organiza los requisitos en cuatro componentes:

| Componente W3C WAI | Qué resuelve | Nivel WCAG de referencia (medios) |
| :--- | :--- | :--- |
| **Subtítulos sincronizados (*Captions*)** | Muestran en tiempo real el diálogo hablado, quién habla si hay varias personas y sonidos relevantes. | **Nivel A** en video pregrabado; **Nivel AA** en video en vivo. |
| **Audiodescripción** | Describe información visual importante que no se deduce escuchando solo el audio (acciones, texto en pantalla, cambios de gráfica). | **Nivel AA** (y Nivel AAA en audiodescripción extendida) para video pregrabado. |
| **Transcripción completa** | Documento de texto accesible con todo lo hablado más descripciones visuales útiles, sin exigir sincronización temporal. | Recomendado como alternativa completa y clave en contenido solo de audio (Nivel A). |
| **Reproductor accesible** | Opera reproducción, volumen, subtítulos y transcripción solo con teclado y lector de pantalla. | Transversal al publicar en web o plataforma educativa. |

### Por qué los subtítulos automáticos de IA exigen revisión manual

Hoy casi todos los editores y plataformas generan subtítulos automáticos en segundos. Aunque ahorran el trabajo mecánico de teclear y sincronizar tiempos desde cero, la documentación oficial de **W3C WAI** advierte explícitamente que **los subtítulos generados automáticamente no cumplen por sí solos los criterios de accesibilidad si no se revisan y corrigen manualmente**.

Al revisar la pista `.srt` o el texto dentro de tu editor antes de exportar, corrige siempre cuatro puntos:
1. **Términos técnicos, siglas y nombres propios:** Los reconocedores de voz suelen deformar apellidos de autores, fórmulas y vocabulario especializado.
2. **Puntuación y división de líneas:** Añade comas, puntos, signos de interrogación y divide líneas en pausas gramaticales naturales que faciliten la lectura rápida.
3. **Cambio de hablante:** Cuando intervienen dos o más personas en un video de equipo, indica quién habla (por ejemplo, `[Ana]: ...`).
4. **Sonidos relevantes:** Si un sonido no verbal comunica algo importante (un timbre de experimento, una alerta de error en pantalla), indícalo brevemente entre corchetes.

### Audiodescripción integrada y transcripción accesible

Agregar una pista secundaria separada de audiodescripción exige a veces herramientas especializadas, pero existe un hábito sumamente práctico al grabar videos educativos que resuelve la mayor parte del problema desde el origen: **narrar de forma descriptiva lo que muestras o dibujas**.

En lugar de decir *"como ven aquí, esto sube así y pasa a este lado"*, di en voz alta: *"En la gráfica de temperatura frente a tiempo, la curva asciende de 20 a 80 grados en los primeros tres minutos y luego se estabiliza"*. Al describir con precisión verbal las gráficas, fórmulas y menús que señalas, quien escucha solo el audio o usa lector de pantalla recibe la información completa sin necesitar pistas adicionales complejas.

Complementa el video adjuntando la **transcripción completa** limpia (aprovechando tu guion ajustado con las descripciones visuales entre corchetes): así tus compañeros estudian y buscan términos dentro del texto en segundos.

---

## Antes y después: ejemplo resuelto

Compara un fragmento de subtítulos y narración antes y después de aplicar la lista de verificación W3C WAI.

**Antes (salida automática sin revisar + lenguaje visual ambiguo):**
> *Audio:* "Aquí en la tabla vemos esto comparado con lo de arriba y cambia bastante."
> *Subtítulo automático en pantalla:* `aqui en la tabla be mos esto comparado con lo de arriba y canbia bas tante`
> *Fallo:* Quien ve en silencio lee faltas de ortografía y texto cortado sin sentido; quien solo escucha no tiene idea de qué fila o cifra cambió en la tabla.

**Después (subtítulo editado + narración descriptiva):**
> *Audio:* "En la segunda fila de la tabla comparativa, el promedio con práctica distribuida sube de 54% a 78% frente a la relectura."
> *Subtítulo corregido:*
> `En la segunda fila de la tabla comparativa,`
> `el promedio con práctica distribuida sube de 54% a 78%.`
> *Por qué funciona:* Cualquier persona —con o sin audio, mirando la pantalla o escuchando— comprende exactamente el dato comparado sin errores ortográficos.

---

## Práctica guiada: la prueba sin sonido en 12 minutos

Haz esta auditoría sobre un video educativo corto tuyo o de tu equipo antes de entregarlo:

1. **Reproducción en silencio completo (4 minutos):** Silencia por completo tu computadora, activa los subtítulos y mira el video entero de principio a fin. Marca cada segundo donde aparezca un término técnico mal escrito, falte puntuación o dos hablantes se mezclen sin etiqueta.
2. **Prueba con ojos cerrados (4 minutos):** Vuelve a activar el sonido, pero cierra los ojos o minimiza la ventana durante dos minutos. Anota cada vez que el expositor diga *"esto", "aquí", "como ven"* sin describir qué muestra la pantalla.
3. **Corrección rápida y exportación de transcripción (4 minutos):** Corrige esos errores puntuales en el editor de subtítulos, regraba o añade una nota descriptiva donde faltó contexto visual y guarda una copia en texto plano de la transcripción final.

---

## Cuándo NO aplicar esto

- **Subtítulos blancos sin fondo oscuro ni contorno sobre video claro:** Si el fondo del video es blanco o crema y los subtítulos no llevan caja semitransparente oscura o borde nítido, se vuelven ilegibles.
- **Subtítulos tapando rótulos clave o ejes de gráficas:** Deja siempre un margen inferior despejado en tus diapositivas o capturas de pantalla para que la franja de subtítulos no tape el título o la fuente del gráfico.
- **Confundir transcripción automática cruda con accesibilidad:** Publicar un archivo `.txt` sin signos de puntuación generado automáticamente no sustituye una transcripción ni subtítulos sincronizados revisados.

---

## Resumen de bolsillo

- La guía **W3C WAI** (`w3.org/WAI/media/av/`) define cuatro piezas clave de accesibilidad audiovisual: **subtítulos sincronizados (*captions*), audiodescripción, transcripción completa y reproductor accesible**.
- Los subtítulos automáticos generados por IA **nunca** deben publicarse sin revisión manual de ortografía, términos técnicos, puntuación y cambios de hablante.
- Narrar explícitamente los datos y cambios visuales que señalas en pantalla hace tus videos comprensibles incluso sin mirar la imagen y sin requerir edición compleja.

---

## Autoevaluación

### Pregunta 1
Pregunta: De acuerdo con la W3C Web Accessibility Initiative (WAI), ¿los subtítulos generados automáticamente por IA cumplen por sí solos los requisitos WCAG en un video educativo?
- [ ] Sí, siempre que el video dure menos de 10 minutos.
- [x] No; exigen revisión y corrección manual que garantice ortografía, puntuación, términos técnicos y cambios de hablante precisos.
- [ ] Sí, si el audio está en español no requieren revisión.
Explicación: W3C WAI señala expresamente que los subtítulos automáticos no son suficientes sin revisión y corrección humana que garantice exactitud.

### Pregunta 2
Pregunta: Estás grabando la explicación de una gráfica en pantalla y dices "como ven aquí, esta línea baja mucho al final". ¿Qué problema de accesibilidad provoca esa frase?
- [x] Quien carece de acceso visual a la pantalla (o solo escucha el audio) pierde la información visual clave porque no describiste qué variables muestra la gráfica ni qué tendencia ocurre.
- [ ] Ninguno, porque los subtítulos automáticos dibujan la gráfica en texto automáticamente.
- [ ] Mejora la carga cognitiva según Mayer.
Explicación: Las expresiones visuales vagas ("aquí", "esto") dejan fuera a quienes dependen del audio; narrar explícitamente los ejes y valores integra la descripción visual necesaria.

### Pregunta 3
Pregunta: Además de los subtítulos sincronizados en pantalla, ¿qué otro recurso de texto recomienda W3C WAI como apoyo accesible en grabaciones educativas y contenido de solo audio?
- [ ] Un archivo de imagen PNG con el guion comprimido sin texto alternativo.
- [ ] Aumentar la música de fondo y cubrir los silencios.
- [x] Una transcripción completa accesible con lo hablado y contexto visual relevante.
Explicación: Las transcripciones completas ofrecen el contenido hablado y descripciones visuales en texto accesible para lectura con tecnologías de asistencia o repaso rápido.
