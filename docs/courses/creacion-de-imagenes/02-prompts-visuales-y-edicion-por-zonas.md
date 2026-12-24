---
slug: prompts-visuales-y-edicion-por-zonas
number: "02"
title: Prompts visuales efectivos y edición localizada sin empezar de cero
duration: 16 min
summary: Aplica las guías oficiales de Google Imagen y OpenAI al redactar prompts visuales claros en 1 a 3 oraciones, reservar espacio para títulos editables y editar por zonas.
---

## Escenario real

Mateo prepara diez diapositivas para una exposición de arquitectura sustentable. Para cada diapositiva copia de internet una lista interminable de palabras clave en inglés (*"8k, hyperrealistic, unreal engine, cinematic masterpiece, trending..."*).

El resultado es un caos visual: la primera diapositiva sale con estética oscura de ciencia ficción, la segunda parece acuarela, la tercera tiene colores neón chillones que impiden leer el texto blanco de Mateo y, cuando intenta arreglar un detalle de iluminación, el generador crea una escena completamente distinta.

Con una estructura corta de tres pilares y técnicas de edición iterativa, Mateo obtiene imágenes limpias, consistentes entre sí y listas para texto legible encima.

---

## Desarrollo paso a paso

### Estructura oficial de Google e OpenAI: Sujeto, Contexto y Estilo

Tanto la guía de **Google AI para Imagen** (`ai.google.dev`) como la documentación de **OpenAI para generación de imágenes** (`platform.openai.com`) coinciden en abandonar el mito de apilar decenas de adjetivos genéricos. En su lugar recomiendan descripciones claras y ordenadas.

Google organiza el prompt visual en tres pilares fundamentales:
1. **Sujeto:** Qué o quién protagoniza la escena y qué acción realiza (*"una maqueta de vivienda de madera sobre una mesa de trabajo"*).
2. **Contexto y composición:** Entorno, encuadre, dirección de la luz y fondo (*"en un estudio luminoso con luz natural entrando desde la izquierda, plano medio y mitad derecha despejada sobre muro claro"*).
3. **Estilo:** Técnica visual concreta (*"fotografía editorial luminosa"*, *"ilustración en tinta fina y acuarela suave"* o *"boceto arquitectónico minimalista"*).

Por su parte, OpenAI recomienda mantener una estructura directa de **1 a 3 oraciones claras**, sustituyendo palabras vagas ("increíble, perfecto") por restricciones observables y físicas (*"fondo uniforme crema"*, *"iluminación difusa de mañana"*, *"sin texto superpuesto"*).

### Espacio negativo y consistencia en presentaciones escolares

Cuando generas una imagen para una presentación o portada de reporte, la imagen no vive sola: va a convivir con títulos, subtítulos o viñetas encima. Si toda la escena está llena de objetos detallados y contrastes fuertes, el texto encima resulta ilegible.

Aplica estas dos prácticas de diseño visual al redactar tus prompts:

| Necesidad de presentación | Qué escribir dentro del prompt | Por qué funciona |
| :--- | :--- | :--- |
| **Portada con título grande a la derecha** | *"Composición asimétrica con el objeto principal en el tercio izquierdo y los dos tercios derechos completamente despejados sobre fondo claro uniforme."* | Crea **espacio negativo** limpio donde tu tipografía oscura tendrá contraste alto. |
| **Serie de 5 diapositivas coherentes** | Mantener idéntica la oración de estilo y paleta en los cinco prompts (ej. *"Ilustración editorial plana en tinta gris oscuro, fondo crema `#FAF9F6` y acento azul pizarra"*). | Cambia solo el sujeto de cada diapositiva mientras toda la exposición se ve unificada. |
| **Relación de aspecto correcta** | Especificar proporción horizontal `16:9` para diapositivas o `4:3` / vertical según tu documento. | Evita recortar o estirar la imagen después al pegarla en PowerPoint o Canva. |

### Edición localizada y refinamiento multi-turno

Cuando el 85% de una imagen generada ya te sirve pero falla un detalle concreto (una textura rara en el fondo, un objeto que estorba donde va el título o un color demasiado oscuro), empezar desde cero suele echar a perder la composición que ya habías logrado.

Las guías de **Google** y **OpenAI** documentan dos flujos de corrección precisa:
- **Enmascaramiento (*Inpainting* / *Masking*):** Seleccionas con el pincel únicamente la zona que quieres cambiar y escribes qué debe quedar en ese espacio, dejando intacto el resto de la imagen.
- **Edición conversacional multi-turno:** En interfaces que soportan historial visual (como el Responses API / chat multimodal de OpenAI o edición multi-turno en Imagen), pides un ajuste acotado sobre la imagen anterior: *"Mantén exactamente el mismo cuaderno y mesa, pero aclara el fondo derecho a tono arena uniforme y retira la taza"*.

---

## Antes y después: ejemplo resuelto

Compara el resultado entre acumular palabras sueltas de moda y redactar un prompt visual de tres pilares listo para una diapositiva.

**Antes (lista caótica sin espacio para texto):**
> *Prompt:* "Sustentable casa moderna arquitectura 8k ultra detallado hiperrealista obra maestra iluminación dramática neón épico fondo complejo."
> *Fallo:* Escena saturada de reflejos oscuros y contrastes bruscos donde cualquier título colocado encima se pierde. Además, cada regeneración cambia por completo el estilo.

**Después (1–3 oraciones con Sujeto, Contexto/Espacio negativo y Estilo fijo):**

*Prompt:* "Maqueta limpia de vivienda bioclimática hecha en madera clara con paneles solares discretos sobre una mesa de estudio blanca. Encuadre ligeramente elevado en tercio izquierdo, luz natural suave de mañana y dos tercios derechos completamente despejados sobre fondo crema uniforme. Fotografía editorial minimalista de tonos neutros, sin texto superpuesto ni marcas de agua."

*Ajuste en segundo turno si sale un detalle de más:* "Conserva la maqueta, la iluminación y el fondo crema de la imagen anterior; elimina únicamente los lápices del lado derecho y deja la superficie libre para el título."

*Por qué funciona:* En tres oraciones precisas controlas objeto, luz, zona libre para tipografía y paleta consistente para toda la exposición.

---

## Práctica guiada: crea un par de láminas coherentes en 15 minutos

Prueba esta secuencia para tu próxima presentación escolar:

1. **Define una frase fija de estilo (3 minutos):** Elige una estética sobria que vaya con tu materia (ejemplo: *"Ilustración editorial minimalista en trazos limpios, fondo blanco cálido y paleta azul marino con gris"*). Escríbela aparte; no la cambiarás en todo el ejercicio.
2. **Genera la portada con espacio negativo (5 minutos):** Combina sujeto de portada + encuadre lateral despejado + tu frase fija de estilo + `"sin texto en la imagen"`.
3. **Genera una segunda lámina del mismo proyecto (4 minutos):** Cambia únicamente el sujeto (por ejemplo, pasa de portada general a un objeto específico de la unidad 2) conservando idéntica la frase de estilo y luz. Coloca ambas imágenes lado a lado en PowerPoint o Canva y añade títulos editables encima.
4. **Prueba una edición puntual (3 minutos):** Si algún elemento invade el área del título, usa edición por zona o instrucción multi-turno y despeja solo esa área sin rehacer la escena.

---

## Cuándo NO aplicar esto

No fuerces un prompt visual en estas situaciones:
- **Generar texto largo en español dentro de la imagen:** Aunque los modelos recientes mejoraron en rótulos cortos de una o dos palabras, en párrafos, listas o palabras con tilde siguen cometiendo fallos; inserta siempre títulos y viñetas en PowerPoint, Word o Canva.
- **Repetir veinte adjetivos sinónimos de calidad ("perfecto, 8k, ultra HD"):** Compiten por atención y no sustituyen una indicación clara de luz y encuadre.
- **Buscar uniformidad milimétrica de logotipos institucionales o fórmulas químicas exactas:** Para escudos oficiales, fórmulas o diagramas precisos usa el archivo vectorial oficial o un editor especializado.

---

## Resumen de bolsillo

- Las guías de **Google Imagen** y **OpenAI** recomiendan descripciones directas de **1 a 3 oraciones** estructuradas en **Sujeto + Contexto/Composición + Estilo**.
- Reservar **espacio negativo** despejado y repetir la misma definición de estilo facilita presentaciones completas visualmente coherentes y con texto legible encima.
- Cuando falla un detalle menor, usa **edición localizada (*inpainting*) o multi-turno** en lugar de tirar toda la composición.

---

## Autoevaluación

### Pregunta 1
Pregunta: De acuerdo con las guías oficiales de Google AI (Imagen) y OpenAI, ¿qué enfoque produce imágenes más controlables y útiles que acumular palabras como "8k, obra maestra, hiperrealista"?
- [ ] Escribir un párrafo de veinte adjetivos emocionales sin describir el objeto.
- [x] Redactar de 1 a 3 oraciones directas definiendo sujeto, contexto/composición (luz y encuadre) y estilo concreto.
- [ ] Escribir todas las palabras separadas por asteriscos sin verbos.
Explicación: Google y OpenAI enfatizan especificidad física (sujeto, luz, encuadre, estilo y restricciones concretas como fondo uniforme) frente a adjetivos vagos o modismos.

### Pregunta 2
Pregunta: Estás preparando una presentación de diez diapositivas y quieres colocar títulos grandes encima de las imágenes con buena legibilidad y estilo uniforme. ¿Qué combinación conviene incluir en tus prompts?
- [x] Solicitar una zona despejada uniforme (espacio negativo), indicar "sin texto superpuesto" y reutilizar la misma definición de estilo y paleta en todas las láminas.
- [ ] Pedir fondos recargados con luces neón y pedir al generador que escriba párrafos completos dentro de cada imagen.
- [ ] Cambiar de estilo gráfico en cada diapositiva para que ninguna se parezca a la anterior.
Explicación: Reservar espacio despejado facilita la lectura del título editable encima, evitar texto generado previene errores ortográficos y fijar estilo/paleta da unidad visual.

### Pregunta 3
Pregunta: Una imagen generada quedó con el encuadre y estilo exactos que querías, pero apareció un objeto estorbando justo donde irá el subtítulo. ¿Qué técnica evita perder el resto de la composición?
- [ ] Aumentar la lista de palabras "ultra detallado" y regenerar desde cero.
- [x] Edición localizada por zonas (*inpainting* / enmascaramiento) o edición multi-turno pidiendo retirar únicamente ese objeto.
- [ ] Estirar la imagen en PowerPoint hasta ocultar el borde.
Explicación: Las técnicas de enmascaramiento y edición multi-turno modifican únicamente el elemento señalado conservando la iluminación, sujeto y composición originales.
