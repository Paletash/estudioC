# Investigación de módulo: Creación de imágenes

## Ficha de control

| Campo | Valor |
| :--- | :--- |
| Slug en plataforma | `creacion-de-imagenes` |
| Ruta temática | Ruta 1 — Inteligencia Artificial y Creación Digital |
| Nivel de entrada | Inicial |
| Audiencia objetivo | Estudiantes de preparatoria, universidad y autodidactas |
| Objetivo operativo | Producir recursos visuales claros para presentaciones y proyectos mediante descripciones estructuradas, edición localizada, criterios de procedencia y respeto a la autoría |

---

## Unidad 1: Cómo funcionan los modelos modernos de generación de imágenes

A diferencia de un buscador que recupera fotografías existentes en internet, los generadores actuales sintetizan una imagen nueva a partir de patrones aprendidos durante su entrenamiento. Un hito técnico que permitió llevar esta tecnología a computadoras comunes fue el trabajo de Rombach et al. (2022), publicado en CVPR 2022 (*High-Resolution Image Synthesis with Latent Diffusion Models*).

Los modelos de difusión anteriores operaban directamente sobre cada píxel de la imagen final, lo que exigía enorme capacidad de cómputo. Rombach y su equipo propusieron los **Modelos de Difusión Latente (LDM)**: comprimen primero la imagen a un espacio latente mucho más compacto mediante autoencoders preentrenados, realizan ahí el proceso iterativo de eliminación de ruido guiado por texto a través de capas de *cross-attention* y, al final, reconstruyen la imagen en alta resolución.

Esta arquitectura explica tres capacidades prácticas que hoy ves en casi cualquier editor visual con IA: generar escenas desde texto, rellenar o corregir áreas delimitadas (*inpainting*) y aumentar resolución sin empezar la composición desde cero.

---

## Unidad 2: Ingeniería de prompts visuales según guías oficiales

Las guías de Google AI para Imagen (`ai.google.dev`) y de OpenAI para generación de imágenes (`platform.openai.com`) coinciden en alejarse de listas largas de palabras de moda ("8k, hiperrealista, obra maestra") y redactar descripciones concretas y ordenadas.

Un prompt visual confiable responde a tres pilares:

| Componente | Qué define | Ejemplo práctico para una exposición |
| :--- | :--- | :--- |
| **Sujeto** | Quién o qué protagoniza la escena y qué acción realiza. | "Un cuaderno abierto con bocetos a lápiz sobre una mesa de madera." |
| **Contexto y composición** | Entorno, encuadre, iluminación y espacio libre para insertar texto en la diapositiva. | "Plano cenital, luz natural suave desde la izquierda, mitad derecha despejada en tono claro." |
| **Estilo** | Lenguaje gráfico específico y paleta acotada. | "Ilustración editorial limpia en tinta fina con acentos azul pizarra." |

OpenAI recomienda entre 1 y 3 oraciones directas con restricciones explícitas (por ejemplo, "fondo uniforme y despejado" o "sin texto superpuesto"). Cuando un detalle sale mal, conviene aplicar **edición localizada o multi-turno** (*inpainting* o enmascaramiento): modificas únicamente esa zona en lugar de regenerar toda la escena.

También hay casos donde **no conviene** usar un generador de imágenes: gráficas estadísticas con datos reales, mapas geográficos exactos, circuitos eléctricos o esquemas con mucho texto técnico. Para eso debes usar hojas de cálculo, código o editores vectoriales donde tú controlas cifras y etiquetas.

---

## Unidad 3: Procedencia digital y transparencia (Estándar C2PA)

Conforme aumentó la circulación de imágenes sintéticas, distinguir entre una fotografía documental, una imagen editada y una generada por IA se volvió un problema práctico en periodismo, ciencia y educación. Para resolverlo surgió la **Coalition for Content Provenance and Authenticity (C2PA)** (`c2pa.org`), una especificación técnica abierta respaldada por empresas de tecnología, cámaras y medios de comunicación.

C2PA define un estándar para incrustar metadatos criptográficos resistentes a alteraciones (conocidos como *Content Credentials*) dentro del archivo digital. Ese registro funciona como una ficha de origen verificable: indica con qué herramienta o cámara se creó la imagen, en qué fecha y qué ediciones o modelos generativos intervinieron posteriormente.

Para un estudiante, conocer este estándar aporta dos hábitos concretos: comprobar el origen de imágenes sensibles antes de usarlas como evidencia en un trabajo de historia o ciencias, y no eliminar deliberadamente etiquetas de origen cuando entregas material ilustrativo generado con IA.

---

## Unidad 4: Autoría, derechos de autor y uso responsable en entregas escolares

Una duda frecuente es si una imagen generada mediante un prompt muy trabajado pertenece legalmente a quien escribió la instrucción. La guía oficial de la **U.S. Copyright Office** (`copyright.gov/ai`) establece una distinción clara basada en el principio de **autoría humana**:

1. **Obras generadas íntegramente por IA:** Cuando un sistema genera la imagen final, el mero hecho de escribir prompts —incluso largos, detallados o refinados en varias iteraciones— no convierte al usuario en autor legal de la expresión visual producida por la máquina, por lo que ese resultado puro carece de protección por derecho de autor.
2. **Obras mixtas (colaboración humano + herramienta):** Si una persona edita de forma sustancial, combina en una maquetación original o integra elementos visuales propios junto con material generado, la protección puede cubrir únicamente las aportaciones creativas humanas, no los elementos generados de forma autónoma por el modelo.

En el plano escolar, aunque las reglas de registro varían por país, el criterio práctico es transparente: utiliza imágenes generadas para apoyar portadas, metáforas visuales o ambiente de presentaciones, declara cuando una ilustración fue asistida con IA si el curso lo solicita y no presentes síntesis visuales como si fueran fotografías documentales o evidencia experimental.

---

## Errores frecuentes y mitos

- **Mito: "Agregar diez palabras como 8k, ultra detallado y premio de fotografía mejora cualquier imagen."** Falso. El exceso de adjetivos genéricos compite entre sí; describir luz, encuadre y estilo concreto da resultados mucho más predecibles.
- **Error: Pedir texto largo en español dentro de una imagen generada.** Aunque los modelos han mejorado en rótulos cortos, siguen cometiendo fallos en párrafos o acentos; es más limpio generar la ilustración sin texto y añadir títulos editables en PowerPoint o Canva.
- **Error: Ilustrar datos reales con IA.** Inventar una gráfica visual para una exposición rompe la veracidad académica; los datos numéricos siempre se grafican desde la tabla real.

---

## Ejercicios de verificación para el estudiante

1. **De vago a estructurado:** Escribe un prompt de cuatro palabras para ilustrar la portada de un trabajo sobre energía solar y observa qué tan genérico sale. Luego reescríbelo en dos oraciones con sujeto, contexto, espacio libre para el título, iluminación y estilo editorial. Compara la legibilidad al colocarlo en una diapositiva.
2. **Separación de ilustración y texto:** Genera una escena sin rótulos con espacio libre en un tercio de la imagen, insértala en una presentación y añade el título encima con tipografía editable. Comprueba lo fácil que resulta corregir una falta de ortografía o cambiar el idioma frente a generar el texto dentro de la imagen.
3. **Verificación de procedencia:** Revisa una imagen descargada de internet para un trabajo escolar y anota tres preguntas de origen: quién la tomó o creó, en qué fuente primaria apareció primero y si tiene indicios o credenciales de haber sido generada sintéticamente.

---

## Plantilla lista para la web

```text
ESTRUCTURA DE PROMPT VISUAL PARA PRESENTACIONES (1 A 3 ORACIONES)

[Sujeto y acción]: Describe el elemento principal de forma concreta.
[Entorno y composición]: Indica plano, luz y qué zona debe quedar despejada para el título.
[Estilo y restricciones]: Define técnica visual, paleta de máximo 3 tonos y qué evitar.

Ejemplo aplicado:
"Cuaderno abierto con apuntes ordenados y una brújula sobre escritorio de madera clara.
Plano superior ligeramente inclinado, luz natural de mañana y tercio derecho completamente
despejado sobre fondo crema uniforme. Ilustración editorial minimalista en tinta oscura con
acentos azul pizarra y arena, sin texto legible ni marcas de agua."
```

---

## Fuentes verificables

1. **Rombach, R., Blattmann, A., Lorenz, D., Esser, P., & Ommer, B. (2022).** *High-Resolution Image Synthesis with Latent Diffusion Models*. Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR 2022) / arXiv:2112.10752. https://arxiv.org/abs/2112.10752  
   *Qué respalda:* Arquitectura de Modelos de Difusión Latente (compresión en espacio latente con autoencoders, difusión y capas de *cross-attention* para texto a imagen e *inpainting*).
2. **Coalition for Content Provenance and Authenticity (C2PA).** *C2PA Technical Specification*. https://c2pa.org/  
   *Qué respalda:* Estándar técnico abierto de metadatos criptográficos para registrar origen, fecha y ediciones de archivos multimedia.
3. **U.S. Copyright Office.** *Copyright and Artificial Intelligence*. https://www.copyright.gov/ai  
   *Qué respalda:* Criterio oficial de autoría humana, límites de protección sobre resultados generados exclusivamente por prompts y alcance en obras mixtas.
4. **Google AI for Developers.** *Documentación de generación de imágenes (Imagen)*. https://ai.google.dev  
   *Qué respalda:* Estructura recomendada de sujeto, contexto, estilo y técnicas de edición por zonas o enmascaramiento.
5. **OpenAI.** *Documentación de generación de imágenes*. https://platform.openai.com  
   *Qué respalda:* Redacción directa en 1 a 3 oraciones con restricciones explícitas y flujos de edición iterativa.
