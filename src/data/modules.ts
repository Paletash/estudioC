import { CourseModule, RouteId } from "@/types/platform";

export const COURSE_MODULES: CourseModule[] = [
  // ===========================================================================
  // RUTA 1: IA Y CREACIÓN DIGITAL (6 MÓDULOS)
  // ===========================================================================
  {
    slug: "para-que-sirve-cada-ia",
    title: "Para qué sirve cada IA",
    routeId: "ia-creacion",
    level: "Inicial",
    format: "Comparativa",
    readTime: "12 min",
    updatedAt: "Diciembre 2026",
    summary:
      "Mapa práctico para elegir qué modelo o herramienta de IA usar según la tarea escolar o creativa.",
    objective:
      "Dejar de usar una sola herramienta para todo y elegir con criterio entre asistentes de texto, buscadores con fuentes, generadores visuales y editores de código.",
    featured: true,
    learningOutcomes: [
      "Distinguir las cinco familias principales de IA aplicadas al estudio.",
      "Saber cuándo conviene un buscador con citas frente a un modelo conversacional general.",
      "Evitar errores frecuentes al pedir cálculos exactos, datos actuales o referencias bibliográficas.",
    ],
    units: [
      {
        number: "01",
        title: "Modelos conversacionales y redacción estructurada",
        summary:
          "Cuándo usar modelos de lenguaje generales para resumir lecturas, aclarar dudas de clase y preparar esquemas.",
        keyPoints: [
          "Diferencia entre generar ideas, reestructurar borradores y pedir verificación factual.",
          "Uso de archivos adjuntos (PDF y apuntes) como base cerrada para evitar respuestas inventadas.",
        ],
      },
      {
        number: "02",
        title: "Buscadores con IA y verificación de fuentes",
        summary:
          "Herramientas que responden enlazando artículos, páginas académicas y documentos reales en línea.",
        keyPoints: [
          "Cómo revisar la fuente primaria antes de citar un dato en un trabajo.",
          "Comparación de consultas rápidas frente a revisión bibliográfica.",
        ],
      },
      {
        number: "03",
        title: "IA para imagen, audio y video",
        summary:
          "Panorama de generadores visuales, locución sintética y edición asistida para exposiciones escolares.",
        keyPoints: [
          "Diferencia entre generar una escena desde cero y editar material propio.",
          "Criterios básicos de resolución, formato y derechos de uso en entregas académicas.",
        ],
      },
      {
        number: "04",
        title: "Asistentes de programación y hojas de cálculo",
        summary:
          "Herramientas especializadas en escribir funciones, corregir errores de sintaxis y explicar código paso a paso.",
        keyPoints: [
          "Por qué un editor asistido entiende el proyecto completo mejor que un chat suelto.",
          "Matriz rápida de decisión según materia o entregable.",
        ],
      },
    ],
    tools: [
      {
        name: "ChatGPT / Claude",
        category: "Texto y análisis",
        bestFor: "Explicar temas complejos, resumir lecturas largas y estructurar guiones.",
      },
      {
        name: "Perplexity / Consensus",
        category: "Búsqueda con fuentes",
        bestFor: "Encontrar artículos reales, datos verificables y punto de partida documental.",
      },
      {
        name: "NotebookLM",
        category: "Estudio sobre apuntes",
        bestFor: "Trabajar únicamente sobre tus propios PDF, guías y notas de clase.",
      },
    ],
    resource: {
      title: "Matriz rápida: qué herramienta abrir según tu tarea",
      type: "Guía de decisión",
      description: "Copia esta referencia en tus apuntes para elegir herramienta antes de empezar.",
      content: `TAREA                          -> TIPO DE IA RECOMENDADA         -> VERIFICACIÓN OBLIGATORIA
1. Entender tema de tus apuntes -> NotebookLM / Chat con PDF     -> Contrastar con el temario oficial
2. Buscar datos o estudios      -> Perplexity / Consensus        -> Abrir la fuente original y año
3. Redactar o pulir un borrador -> Claude / ChatGPT              -> Revisar tono, citas y ortografía
4. Crear diagramas o portadas   -> Generador de imagen / Canva   -> Comprobar legibilidad de texto
5. Depurar código o fórmulas    -> Editor con IA / Chat técnico  -> Ejecutar pruebas reales con datos`,
    },
    relatedSlugs: ["creacion-de-prompts", "unir-ias-con-trabajos-y-aplicaciones"],
  },
  {
    slug: "creacion-de-prompts",
    title: "Creación de prompts",
    routeId: "ia-creacion",
    level: "Inicial",
    format: "Plantillas",
    readTime: "15 min",
    updatedAt: "Diciembre 2026",
    summary:
      "Estructura clara para dar instrucciones precisas y obtener respuestas útiles sin repetir intentos.",
    objective:
      "Pasar de peticiones ambiguas de una línea a instrucciones estructuradas con rol, contexto, formato de salida y restricciones claras.",
    featured: false,
    learningOutcomes: [
      "Aplicar la fórmula de cuatro bloques para cualquier prompt académico.",
      "Pedir explicaciones adaptadas a tu nivel (preparatoria o universidad).",
      "Corregir respuestas genéricas mediante iteración y ejemplos concretos.",
    ],
    units: [
      {
        number: "01",
        title: "Por qué fallan las instrucciones cortas",
        summary:
          "Análisis de peticiones ambiguas y cómo el modelo rellena los huecos con generalidades.",
        keyPoints: [
          "Qué información mínima necesita la IA sobre tu materia y objetivo.",
          "Cómo evitar respuestas extensas cuando solo necesitas una tabla o guía.",
        ],
      },
      {
        number: "02",
        title: "Estructura en cuatro bloques: Rol, Contexto, Tarea y Formato",
        summary:
          "Plantilla base aplicable a resúmenes, preparación de exámenes, redacción y análisis.",
        keyPoints: [
          "Definir el público objetivo y el nivel de profundidad.",
          "Fijar extensión, formato (lista, tabla, pasos) y criterios de exclusión.",
        ],
      },
      {
        number: "03",
        title: "Prompts con ejemplos (few-shot) y restricciones",
        summary:
          "Cómo mostrar un ejemplo real de lo que esperas para mantener consistencia en toda la salida.",
        keyPoints: [
          "Incluir un modelo de ficha o párrafo de referencia.",
          "Indicar explícitamente que señale si falta información en lugar de suponer.",
        ],
      },
      {
        number: "04",
        title: "Iteración guiada sin empezar de cero",
        summary:
          "Técnicas para ajustar tono, precisión o estructura sobre una respuesta ya generada.",
        keyPoints: [
          "Instrucciones de refinamiento corto.",
          "Cómo guardar tus propios prompts reutilizables por materia.",
        ],
      },
    ],
    tools: [
      {
        name: "Claude / ChatGPT",
        category: "Asistentes de texto",
        bestFor: "Probar plantillas de prompts largas con archivos adjuntos.",
      },
      {
        name: "Gemini",
        category: "Asistente multimodal",
        bestFor: "Combinar instrucciones de texto con documentos, imágenes o tablas.",
      },
    ],
    resource: {
      title: "Plantilla universal de prompt para estudio",
      type: "Plantilla copiable",
      description: "Sustituye los corchetes con tu tema y pégala en tu asistente de texto.",
      content: `Actúa como tutor de [materia, ej. Biología celular] para un estudiante de [preparatoria / universidad].

Contexto: Estoy preparando [un examen parcial / una exposición de 10 minutos] sobre [tema específico] usando el material adjunto.

Tarea:
1. Resume las 5 ideas centrales en lenguaje claro y sin relleno.
2. Da un ejemplo cotidiano para cada concepto difícil.
3. Formula 4 preguntas de repaso de opción múltiple con su respuesta explicada al final.

Restricciones:
- Usa solo la información del texto que te comparto; si falta un dato, indícalo.
- Entrega la respuesta en secciones con subtítulos cortos.`,
    },
    relatedSlugs: ["para-que-sirve-cada-ia", "estudios-para-examenes-y-memorizacion"],
  },
  {
    slug: "creacion-de-imagenes",
    title: "Creación de imágenes",
    routeId: "ia-creacion",
    level: "Inicial",
    format: "Guía",
    readTime: "14 min",
    updatedAt: "Diciembre 2026",
    summary:
      "Cómo describir estilo, encuadre e iluminación para obtener recursos visuales útiles en proyectos.",
    objective:
      "Generar ilustraciones, portadas, conceptos visuales y fondos limpios para presentaciones sin depender de resultados aleatorios.",
    featured: false,
    learningOutcomes: [
      "Construir descripciones visuales con sujeto, acción, estilo, iluminación y proporción.",
      "Mantener coherencia estética entre varias diapositivas o láminas de un proyecto.",
      "Saber cuándo conviene generar una imagen frente a usar gráficos vectoriales o fotografías reales.",
    ],
    units: [
      {
        number: "01",
        title: "Anatomía de un prompt visual efectivo",
        summary:
          "Orden recomendado de elementos para controlar lo que aparece en la escena.",
        keyPoints: [
          "Sujeto principal, entorno, estilo gráfico, paleta y relación de aspecto.",
          "Qué evitar cuando necesitas texto legible dentro de la imagen.",
        ],
      },
      {
        number: "02",
        title: "Estilos útiles para trabajos académicos",
        summary:
          "Diferencia entre ilustración editorial, fotografía documental, esquema isométrico y boceto técnico.",
        keyPoints: [
          "Cómo lograr fondos neutros para insertar texto encima en PowerPoint o Canva.",
          "Consistencia visual a lo largo de una presentación completa.",
        ],
      },
      {
        number: "03",
        title: "Edición por zonas, ampliación y corrección",
        summary:
          "Flujo práctico para ajustar detalles puntuales sin regenerar toda la composición.",
        keyPoints: [
          "Uso de imágenes de referencia y paletas cerradas.",
          "Corrección manual de etiquetas y diagramas antes de entregar.",
        ],
      },
      {
        number: "04",
        title: "Ética académica y atribución",
        summary:
          "Buenas prácticas sobre uso responsable en entregas escolares, portadas y proyectos creativos.",
        keyPoints: [
          "Cuándo declarar que una ilustración fue generada con IA.",
          "No sustituir gráficas científicas con datos reales por imágenes generadas.",
        ],
      },
    ],
    tools: [
      {
        name: "Ideogram / GPT Image",
        category: "Generación con texto",
        bestFor: "Portadas, carteles y composiciones que requieren tipografía limpia.",
      },
      {
        name: "Canva + herramientas visuales",
        category: "Maquetación",
        bestFor: "Combinar imágenes generadas con texto editable para presentaciones.",
      },
    ],
    resource: {
      title: "Fórmula de descripción visual para presentaciones",
      type: "Plantilla copiable",
      description: "Úsala en español o inglés manteniendo una estructura clara por bloques.",
      content: `Sujeto: [Persona, objeto o escena principal, ej. estudiante tomando notas en escritorio de madera]
Estilo: [Ilustración editorial plana / fotografía documental luminosa / esquema minimalista]
Composición: [Plano medio, espacio libre a la derecha para colocar título]
Paleta y luz: [Luz natural suave de mañana, tonos neutros azul pizarra y crema]
Formato: [16:9 horizontal para diapositiva]
Evitar: [Texto superpuesto, marcos recargados, colores neón]`,
    },
    relatedSlugs: ["creacion-de-prompts", "creacion-de-videos"],
  },
  {
    slug: "creacion-de-videos",
    title: "Creación de videos",
    routeId: "ia-creacion",
    level: "Intermedio",
    format: "Flujos",
    readTime: "16 min",
    updatedAt: "Diciembre 2026",
    summary:
      "Proceso ordenado para pasar de un guion escolar a un video claro con apoyo visual y subtítulos.",
    objective:
      "Producir videos explicativos, resúmenes audiovisuales o entregas escolares cuidando guion, ritmo, audio comprensible y edición rápida.",
    featured: false,
    learningOutcomes: [
      "Escribir un guion breve estructurado por segundos antes de abrir cualquier editor.",
      "Combinar grabación de pantalla o cámara propia con apoyo visual asistido por IA.",
      "Generar subtítulos limpios y mejorar audio sin herramientas costosas.",
    ],
    units: [
      {
        number: "01",
        title: "Guion técnico antes que efectos visuales",
        summary:
          "Cómo redactar un guion de 60 a 180 segundos con gancho, desarrollo en puntos y cierre.",
        keyPoints: [
          "Regla aproximada de 130 palabras por minuto para locución clara.",
          "Tabla simple de dos columnas: lo que se escucha y lo que se ve.",
        ],
      },
      {
        number: "02",
        title: "Audio, voz y limpieza de ruido",
        summary:
          "Opciones para grabar tu propia voz con mejor claridad o usar locución sintética cuando la entrega lo permite.",
        keyPoints: [
          "Limpieza automática de eco y pausas largas.",
          "Ajuste de ritmo para que no suene robótico.",
        ],
      },
      {
        number: "03",
        title: "Escenas visuales, B-roll y clips cortos",
        summary:
          "Cómo intercalar diapositivas, grabaciones reales y clips generados para sostener la atención.",
        keyPoints: [
          "Mantener un mismo estilo visual durante todo el video.",
          "Uso moderado de clips generados solo donde aportan contexto.",
        ],
      },
      {
        number: "04",
        title: "Edición por texto y subtítulos revisados",
        summary:
          "Edición rápida a partir de la transcripción y revisión manual de nombres técnicos.",
        keyPoints: [
          "Exportación correcta para presentaciones (1080p horizontal) o formato corto vertical.",
          "Lista de control final de volumen y ortografía en pantalla.",
        ],
      },
    ],
    tools: [
      {
        name: "CapCut / DaVinci Resolve",
        category: "Edición y subtítulos",
        bestFor: "Montar escenas, añadir subtítulos automáticos y exportar sin pérdida.",
      },
      {
        name: "Descript / Adobe Podcast Enhance",
        category: "Audio y edición por texto",
        bestFor: "Limpiar audio grabado en casa y recortar muletillas rápidamente.",
      },
    ],
    resource: {
      title: "Plantilla de guion audiovisual en dos columnas",
      type: "Plantilla copiable",
      description: "Prepara cada entrega de video completando estas cuatro filas antes de editar.",
      content: `BLOQUE          | DURACIÓN | AUDIO (LO QUE SE DICE)                | VISUAL (LO QUE SE MUESTRA)
1. Apertura     | 0:00-0:15| Problema o pregunta central del tema  | Título limpio + imagen de contexto
2. Desarrollo A | 0:15-0:45| Primera idea + ejemplo concreto       | Esquema o grabación de pantalla
3. Desarrollo B | 0:45-1:15| Segunda idea + dato verificado        | Gráfica simple con fuente visible
4. Cierre       | 1:15-1:30| Conclusión directa en una oración     | Resumen de 3 puntos en pantalla`,
    },
    relatedSlugs: ["creacion-de-imagenes", "planeacion-de-clases"],
  },
  {
    slug: "programacion",
    title: "Programación",
    routeId: "ia-creacion",
    level: "Inicial",
    format: "Ejercicios",
    readTime: "18 min",
    updatedAt: "Diciembre 2026",
    summary:
      "Bases de lógica, lectura de errores y uso correcto de asistentes de código para aprender sin copiar a ciegas.",
    objective:
      "Desarrollar criterio para entender qué hace un programa, diagnosticar fallos paso a paso y aprovechar la IA como tutor técnico.",
    featured: false,
    learningOutcomes: [
      "Descomponer un problema en entradas, proceso y salida antes de escribir código.",
      "Leer mensajes de error y trazar valores de variables para corregir fallos.",
      "Usar asistentes de programación para explicar código y generar casos de prueba sin perder dominio propio.",
    ],
    units: [
      {
        number: "01",
        title: "Pensamiento algorítmico antes de la sintaxis",
        summary:
          "Cómo plantear pasos ordenados, condiciones y ciclos en lenguaje natural antes de elegir Python o JavaScript.",
        keyPoints: [
          "Definir casos normales y casos límite desde el inicio.",
          "Dividir tareas grandes en funciones pequeñas de una sola responsabilidad.",
        ],
      },
      {
        number: "02",
        title: "Depuración: leer errores sin adivinar",
        summary:
          "Guía práctica para ubicar archivo, línea, tipo de error y causa raíz.",
        keyPoints: [
          "Cómo formular una buena consulta técnica incluyendo el error completo y lo que esperabas.",
          "Pruebas manuales rápidas con entradas pequeñas.",
        ],
      },
      {
        number: "03",
        title: "Cómo estudiar código con apoyo de IA",
        summary:
          "Prompts didácticos: pedir explicación línea por línea y pistas graduales en lugar de la solución final.",
        keyPoints: [
          "Regla de verificación: nunca entregar código que no puedas explicar con tus palabras.",
          "Solicitar casos de prueba para comprobar bordes y datos inválidos.",
        ],
      },
      {
        number: "04",
        title: "Mini proyecto integrador",
        summary:
          "Construcción de una pequeña utilidad de consola (por ejemplo, calculadora de promedios ponderados).",
        keyPoints: [
          "Validación de entradas del usuario.",
          "Orden básico de archivos y comentarios útiles.",
        ],
      },
    ],
    tools: [
      {
        name: "VS Code",
        category: "Editor de código",
        bestFor: "Escribir, ejecutar y depurar proyectos en Python, JavaScript o web.",
      },
      {
        name: "Python / Node.js",
        category: "Entornos iniciales",
        bestFor: "Practicar lógica, automatizaciones cortas y tareas escolares.",
      },
    ],
    resource: {
      title: "Prompt tutor para aprender sin que la IA resuelva toda la tarea",
      type: "Plantilla copiable",
      description: "Úsalo cuando te atores en un ejercicio y quieras entender el porqué del error.",
      content: `Estoy resolviendo este ejercicio en [lenguaje, ej. Python]:
[Pega el enunciado]

Este es mi código actual:
[Pega tu intento]

Y este es el error o resultado inesperado que obtengo:
[Pega el error]

No me des el código completo resuelto todavía.
1. Señala en qué línea o concepto está el fallo.
2. Explícame por qué ocurre con un ejemplo corto.
3. Dame una pista para que yo corrija el código por mi cuenta.`,
    },
    relatedSlugs: ["unir-ias-con-trabajos-y-aplicaciones", "para-que-sirve-cada-ia"],
  },
  {
    slug: "unir-ias-con-trabajos-y-aplicaciones",
    title: "Cómo unir las IAs con trabajos y aplicaciones para agilizar procesos",
    routeId: "ia-creacion",
    level: "Intermedio",
    format: "Flujos",
    readTime: "16 min",
    updatedAt: "Diciembre 2026",
    summary:
      "Flujos paso a paso para conectar asistentes de IA con documentos, hojas de cálculo y recordatorios.",
    objective:
      "Conectar asistentes de IA con documentos, hojas de cálculo y gestores de tareas para automatizar pasos repetitivos manteniendo control humano sobre el resultado.",
    featured: false,
    learningOutcomes: [
      "Identificar qué parte de un proceso conviene automatizar y cuál requiere revisión humana.",
      "Preparar entradas estructuradas desde Word o Excel hacia una IA y devolver tablas limpias.",
      "Conectar formularios, notas y calendarios con flujos simples sin programar desde cero.",
    ],
    units: [
      {
        number: "01",
        title: "Mapeo de tareas repetitivas en entregas y proyectos",
        summary:
          "Cómo detectar pasos mecánicos (ordenar notas, formatear tablas, extraer fechas) frente a tareas de criterio.",
        keyPoints: [
          "Diagrama simple de entrada, transformación y salida.",
          "Nunca automatizar sin revisar datos, cifras ni citas.",
        ],
      },
      {
        number: "02",
        title: "Flujos entre documentos, hojas de cálculo y asistentes de texto",
        summary:
          "Cómo exportar notas en texto estructurado, pedir salida en CSV o tabla y pegarla en Excel o Google Sheets.",
        keyPoints: [
          "Uso de formatos limpios (Markdown y CSV) como puente universal entre apps.",
          "Integración directa dentro de suites como Google Workspace y Microsoft 365.",
        ],
      },
      {
        number: "03",
        title: "Conexión entre recordatorios, fechas límite y resúmenes automáticos",
        summary:
          "Automatizaciones ligeras con herramientas visuales cuando entra un correo, un formulario o una fecha de examen.",
        keyPoints: [
          "Flujos básicos con disparador y acción (sin código).",
          "Convertir temarios o minutas de equipo en listas de tareas con responsable y fecha.",
        ],
      },
      {
        number: "04",
        title: "Control de calidad y verificación antes de entregar",
        summary:
          "Lista de revisión rápida para evitar errores propagados por automatizaciones.",
        keyPoints: [
          "Comprobar fechas, cálculos numéricos y fuentes citadas.",
          "Guardar versiones de respaldo antes de sobrescribir archivos.",
        ],
      },
    ],
    tools: [
      {
        name: "Make / Zapier",
        category: "Automatización visual",
        bestFor: "Conectar formularios, hojas de cálculo, correo y calendarios sin programar.",
      },
      {
        name: "Google Workspace / Microsoft 365",
        category: "Documentos y hojas",
        bestFor: "Centralizar tablas, reportes y listas de seguimiento en equipo.",
      },
    ],
    resource: {
      title: "Flujo en 4 pasos: de apuntes desordenados a plan semanal ejecutable",
      type: "Flujo práctico",
      description: "Aplica esta secuencia después de clase para generar resumen, tareas y repaso.",
      content: `PASO 1 (Captura): Reúne tus notas de clase o audio transcrito en un archivo de texto plano.
PASO 2 (Transformación con IA): Pide 3 salidas separadas:
  a) Resumen en 5 puntos clave.
  b) Tabla CSV con columnas: Tarea, Fecha límite, Prioridad.
  c) 8 preguntas de autoevaluación para repasar en 48 horas.
PASO 3 (Destino en tus apps):
  - Pega la tabla CSV en Excel o tu gestor de tareas (Notion, Todoist o Google Tasks).
  - Programa los bloques de repaso en tu calendario.
PASO 4 (Revisión humana): Verifica que las fechas coincidan con el programa del profesor.`,
    },
    relatedSlugs: ["para-que-sirve-cada-ia", "organizacion-y-recordatorios"],
  },

  // ===========================================================================
  // RUTA 2: ESTUDIO, ACADEMIA Y DOCENCIA (6 MÓDULOS)
  // ===========================================================================
  {
    slug: "estudios-para-examenes-y-memorizacion",
    title: "Estudios para exámenes y memorización",
    routeId: "estudio-academia",
    level: "Inicial",
    format: "Ejercicios",
    readTime: "14 min",
    updatedAt: "Diciembre 2026",
    summary:
      "Técnicas basadas en evidencia para retener conceptos a largo plazo y llegar con seguridad al examen.",
    objective:
      "Sustituir la relectura pasiva de última hora por recuerdo activo, repetición espaciada y simulacros cronometrados.",
    featured: true,
    learningOutcomes: [
      "Aplicar recuerdo activo con tarjetas de pregunta-respuesta bien formuladas.",
      "Organizar repasos en intervalos crecientes días antes del examen.",
      "Detectar lagunas reales mediante autoevaluaciones sin ver los apuntes.",
    ],
    units: [
      {
        number: "01",
        title: "Por qué releer da falsa sensación de dominio",
        summary:
          "Diferencia entre reconocer un texto en el cuaderno y poder explicarlo desde cero en una hoja en blanco.",
        keyPoints: [
          "Técnica de la hoja en blanco (brain dump) en 10 minutos.",
          "Cómo identificar qué temas solo te suenan y cuáles dominas.",
        ],
      },
      {
        number: "02",
        title: "Recuerdo activo y tarjetas bien diseñadas",
        summary:
          "Reglas para escribir preguntas concretas en lugar de copiar párrafos enteros en tarjetas.",
        keyPoints: [
          "Una idea por tarjeta; incluir por qué y contraste entre conceptos parecidos.",
          "Uso de mnemotecnias visuales para listas largas o secuencias.",
        ],
      },
      {
        number: "03",
        title: "Repetición espaciada en una semana de parciales",
        summary:
          "Calendario simple de repaso (Día 1, Día 3, Día 6 y víspera) sin desvelarse.",
        keyPoints: [
          "Alternar materias en bloques cortos (práctica intercalada).",
          "Qué repasar la noche anterior y qué dejar cerrado.",
        ],
      },
      {
        number: "04",
        title: "Simulacros de examen y manejo del tiempo",
        summary:
          "Cómo practicar con temporizador y corregir errores por tipo (concepto, lectura o prisa).",
        keyPoints: [
          "Registro de errores frecuentes para no repetirlos.",
          "Estrategia de primera y segunda vuelta durante la prueba.",
        ],
      },
    ],
    tools: [
      {
        name: "Anki / RemNote",
        category: "Repetición espaciada",
        bestFor: "Memorizar vocabulario, fórmulas, anatomía, fechas y definiciones.",
      },
      {
        name: "Cuaderno método Cornell",
        category: "Apuntes activos",
        bestFor: "Transformar notas de clase en preguntas de repaso en la columna izquierda.",
      },
    ],
    resource: {
      title: "Calendario de repaso en 7 días antes de un examen",
      type: "Guía práctica",
      description: "Distribuye tus sesiones para llegar al examen sin saturar la última noche.",
      content: `DÍA 1: Lectura activa + crear tarjetas o preguntas del Tema 1 y 2.
DÍA 2: Repaso rápido Tema 1-2 (sin ver apuntes) + crear preguntas Tema 3 y 4.
DÍA 3: Práctica mixta de todos los temas + marcar errores en lista roja.
DÍA 4: Estudio enfocado solo en la lista roja + ejercicios de aplicación.
DÍA 5: Simulacro completo con temporizador (condiciones reales de examen).
DÍA 6: Corrección del simulacro + repaso ligero de tarjetas difíciles.
DÍA 7 (víspera): Repaso de 30 min de esquema general y descanso completo.`,
    },
    relatedSlugs: ["estudio-independiente", "organizacion-del-tiempo"],
  },
  {
    slug: "estudio-independiente",
    title: "Estudio independiente",
    routeId: "estudio-academia",
    level: "Inicial",
    format: "Guía",
    readTime: "13 min",
    updatedAt: "Diciembre 2026",
    summary:
      "Método para aprender cualquier habilidad o materia por tu cuenta sin perderte entre recursos.",
    objective:
      "Diseñar un plan autodidacta realista con metas medibles, fuentes seleccionadas y verificación periódica de avance.",
    featured: false,
    learningOutcomes: [
      "Definir un alcance claro antes de acumular cursos o libros sin terminar.",
      "Equilibrar teoría mínima (30%) con práctica aplicada (70%).",
      "Evaluar tu comprensión explicando conceptos con palabras propias (técnica Feynman).",
    ],
    units: [
      {
        number: "01",
        title: "Elegir objetivo y acotar el temario",
        summary:
          "Cómo definir qué quieres lograr en cuatro semanas y qué temas dejar fuera por ahora.",
        keyPoints: [
          "Evitar el síndrome de colección de cursos y marcadores.",
          "Seleccionar una fuente principal y una secundaria de consulta.",
        ],
      },
      {
        number: "02",
        title: "Estructura semanal sostenible",
        summary:
          "Cómo fijar sesiones cortas y constantes según tu horario real de escuela o trabajo.",
        keyPoints: [
          "Definir un horario fijo y un lugar libre de distracciones.",
          "Registrar minutos reales enfocados y no solo horas sentado.",
        ],
      },
      {
        number: "03",
        title: "Aprender haciendo y técnica Feynman",
        summary:
          "Pasar del consumo pasivo de videos a ejercicios propios y explicaciones sencillas.",
        keyPoints: [
          "Escribir un resumen de media página como si se lo explicaras a un compañero.",
          "Detectar puntos confusos y volver exactamente a esa parte del material.",
        ],
      },
      {
        number: "04",
        title: "Cierre de ciclo con un entregable tangible",
        summary:
          "Consolidar lo aprendido creando un resumen maestro, proyecto pequeño o guía propia.",
        keyPoints: [
          "Revisión mensual del avance y ajuste de la siguiente meta.",
          "Documentar lo aprendido para reutilizarlo después.",
        ],
      },
    ],
    tools: [
      {
        name: "Notion / Obsidian / Cuaderno físico",
        category: "Bitácora de aprendizaje",
        bestFor: "Guardar temario, notas propias y registro de proyectos terminados.",
      },
    ],
    resource: {
      title: "Ficha de arranque para proyecto autodidacta de 4 semanas",
      type: "Plantilla copiable",
      description: "Complétala antes de empezar a estudiar un tema nuevo por tu cuenta.",
      content: `TEMA A DOMINAR: [Ej. Fundamentos de estadística descriptiva]
ENTREGABLE FINAL EN 4 SEMANAS: [Ej. Analizar una tabla real y presentar 3 gráficas]
FUENTE PRINCIPAL (1): [Libro, curso o documentación oficial]
HORARIO FIJO: [Ej. Lunes, miércoles y viernes de 18:00 a 18:50]
REGISTRO SEMANAL:
- Semana 1: Conceptos base + 5 ejercicios resueltos.
- Semana 2: Casos intermedios + nota resumen en mis palabras.
- Semana 3: Borrador del entregable final.
- Semana 4: Revisión de fallos + versión terminada.`,
    },
    relatedSlugs: ["estudios-para-examenes-y-memorizacion", "investigacion-cientifica"],
  },
  {
    slug: "investigacion-cientifica",
    title: "Investigación científica",
    routeId: "estudio-academia",
    level: "Intermedio",
    format: "Guía",
    readTime: "18 min",
    updatedAt: "Diciembre 2026",
    summary:
      "Pasos claros para plantear preguntas, buscar artículos confiables, evaluar evidencia y citar correctamente.",
    objective:
      "Realizar trabajos académicos, ensayos y proyectos de investigación con rigor metodológico, fuentes verificables y citas sin plagio.",
    featured: false,
    learningOutcomes: [
      "Delimitar una pregunta de investigación viable en tiempo y alcance.",
      "Buscar literatura en bases académicas usando operadores lógicos.",
      "Evaluar la calidad de una fuente y organizar referencias en formato APA o IEEE.",
    ],
    units: [
      {
        number: "01",
        title: "De tema general a pregunta investigable",
        summary:
          "Cómo acotar población, variables y contexto temporal para que el trabajo sea manejable.",
        keyPoints: [
          "Diferencia entre opinión, ensayo descriptivo e hipótesis verificable.",
          "Revisión exploratoria rápida antes de fijar el título definitivo.",
        ],
      },
      {
        number: "02",
        title: "Búsqueda en bases académicas confiables",
        summary:
          "Uso efectivo de Google Scholar, SciELO, Redalyc, PubMed y repositorios universitarios.",
        keyPoints: [
          "Operadores booleanos (AND, OR, comillas) y filtros por año.",
          "Cómo identificar revistas arbitradas frente a blogs sin revisión.",
        ],
      },
      {
        number: "03",
        title: "Lectura crítica de artículos científicos",
        summary:
          "Orden práctico para leer un paper sin atascarse: resumen, figuras, metodología, resultados y limitaciones.",
        keyPoints: [
          "Distinguir tamaño de muestra, correlación frente a causalidad y posibles sesgos.",
          "Matriz de síntesis para comparar 5 a 10 artículos en una sola tabla.",
        ],
      },
      {
        number: "04",
        title: "Redacción, parafraseo honesto y gestores de citas",
        summary:
          "Integrar citas directas y paráfrasis con atribución clara mediante gestores bibliográficos.",
        keyPoints: [
          "Por qué nunca copiar referencias generadas por IA sin verificar DOI o URL.",
          "Flujo básico con Zotero para generar bibliografía automática.",
        ],
      },
    ],
    tools: [
      {
        name: "Zotero",
        category: "Gestor bibliográfico",
        bestFor: "Guardar PDFs, extraer metadatos y generar citas APA/IEEE en Word o Google Docs.",
      },
      {
        name: "Google Scholar / SciELO / Redalyc",
        category: "Bases académicas",
        bestFor: "Localizar artículos revisados por pares en español e inglés.",
      },
    ],
    resource: {
      title: "Matriz de análisis para comparar fuentes científicas",
      type: "Plantilla copiable",
      description: "Organiza tus lecturas en una tabla antes de redactar el marco teórico.",
      content: `AUTOR Y AÑO | PREGUNTA / OBJETIVO | METODOLOGÍA / MUESTRA | HALLAZGO PRINCIPAL | LIMITACIÓN O SESGO
[Apellido, 2024] | [Qué evaluó] | [Tipo de estudio, n=] | [Resultado clave] | [Qué no cubrió]`,
    },
    relatedSlugs: ["ortografia", "para-que-sirve-cada-ia"],
  },
  {
    slug: "idiomas",
    title: "Idiomas",
    routeId: "estudio-academia",
    level: "Inicial",
    format: "Guía",
    readTime: "14 min",
    updatedAt: "Diciembre 2026",
    summary:
      "Rutina diaria realista para mejorar comprensión, vocabulario útil y soltura al hablar y escribir.",
    objective:
      "Construir un hábito diario de 20 a 30 minutos combinando exposición comprensible, vocabulario en contexto y práctica guiada.",
    featured: false,
    learningOutcomes: [
      "Aprender vocabulario dentro de frases reales en lugar de listas aisladas.",
      "Practicar escucha y pronunciación con técnicas de imitación (shadowing).",
      "Usar asistentes de conversación para simular situaciones cotidianas y corregir errores.",
    ],
    units: [
      {
        number: "01",
        title: "Input comprensible y vocabulario de alta frecuencia",
        summary:
          "Cómo elegir lecturas, audios o videos ligeramente por encima de tu nivel actual.",
        keyPoints: [
          "Priorizar las palabras y conectores más usados en conversación real.",
          "Guardar frases completas en tarjetas de repaso.",
        ],
      },
      {
        number: "02",
        title: "Escucha activa y técnica de shadowing",
        summary:
          "Repetir en voz alta el ritmo y entonación de audios cortos para mejorar fluidez oral.",
        keyPoints: [
          "Trabajar fragmentos de 30 a 60 segundos con transcripción.",
          "Grabarte una vez por semana para medir mejora real.",
        ],
      },
      {
        number: "03",
        title: "Escritura breve y conversación asistida",
        summary:
          "Cómo practicar diálogos por escrito o voz pidiendo correcciones amables y específicas.",
        keyPoints: [
          "Diarios de 5 líneas al día sobre tu rutina o estudios.",
          "Pedir explicación de por qué suena más natural otra expresión.",
        ],
      },
      {
        number: "04",
        title: "Rutina semanal equilibrada",
        summary:
          "Distribución sencilla de días de escucha, lectura, gramática aplicada y conversación.",
        keyPoints: [
          "Mantener constancia en días ocupados con un bloque mínimo de 10 minutos.",
        ],
      },
    ],
    tools: [
      {
        name: "Anki / Reverso Context",
        category: "Vocabulario en contexto",
        bestFor: "Repasar frases reales y escuchar ejemplos de pronunciación.",
      },
      {
        name: "Asistente de texto con modo voz",
        category: "Práctica de diálogo",
        bestFor: "Simular entrevistas, viajes o charlas cotidianas con corrección inmediata.",
      },
    ],
    resource: {
      title: "Prompt para practicar conversación y recibir corrección clara",
      type: "Plantilla copiable",
      description: "Pégalo para practicar 10 minutos en el idioma que estás estudiando.",
      content: `Quiero practicar [idioma, ej. inglés] en nivel [A2 / B1 / B2].
Simula que somos [situación, ej. compañeros preparando una presentación / entrevista de prácticas].
Reglas:
1. Escribe turnos cortos (2 o 3 oraciones máximo).
2. Al final de cada respuesta mía, si cometí algún error importante, corrígelo brevemente en una sección aparte llamada "Ajuste rápido" y luego continúa la conversación.`,
    },
    relatedSlugs: ["ortografia", "estudios-para-examenes-y-memorizacion"],
  },
  {
    slug: "ortografia",
    title: "Ortografía",
    routeId: "estudio-academia",
    level: "Inicial",
    format: "Ejercicios",
    readTime: "12 min",
    updatedAt: "Diciembre 2026",
    summary:
      "Reglas clave de acentuación, puntuación y redacción limpia para entregar textos sin fallos comunes.",
    objective:
      "Dominar los puntos donde se concentra la mayoría de errores en ensayos, correos a profesores y reportes escolares.",
    featured: false,
    learningOutcomes: [
      "Aplicar sin dudas la acentuación general, los hiatos y la tilde diacrítica.",
      "Evitar comas entre sujeto y verbo y puntuar correctamente incisos y conectores.",
      "Revisar un documento en tres pasadas antes de enviarlo o imprimirlo.",
    ],
    units: [
      {
        number: "01",
        title: "Acentuación práctica y tildes que cambian sentido",
        summary:
          "Repaso directo de agudas, graves, esdrújulas, diptongos, hiatos y pares frecuentes.",
        keyPoints: [
          "Diferencias reales: él/el, tú/tu, sí/si, aún/aun, porqué/porque/por qué.",
          "Por qué palabras como guion, solo o este ya no llevan tilde diacrítica obligatoria.",
        ],
      },
      {
        number: "02",
        title: "Puntuación que da claridad al argumento",
        summary:
          "Uso preciso de coma, punto y coma, dos puntos y punto y seguido.",
        keyPoints: [
          "Regla esencial: nunca separar el sujeto del verbo con una sola coma.",
          "Puntuación de conectores (sin embargo, por lo tanto, además).",
        ],
      },
      {
        number: "03",
        title: "Confusiones frecuentes en español escrito",
        summary:
          "Pares problemáticos en textos académicos y correos formales.",
        keyPoints: [
          "Haber / a ver, hecho / echo, haya / halla / allá, sino / si no.",
          "Uso correcto de mayúsculas en materias, días, meses y cargos.",
        ],
      },
      {
        number: "04",
        title: "Método de revisión en voz alta antes de entregar",
        summary:
          "Cómo detectar repeticiones, oraciones eternas y errores de dedo en cinco minutos.",
        keyPoints: [
          "Leer el texto en voz alta o usar lectura en voz del procesador.",
          "Verificar concordancia de género y número en párrafos editados.",
        ],
      },
    ],
    tools: [
      {
        name: "Diccionario Panhispánico de Dudas (DPD) / RAE",
        category: "Consulta oficial",
        bestFor: "Resolver dudas puntuales de uso, grafía, concordancia y puntuación.",
      },
      {
        name: "LanguageTool",
        category: "Corrector de estilo",
        bestFor: "Detectar errores tipográficos, concordancias y repeticiones en borradores.",
      },
    ],
    resource: {
      title: "Lista de revisión ortográfica en 5 minutos antes de entregar",
      type: "Lista de verificación",
      description: "Recorre estos cinco puntos antes de subir cualquier ensayo o correo formal.",
      content: `1. Tildes clave revisadas: qué/que, cómo/como, cuándo/cuando, él/el, más/mas, sí/si.
2. Ninguna coma solitaria separando al sujeto de su verbo principal.
3. Minúsculas en días de la semana, meses, estaciones y nombres de materias genéricas.
4. Concordancia verificada en frases largas (sujeto singular -> verbo singular).
5. Lectura rápida en voz alta para cortar oraciones de más de cuatro líneas.`,
    },
    relatedSlugs: ["investigacion-cientifica", "programa-de-office"],
  },
  {
    slug: "planeacion-de-clases",
    title: "Planeación de clases",
    routeId: "estudio-academia",
    level: "Intermedio",
    format: "Plantillas",
    readTime: "15 min",
    updatedAt: "Diciembre 2026",
    summary:
      "Estructura práctica para diseñar sesiones, asesorías o clases con objetivos medibles y tiempos reales.",
    objective:
      "Preparar sesiones de enseñanza ordenadas (útiles para docentes, ayudantes de cátedra o estudiantes que dan tutorías) con actividades y evaluación claras.",
    featured: false,
    learningOutcomes: [
      "Redactar objetivos observables de aprendizaje para una sesión de 50 o 90 minutos.",
      "Distribuir tiempos entre activación inicial, explicación, práctica guiada y cierre.",
      "Diseñar listas de cotejo o rúbricas sencillas alineadas al objetivo.",
    ],
    units: [
      {
        number: "01",
        title: "Diseño inverso: empezar por lo que el alumno debe lograr",
        summary:
          "Definir primero la evidencia de aprendizaje antes de elegir diapositivas o lecturas.",
        keyPoints: [
          "Uso de verbos claros (explicar, resolver, comparar, construir) en lugar de objetivos vagos.",
          "Ajustar alcance realista a la duración real de la clase.",
        ],
      },
      {
        number: "02",
        title: "Secuencia didáctica por bloques de tiempo",
        summary:
          "Cómo dividir una sesión en apertura, desarrollo activo, práctica y verificación de cierre.",
        keyPoints: [
          "Los primeros 5 minutos: pregunta detonadora o repaso de la sesión previa.",
          "Alternar exposición breve con ejercicios cortos cada 15 minutos.",
        ],
      },
      {
        number: "03",
        title: "Materiales y adaptaciones con apoyo de IA",
        summary:
          "Generar ejemplos adicionales, casos graduados por dificultad y preguntas de diagnóstico.",
        keyPoints: [
          "Mantener siempre la curaduría docente sobre rigor y nivel del grupo.",
          "Preparar un plan B si una actividad toma más tiempo del previsto.",
        ],
      },
      {
        number: "04",
        title: "Evaluación formativa y cierre de sesión",
        summary:
          "Tickets de salida de 3 minutos para saber qué quedó claro y qué reforzar la siguiente clase.",
        keyPoints: [
          "Rúbricas simples de 3 niveles para calificar más rápido y con transparencia.",
        ],
      },
    ],
    tools: [
      {
        name: "Word / Google Docs",
        category: "Guía de sesión",
        bestFor: "Archivar cartas descriptivas, secuencias y rúbricas reutilizables.",
      },
      {
        name: "Asistente de texto + rúbricas",
        category: "Preparación de ejercicios",
        bestFor: "Crear variantes de problemas y ejemplos contextualizados al grupo.",
      },
    ],
    resource: {
      title: "Plantilla de plan de clase de 60 minutos",
      type: "Plantilla copiable",
      description: "Estructura lista para preparar una clase, taller o asesoría entre pares.",
      content: `MATERIA / TEMA:
OBJETIVO DE LA SESIÓN: Al terminar, el estudiante será capaz de [acción medible].

1. APERTURA (0:00 - 0:08): Pregunta inicial o caso breve para conectar con la clase anterior.
2. EXPLICACIÓN CENTRAL (0:08 - 0:25): Dos o tres conceptos clave con ejemplo resuelto paso a paso.
3. PRÁCTICA GUIADA (0:25 - 0:48): Ejercicio en parejas o individual con retroalimentación directa.
4. CIERRE Y VERIFICACIÓN (0:48 - 0:60): Resumen de 3 puntos + 2 preguntas rápidas de salida.

MATERIALES NECESARIOS:
CRITERIO DE EVALUACIÓN:`,
    },
    relatedSlugs: ["creacion-de-videos", "organizacion-del-tiempo"],
  },

  // ===========================================================================
  // RUTA 3: PRODUCTIVIDAD Y HERRAMIENTAS (3 MÓDULOS)
  // ===========================================================================
  {
    slug: "organizacion-del-tiempo",
    title: "Organización del tiempo",
    routeId: "productividad-herramientas",
    level: "Inicial",
    format: "Plantillas",
    readTime: "12 min",
    updatedAt: "Diciembre 2026",
    summary:
      "Sistema semanal de bloques para equilibrar clases, estudio, descansos y tiempo personal sin agotarte.",
    objective:
      "Pasar de listas interminables de pendientes a una agenda semanal realista que protege bloques de estudio profundo y descanso.",
    featured: true,
    learningOutcomes: [
      "Calcular tus horas reales disponibles descontando clases, traslados y sueño.",
      "Aplicar bloques de tiempo (time blocking) y pausas medidas para tareas difíciles.",
      "Hacer una revisión semanal de 15 minutos cada domingo para ajustar la semana.",
    ],
    units: [
      {
        number: "01",
        title: "Auditoría realista de tu semana",
        summary:
          "Antes de planear, medir cuántas horas libres reales quedan entre clases, traslados y comidas.",
        keyPoints: [
          "Dejar margen de colchón para imprevistos en lugar de llenar cada hora.",
          "Ubicar tus horas de mayor energía mental para las materias exigentes.",
        ],
      },
      {
        number: "02",
        title: "Bloques de tiempo y sesiones enfocadas",
        summary:
          "Asignar en el calendario cuándo se hace cada tarea en lugar de esperar a tener ganas.",
        keyPoints: [
          "Sesiones de 45 minutos de foco + 10 minutos de pausa real sin pantallas.",
          "Agrupar tareas pequeñas administrativas (correos, trámites) en un solo bloque.",
        ],
      },
      {
        number: "03",
        title: "Priorización cuando todo parece urgente",
        summary:
          "Criterio rápido para elegir las 2 o 3 prioridades reales del día.",
        keyPoints: [
          "Distinguir entregas con peso real en calificación frente a detalles estéticos tempranos.",
          "Regla de los 2 minutos para acciones inmediatas.",
        ],
      },
      {
        number: "04",
        title: "Revisión semanal de 15 minutos",
        summary:
          "Hábito breve de cierre de semana para vaciar pendientes y preparar la siguiente.",
        keyPoints: [
          "Revisar fechas de la próxima semana y ajustar bloques sin culpa.",
        ],
      },
    ],
    tools: [
      {
        name: "Google Calendar / Outlook Calendar",
        category: "Agenda por bloques",
        bestFor: "Visualizar clases fijas, bloques de estudio y descansos en una sola vista.",
      },
    ],
    resource: {
      title: "Ritual de planeación semanal en 15 minutos",
      type: "Guía práctica",
      description: "Ejecuta estos cuatro pasos cada domingo por la tarde.",
      content: `1. VACIAR (3 min): Anota todas las tareas, exámenes y lecturas de los próximos 10 días.
2. ELEGIR (3 min): Marca las 3 entregas más importantes de la semana.
3. BLOQUEAR (6 min): Asigna en tu calendario al menos 4 bloques de 50 min para esas entregas.
4. RESERVAR DESCANSO (3 min): Protege horas de sueño, comida y un espacio libre sin culpa.`,
    },
    relatedSlugs: ["organizacion-y-recordatorios", "estudio-independiente"],
  },
  {
    slug: "organizacion-y-recordatorios",
    title: "Organización y recordatorios de tareas, trabajo, proyectos y fechas",
    routeId: "productividad-herramientas",
    level: "Inicial",
    format: "Flujos",
    readTime: "13 min",
    updatedAt: "Diciembre 2026",
    summary:
      "Sistema único para capturar pendientes, dividir proyectos grandes y no olvidar fechas límite.",
    objective:
      "Centralizar tareas escolares, trabajos en equipo y fechas de entrega en un flujo confiable con recordatorios oportunos.",
    featured: false,
    learningOutcomes: [
      "Separar una bandeja de captura rápida de tu lista diaria ejecutable.",
      "Dividir proyectos largos en pasos pequeños con fechas intermedias reales.",
      "Configurar recordatorios anticipados (7 días, 48 horas y día previo) sin ruido excesivo.",
    ],
    units: [
      {
        number: "01",
        title: "Una sola bandeja de captura confiable",
        summary:
          "Por qué tener tareas repartidas en notas de voz, WhatsApp y papeles sueltos genera olvidos.",
        keyPoints: [
          "Elegir un único lugar de captura accesible desde el teléfono y la computadora.",
          "Vaciar la bandeja una vez al día asignando fecha o proyecto.",
        ],
      },
      {
        number: "02",
        title: "Desglose de proyectos y trabajos en equipo",
        summary:
          "Convertir 'Hacer proyecto final' en pasos claros con responsable y fecha interna.",
        keyPoints: [
          "Fijar la fecha interna de revisión 48 horas antes de la entrega oficial.",
          "Tablero simple de tres columnas: Por hacer, En curso, Listo.",
        ],
      },
      {
        number: "03",
        title: "Recordatorios inteligentes por tipo de fecha",
        summary:
          "No todo lleva la misma alerta: diferencia entre fechas límite duras, recordatorios recurrentes y citas.",
        keyPoints: [
          "Regla de doble aviso para exámenes e inscripciones (7 días antes y 48 h antes).",
          "Evitar alertas diarias repetidas que terminas ignorando.",
        ],
      },
      {
        number: "04",
        title: "Mantenimiento diario de 5 minutos",
        summary:
          "Cierre rápido al final de la tarde para dejar definidas las 3 tareas de mañana.",
        keyPoints: [
          "Reprogramar lo pendiente de forma consciente en lugar de acumular fechas vencidas.",
        ],
      },
    ],
    tools: [
      {
        name: "Todoist / Microsoft To Do / Google Tasks",
        category: "Gestor de tareas",
        bestFor: "Capturar pendientes rápidos, fechas límite y recordatorios recurrentes.",
      },
      {
        name: "Trello / Notion",
        category: "Tableros de proyecto",
        bestFor: "Coordinar entregas por etapas y repartir tareas en trabajos de equipo.",
      },
    ],
    resource: {
      title: "Plantilla de desglose para cualquier proyecto escolar",
      type: "Plantilla copiable",
      description: "Usa esta estructura cada vez que te asignen un trabajo largo o en equipo.",
      content: `PROYECTO: [Nombre de la entrega]
FECHA OFICIAL DE ENTREGA: [DD/MM] -> FECHA INTERNA DE CIERRE: [2 días antes]

HITOS:
[ ] 1. Leer rúbrica completa y confirmar requisitos (Día 1)
[ ] 2. Repartir secciones y definir formato único del archivo (Día 2)
[ ] 3. Reunir fuentes o datos base (Día 4)
[ ] 4. Borrador integrado de todas las partes (Día 7)
[ ] 5. Revisión de ortografía, citas y formato final (2 días antes)
[ ] 6. Subir archivo y guardar comprobante de envío (1 día antes)`,
    },
    relatedSlugs: ["organizacion-del-tiempo", "unir-ias-con-trabajos-y-aplicaciones"],
  },
  {
    slug: "programa-de-office",
    title: "Programa de Office",
    routeId: "productividad-herramientas",
    level: "Inicial",
    format: "Guía",
    readTime: "16 min",
    updatedAt: "Diciembre 2026",
    summary:
      "Dominio práctico de Word, Excel y PowerPoint para entregar documentos ordenados, analizar datos y exponer con claridad.",
    objective:
      "Resolver las tareas reales de preparatoria y universidad en la suite Office usando estilos automáticos, fórmulas clave y diseño limpio de diapositivas.",
    featured: false,
    learningOutcomes: [
      "Crear índices automáticos, encabezados y paginación profesional en Word.",
      "Usar fórmulas esenciales, tablas dinámicas básicas y gráficas legibles en Excel.",
      "Estructurar presentaciones en PowerPoint sin muros de texto.",
    ],
    units: [
      {
        number: "01",
        title: "Word: estilos, saltos de sección e índice automático",
        summary:
          "Dejar de formatear títulos a mano y usar estilos para generar tablas de contenido en un clic.",
        keyPoints: [
          "Estilos Título 1, Título 2 y Normal para mantener coherencia en tesis o reportes.",
          "Saltos de página y sección para numerar páginas después de la portada.",
        ],
      },
      {
        number: "02",
        title: "Excel: fórmulas útiles y limpieza de tablas",
        summary:
          "Funciones que resuelven la mayoría de ejercicios y presupuestos sin complicarse.",
        keyPoints: [
          "Uso práctico de SUMA, PROMEDIO, SI, CONTAR.SI, BUSCARX (o BUSCARV) y referencias fijas ($).",
          "Tablas estructuradas, filtros y gráficas claras sin ruido visual.",
        ],
      },
      {
        number: "03",
        title: "PowerPoint: claridad visual para exponer",
        summary:
          "Diapositivas que apoyan al expositor en lugar de competir con lo que dice.",
        keyPoints: [
          "Regla de una idea central por diapositiva, tipografía legible (mínimo 18-24 pt) y contraste alto.",
          "Uso de patrón de diapositivas y alineación automática.",
        ],
      },
      {
        number: "04",
        title: "Atajos clave y exportación segura",
        summary:
          "Combinaciones de teclado que ahorran tiempo y revisión previa antes de exportar a PDF.",
        keyPoints: [
          "Revisar márgenes, cortes de tabla y fuentes incrustadas al exportar a PDF.",
        ],
      },
    ],
    tools: [
      {
        name: "Microsoft Word / Excel / PowerPoint",
        category: "Suite Office",
        bestFor: "Reportes formales, análisis numérico escolar y exposiciones académicas.",
      },
      {
        name: "LibreOffice / Google Docs & Sheets",
        category: "Alternativas gratuitas",
        bestFor: "Trabajar sin licencia de pago manteniendo compatibilidad con formatos Office.",
      },
    ],
    resource: {
      title: "Guía rápida de fórmulas esenciales en Excel",
      type: "Referencia rápida",
      description: "Ten a mano la sintaxis básica de las seis funciones más usadas en clase.",
      content: `1. SUMA:       =SUMA(B2:B20)           -> Suma un rango de valores
2. PROMEDIO:   =PROMEDIO(C2:C20)       -> Calcula la media del rango
3. SI:         =SI(D2>=6;"Aprobado";"Repasar") -> Evalúa una condición
4. CONTAR.SI:  =CONTAR.SI(E2:E30;"Pagado")     -> Cuenta celdas que cumplen criterio
5. SUMAR.SI:   =SUMAR.SI(A2:A30;"Comida";B2:B30)-> Suma según categoría
6. BUSCARX:    =BUSCARX(G2;A2:A50;C2:C50)      -> Busca un dato en otra columna`,
    },
    relatedSlugs: ["administracion-financiera", "ortografia"],
  },

  // ===========================================================================
  // RUTA 4: FINANZAS PERSONALES (2 MÓDULOS)
  // ===========================================================================
  {
    slug: "administracion-financiera",
    title: "Administración financiera",
    routeId: "finanzas-personales",
    level: "Inicial",
    format: "Plantillas",
    readTime: "15 min",
    updatedAt: "Diciembre 2026",
    summary:
      "Bases prácticas para organizar ingresos de estudiante, frenar gastos hormiga y armar tu primer fondo de respaldo.",
    objective:
      "Tener claridad total sobre cuánto entra, en qué se va el dinero cada mes y cómo tomar decisiones cotidianas sin deudas innecesarias.",
    featured: true,
    learningOutcomes: [
      "Elaborar un presupuesto mensual adaptado a ingresos variables (beca, apoyo o medio tiempo).",
      "Separar gastos fijos, variables y metas de ahorro desde el día que recibes dinero.",
      "Entender cómo funcionan las tarjetas de crédito, intereses y fechas de corte para evitar deudas.",
    ],
    units: [
      {
        number: "01",
        title: "Diagnóstico de 15 días: a dónde se va tu dinero",
        summary:
          "Registro sencillo de todo gasto real durante dos semanas para detectar fugas invisibles.",
        keyPoints: [
          "Identificar gastos hormiga (snacks, envíos, suscripciones olvidadas) sin obsesionarse.",
          "Agrupar gastos en cuatro categorías claras.",
        ],
      },
      {
        number: "02",
        title: "Presupuesto realista para estudiantes",
        summary:
          "Cómo adaptar proporciones (necesidades, metas y gusto personal) a un presupuesto estudiantil.",
        keyPoints: [
          "Apartar primero una cantidad fija de ahorro, aunque sea pequeña, antes de gastar.",
          "Fondo de imprevistos escolares o médicos de 1 a 3 meses de gastos básicos.",
        ],
      },
      {
        number: "03",
        title: "Uso responsable de crédito y pagos a meses",
        summary:
          "Conceptos críticos: fecha de corte, fecha límite de pago, pago para no generar intereses y CAT.",
        keyPoints: [
          "Nunca confundir el límite de la tarjeta con dinero propio.",
          "Peligro de pagar solo el mínimo o acumular compras pequeñas a meses.",
        ],
      },
      {
        number: "04",
        title: "Cierre mensual en 10 minutos",
        summary:
          "Comparar lo planeado frente a lo real y ajustar el siguiente mes con calma.",
        keyPoints: [
          "Cancelar suscripciones que no usaste en los últimos 30 días.",
        ],
      },
    ],
    tools: [
      {
        name: "Excel / Google Sheets",
        category: "Presupuesto personal",
        bestFor: "Llevar control mensual personalizado sin compartir datos bancarios.",
      },
    ],
    resource: {
      title: "Plantilla mensual de presupuesto estudiantil (4 bloques)",
      type: "Plantilla copiable",
      description: "Pégala en Excel o Google Sheets y suma tus movimientos cada semana.",
      content: `INGRESO MENSUAL TOTAL: $[ ]  (Beca + trabajo + apoyo)

1. GASTOS FIJOS ESENCIALES (Transporte, comida base, telefonía, copias): $[ ]
2. AHORRO / FONDO DE EMERGENCIA (Apartar al inicio del mes):        $[ ]
3. GASTOS VARIABLES Y OCIO (Salidas, café, suscripciones):          $[ ]
4. RESERVA DE METAS (Equipo, cursos, libros, viajes):               $[ ]

REGLA DE CONTROL: (1 + 2 + 3 + 4) debe ser igual o menor al ingreso total.`,
    },
    relatedSlugs: ["estudio-de-inversion", "programa-de-office"],
  },
  {
    slug: "estudio-de-inversion",
    title: "Estudio de inversión",
    routeId: "finanzas-personales",
    level: "Intermedio",
    format: "Guía",
    readTime: "16 min",
    updatedAt: "Diciembre 2026",
    summary:
      "Fundamentos educativos para entender interés compuesto, inflación, riesgo e instrumentos básicos antes de invertir.",
    objective:
      "Comprender con criterio propio cómo funcionan los instrumentos de inversión regulados y detectar promesas engañosas sin caer en especulación.",
    featured: false,
    learningOutcomes: [
      "Calcular el impacto real de la inflación y del interés compuesto en el tiempo.",
      "Diferenciar renta fija gubernamental, fondos diversificados y activos de alta volatilidad.",
      "Aplicar una lista de verificación antes de abrir cuenta en cualquier plataforma.",
    ],
    units: [
      {
        number: "01",
        title: "Requisitos previos e inflación",
        summary:
          "Por qué ahorrar primero el fondo de emergencia y por qué el dinero inmóvil pierde poder de compra.",
        keyPoints: [
          "Diferencia entre ahorrar (liquidez segura) e invertir (asumir plazo o riesgo medido).",
          "Calcular rendimiento real descontando inflación e impuestos.",
        ],
      },
      {
        number: "02",
        title: "Interés compuesto, riesgo y horizonte temporal",
        summary:
          "Cómo interactúan tiempo, constancia de aportaciones y volatilidad según tu meta.",
        keyPoints: [
          "Dinero que necesitas en menos de 1 año no debe ir a activos volátiles.",
          "Relación directa entre rendimiento esperado y riesgo.",
        ],
      },
      {
        number: "03",
        title: "Instrumentos básicos: renta fija y renta variable",
        summary:
          "Mapa educativo de deuda gubernamental (como CETES o bonos), pagarés bancarios, ETFs y acciones.",
        keyPoints: [
          "Concepto de diversificación para no depender de una sola empresa o sector.",
          "Comisiones y su efecto acumulado a largo plazo.",
        ],
      },
      {
        number: "04",
        title: "Cómo detectar estafas y leer fuentes serias",
        summary:
          "Señales de alerta ante promesas de rendimientos garantizados altos y verificación de regulación.",
        keyPoints: [
          "Comprobar registro ante reguladores locales (como CNBV/CONDUSEF en México o equivalente).",
          "Material estrictamente educativo; no constituye asesoría financiera personalizada.",
        ],
      },
    ],
    tools: [
      {
        name: "Calculadoras de interés compuesto",
        category: "Simulación educativa",
        bestFor: "Visualizar el efecto del plazo y aportaciones constantes frente a la inflación.",
      },
      {
        name: "Portales oficiales de reguladores",
        category: "Verificación",
        bestFor: "Confirmar si una institución financiera opera de manera regulada.",
      },
    ],
    resource: {
      title: "Checklist educativo antes de elegir un instrumento de inversión",
      type: "Lista de verificación",
      description: "Responde estas cinco preguntas antes de colocar dinero en cualquier producto.",
      content: `1. ¿Tengo ya mi fondo de emergencia separado y libre de deudas caras? (Sí / No)
2. ¿En cuánto tiempo voy a necesitar este dinero? (Meses / 1-3 años / 5+ años)
3. ¿Entiendo exactamente cómo genera rendimiento y cuándo puede bajar de valor?
4. ¿La institución está supervisada por un regulador financiero oficial?
5. ¿Qué comisiones cobra y cómo se descuentan los impuestos?`,
    },
    relatedSlugs: ["administracion-financiera", "investigacion-cientifica"],
  },
];

export function getModuleBySlug(slug: string): CourseModule | undefined {
  return COURSE_MODULES.find((item) => item.slug === slug);
}

export function getModulesByRoute(routeId: RouteId): CourseModule[] {
  return COURSE_MODULES.filter((item) => item.routeId === routeId);
}

export function getFeaturedModules(): CourseModule[] {
  return COURSE_MODULES.filter((item) => item.featured);
}

export function getRelatedModules(moduleItem: CourseModule): CourseModule[] {
  return moduleItem.relatedSlugs
    .map((slug) => getModuleBySlug(slug))
    .filter((item): item is CourseModule => Boolean(item));
}
