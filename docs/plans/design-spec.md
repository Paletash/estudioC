# Especificación de diseño y arquitectura: Autonomía de la Mano (v1)

## 1. Resumen y propuesta de valor

Esta plataforma organiza en un solo sitio web guías prácticas, comparativas y plantillas sobre herramientas de inteligencia artificial, técnicas de estudio, productividad escolar y finanzas personales. La primera versión funciona como un sitio de presentación, catálogo de módulos, sección de planes y portal básico de cuenta.

La audiencia principal está formada por estudiantes de preparatoria, universitarios y personas que estudian por cuenta propia. Este grupo suele depender de videos sueltos, hilos en redes sociales y tutoriales dispersos que explican herramientas aisladas, sin mostrar cómo aplicarlas a entregas reales, exámenes, proyectos de investigación o manejo de dinero.

Frente a cursos largos de teoría o catálogos genéricos, la propuesta ofrece módulos cortos y accionables agrupados por necesidad concreta. Cada ficha explica qué herramienta conviene usar, con qué método aplicarla y qué plantilla o estructura seguir para resolver una tarea escolar o personal el mismo día.

El objetivo principal de cada visita es que el estudiante explore el catálogo gratuito, abra un módulo que resuelva un problema inmediato y cree su cuenta gratuita para guardarlo y dar seguimiento a su avance.

---

## 2. Identidad de marca y dirección visual

La interfaz sigue una dirección **Editorial Académico Moderno**. Evita fondos oscuros saturados, gradientes llamativos o estética infantil; en su lugar toma como referencia la claridad de un cuaderno digital bien estructurado y una publicación académica contemporánea.

### Nombre oficial

**Autonomía de la Mano** es el nombre definido para la plataforma. Comunica acompañamiento cercano y práctico orientado a que cada estudiante adquiera independencia en el uso de herramientas digitales, organización personal, métodos de estudio y manejo financiero.

### Paleta de color (modo claro)

El sistema visual usa un fondo claro cálido tipo papel para reducir la fatiga al leer guías largas, acompañado de un único acento azul para acciones principales y etiquetas suaves por ruta temática.

| Rol visual | Color / Hex | Uso en la interfaz |
| :--- | :--- | :--- |
| Fondo base | `#FAF9F6` | Lienzo principal de todas las páginas. |
| Superficie de tarjetas | `#FFFFFF` | Tarjetas del catálogo, bloques de temario y formularios. |
| Borde estructural | `#E6E2D8` | Líneas divisorias, contornos de tarjetas y tablas. |
| Texto principal | `#1A1D20` | Títulos, cuerpo de lectura y etiquetas de navegación. |
| Texto secundario | `#5A626A` | Subtítulos, metadatos de nivel, descripciones breves y pies de página. |
| Acento primario | `#1D4ED8` | Botones principales, enlaces activos e indicadores de selección. |
| Acento en hover | `#1E40AF` | Estado interactivo de botones y enlaces primarios. |
| Ruta 1 (IA y Creación) | Fondo `#EEF2FF` / Texto `#3730A3` | Etiqueta de módulos de inteligencia artificial y automatización. |
| Ruta 2 (Estudio y Docencia) | Fondo `#ECFDF5` / Texto `#065F46` | Etiqueta de módulos de técnicas de estudio, idiomas e investigación. |
| Ruta 3 (Productividad) | Fondo `#FFFBEB` / Texto `#92400E` | Etiqueta de módulos de tiempo, recordatorios y Office. |
| Ruta 4 (Finanzas) | Fondo `#F0F9FF` / Texto `#075985` | Etiqueta de módulos de administración financiera e inversión. |

### Tipografía y tono de voz

Para encabezados y títulos de módulo se propone una serif moderna con buena legibilidad en pantalla (`Newsreader` o `Source Serif 4`). El cuerpo de texto, menús y formularios utiliza una sans-serif geométrica o humanista limpia (`Plus Jakarta Sans` o `Inter`). Los bloques de prompts, atajos y fragmentos de programación emplean una fuente monoespaciada (`JetBrains Mono`).

El tono de voz es directo, práctico y respetuoso. Explica los pasos con claridad sin asumir conocimientos técnicos previos, pero tampoco recurre a lenguaje infantil, exageraciones comerciales ni promesas irreales sobre resultados instantáneos.

---

## 3. Arquitectura de información

Los 19 temas definidos para el arranque se dividen en **17 módulos educativos** agrupados en 4 rutas temáticas y **2 áreas operativas transversales** (`Planes` y `Manejo de cuenta`). Esta separación evita menús saturados y permite al estudiante ubicar cada tema según la necesidad del momento.

### Módulos educativos por ruta (17 módulos)

| Ruta | Módulo | Nivel de entrada | Formato principal | Resultado concreto para el estudiante |
| :--- | :--- | :--- | :--- | :--- |
| Ruta 1: IA y Creación Digital | Para qué sirve cada IA | Inicial | Mapa comparativo | Elegir la herramienta adecuada según si necesita investigar, redactar, programar o diseñar. |
| Ruta 1: IA y Creación Digital | Creación de prompts | Inicial | Guía con plantillas | Redactar instrucciones claras con contexto, formato y restricciones para obtener respuestas útiles. |
| Ruta 1: IA y Creación Digital | Creación de imágenes | Inicial | Guía paso a paso | Generar ilustraciones, diagramas visuales y portadas académicas con estilo consistente. |
| Ruta 1: IA y Creación Digital | Creación de videos | Intermedio | Guía y flujo de trabajo | Armar guiones, locuciones y clips cortos para exposiciones o proyectos audiovisuales. |
| Ruta 1: IA y Creación Digital | Programación | Inicial / Intermedio | Guía con ejercicios | Entender lógica básica, depurar errores y apoyarse en asistentes de código sin copiar a ciegas. |
| Ruta 1: IA y Creación Digital | Cómo unir las IAs con trabajos y aplicaciones para agilizar procesos | Intermedio | Flujos y casos de uso | Conectar modelos de IA con documentos, hojas de cálculo y gestores de tareas para reducir trabajo repetitivo. |
| Ruta 2: Estudio, Academia y Docencia | Estudios para exámenes y memorización | Inicial | Métodos y ejercicios | Aplicar repetición espaciada, recuerdo activo y bancos de preguntas antes de evaluaciones. |
| Ruta 2: Estudio, Academia y Docencia | Estudio independiente | Inicial | Guía metodológica | Diseñar un plan personal de aprendizaje, fijar objetivos semanales y medir comprensión real. |
| Ruta 2: Estudio, Academia y Docencia | Investigación científica | Intermedio | Guía y estructura | Formular preguntas, buscar fuentes confiables, evaluar evidencia y citar sin plagio. |
| Ruta 2: Estudio, Academia y Docencia | Idiomas | Inicial | Rutinas y práctica | Combinar inmersión, práctica guiada de conversación y corrección escrita en sesiones cortas. |
| Ruta 2: Estudio, Academia y Docencia | Ortografía | Inicial | Reglas y ejercicios | Corregir acentuación, puntuación y vicios frecuentes en ensayos, correos y reportes escolares. |
| Ruta 2: Estudio, Academia y Docencia | Planeación de clases | Intermedio | Plantillas docentes | Estructurar objetivos por sesión, actividades, tiempos y rúbricas de evaluación. |
| Ruta 3: Productividad y Herramientas | Organización del tiempo | Inicial | Sistemas y plantillas | Distribuir bloques de estudio, descanso y entregas semanales sin sobrecargar la agenda. |
| Ruta 3: Productividad y Herramientas | Organización y recordatorios de tareas, trabajo, proyectos y fechas | Inicial | Flujos y listas | Centralizar pendientes, fechas límite y entregables para no olvidar exámenes ni trabajos en equipo. |
| Ruta 3: Productividad y Herramientas | Programa de Office | Inicial / Intermedio | Guías prácticas | Dominar formato profesional en Word, fórmulas clave en Excel y presentaciones claras en PowerPoint. |
| Ruta 4: Finanzas Personales | Administración financiera | Inicial | Plantillas y guía | Registrar ingresos, controlar gastos mensuales, armar presupuesto y crear un fondo de reserva. |
| Ruta 4: Finanzas Personales | Estudio de inversión | Inicial / Intermedio | Guía conceptual | Entender interés compuesto, riesgo, instrumentos básicos y lectura responsable de información financiera. |

### Áreas operativas transversales (2 temas de plataforma)

Las áreas de **Planes** y **Manejo de cuenta** operan de forma transversal en toda la plataforma. Durante esta etapa inicial todos los módulos base están abiertos sin costo, pero la estructura ya contempla niveles de suscripción, registro de progreso y gestión del perfil para habilitar funciones avanzadas más adelante sin rediseñar el sitio.

---

## 4. Especificación pantalla por pantalla

### Navegación global

El encabezado superior es fijo o compacto, de una sola fila y sin menús desplegables complejos. Incluye a la izquierda la marca (logo tipográfico), en el centro cuatro enlaces principales (`Inicio`, `Catálogo`, `Planes`, `Mi cuenta`) y a la derecha el botón primario `Empezar gratis` cuando el visitante no ha iniciado sesión, o el acceso directo a su perfil cuando ya ingresó.

El pie de página mantiene un diseño sobrio en tres columnas: enlaces directos a las cuatro rutas del catálogo, accesos a `Planes` y `Mi cuenta`, y un bloque final con correo de contacto y avisos legales básicos (términos de uso y privacidad).

---

### Pantalla 1: Inicio (Presentación)

Presenta qué resuelve la plataforma en pocos segundos y dirige al estudiante hacia el catálogo o hacia su primera cuenta gratuita.

| Sección | Objetivo | Titular y copy guía | Ancla visual o interactiva |
| :--- | :--- | :--- | :--- |
| 1. Hero | Explicar la propuesta de valor y abrir el recorrido. | **Titular:** Aprende a usar la IA, organizar tu estudio y manejar tus finanzas en un solo lugar. **Subtítulo:** Guías prácticas para preparatoria, universidad y estudio independiente, sin rodeos ni teoría vacía. **CTA primario:** Explorar catálogo gratis. **CTA secundario:** Ver cómo funciona. | Columna izquierda con texto y botones; columna derecha con vista previa limpia de una ficha de módulo y las 4 etiquetas de ruta. |
| 2. Mapa de las 4 rutas | Mostrar el alcance completo de los 17 temas sin abrumar. | **Titular:** Cuatro rutas para cubrir lo que la escuela no siempre enseña. | Cuatro tarjetas editoriales en cuadrícula 2x2. Cada tarjeta muestra color de ruta, cantidad de módulos, resumen de dos líneas y enlace filtrado al catálogo. |
| 3. Módulos de arranque rápido | Ofrecer entrada inmediata a temas de alta demanda. | **Titular:** Por dónde empezar hoy. **Subtítulo:** Cuatro guías breves pensadas para resolver pendientes de esta semana. | Carrusel o fila de 4 tarjetas destacadas (`Para qué sirve cada IA`, `Estudios para exámenes y memorización`, `Organización del tiempo`, `Administración financiera`) con botón directo a su ficha. |
| 4. Cómo funciona | Reducir la fricción de uso en tres pasos claros. | **Titular:** Del tema al resultado en tres pasos. | Tres bloques numerados en horizontal: 1. Elige una ruta o busca tu tema; 2. Sigue la guía y aplica la plantilla; 3. Guarda tu avance en tu cuenta gratuita. |
| 5. Acceso gratuito y planes | Dejar claro que el acceso actual es libre y anticipar el modelo futuro. | **Titular:** Gratis para empezar, preparado para crecer contigo. **Copy:** Hoy puedes consultar los 17 módulos y guardar tu progreso sin tarjeta ni pagos. Más adelante sumaremos herramientas avanzadas opcionales en Planes. | Tarjeta resumida de `Plan Estudiante (Gratis — Activo)` junto a enlace `Conocer planes futuros`. |
| 6. Cierre (CTA final) | Convertir lectores que llegaron al final de la página. | **Titular:** Arma tu ruta de estudio hoy mismo. **Botón:** Crear cuenta gratuita. | Banda limpia con borde superior sutil y doble acción (`Crear cuenta gratuita` / `Ir al catálogo`). |

---

### Pantalla 2: Catálogo de Módulos

Permite encontrar cualquiera de los 17 módulos por tema, ruta o nivel en menos de diez segundos.

En la parte superior hay una cabecera compacta con el título `Catálogo de módulos`, un contador dinámico (`17 módulos disponibles`) y un campo de búsqueda por palabra clave que filtra por título, herramienta o tema (por ejemplo, al escribir "Excel", "memorizar" o "prompts"). Debajo del buscador aparece una barra horizontal de filtros: `Todos`, `Para empezar` (filtra los de nivel Inicial) y las cuatro rutas con su etiqueta de color correspondiente.

La cuadrícula principal muestra tarjetas uniformes en tres columnas en escritorio (dos en tableta, una en móvil). Cada tarjeta contiene cinco elementos exactos:
1. Etiqueta de ruta con su color suave asignado.
2. Título del módulo.
3. Descripción en una o dos líneas sobre el problema práctico que resuelve.
4. Indicador de nivel (`Inicial` o `Intermedio`) y formato principal (`Guía`, `Comparativa`, `Plantillas` o `Ejercicios`).
5. Dos acciones al pie: enlace principal `Ver módulo` y botón secundario `Guardar` (cambia a `Guardado` si el usuario tiene sesión iniciada; si no, invita brevemente a iniciar sesión o crear cuenta).

Si una búsqueda o combinación de filtros no arroja resultados, se muestra un estado vacío limpio con el mensaje `"No encontramos módulos con esa búsqueda"`, una sugerencia de términos relacionados y un botón `Limpiar filtros` para volver a ver los 17 módulos.

---

### Pantalla 3: Detalle de Módulo

Es la plantilla estándar para cualquiera de los 17 módulos. Prioriza la lectura cómoda con ancho de columna acotado (alrededor de 680 a 740 píxeles para el contenido principal) y una barra lateral de acciones rápidas.

La estructura de la página se compone de ocho bloques en orden descendente:
1. **Ruta de navegación (Breadcrumb):** `Catálogo > Nombre de la ruta > Nombre del módulo`.
2. **Cabecera del módulo:** Etiqueta de ruta, título en tipografía serif, subtítulo con el objetivo práctico y metadatos (nivel, tiempo estimado de lectura o práctica y fecha de actualización).
3. **Qué vas a aprender:** Lista corta de 3 a 4 resultados verificables al terminar el módulo.
4. **Temario por unidades:** Acordeón o bloques numerados con 3 a 5 unidades claras. Cada unidad muestra un título directo y el desglose de conceptos o pasos.
5. **Herramientas e IAs recomendadas:** Caja con borde editorial que indica qué programas, modelos de IA o utilidades conviene usar en ese módulo y en qué casos aplica cada uno.
6. **Recurso práctico de muestra:** Bloque en tipografía monoespaciada o tarjeta descargable con un ejemplo listo para copiar y adaptar (un prompt base, una plantilla de horario, una estructura de cita científica o un esquema de presupuesto).
7. **Panel de acciones del estudiante (barra lateral en escritorio o barra fija inferior en móvil):** Botón primario `Guardar en mi cuenta`, selector de estado (`Pendiente`, `En curso`, `Completado`) y nota breve confirmando que el módulo forma parte del acceso gratuito.
8. **Módulos relacionados:** Dos tarjetas al pie que sugieren el siguiente paso lógico en la misma ruta o en una ruta complementaria.

#### Ejemplo de contenido aplicado: módulo "Cómo unir las IAs con trabajos y aplicaciones para agilizar procesos"

Para ilustrar cómo aterriza la plantilla en un tema real, esta ficha se estructuraría así:
- **Objetivo práctico:** Conectar asistentes de IA con documentos, hojas de cálculo y recordatorios para automatizar tareas escolares y reducir trabajo manual repetitivo.
- **Qué vas a aprender:** Identificar qué parte de un proceso conviene automatizar y cuál requiere revisión humana; preparar entradas estructuradas desde Word o Excel hacia una IA; conectar formularios, notas y calendarios con flujos simples sin programar desde cero.
- **Temario (4 unidades):** Unidad 1: Mapeo de tareas repetitivas en entregas y proyectos; Unidad 2: Flujos entre documentos, hojas de cálculo y asistentes de texto; Unidad 3: Conexión entre recordatorios, fechas límite y resúmenes automáticos; Unidad 4: Control de calidad y verificación de datos antes de entregar.
- **Recurso práctico incluido:** Plantilla de flujo en 4 pasos para transformar apuntes desordenados de clase en un resumen de estudio, una lista de tareas con fechas y 10 preguntas de repaso.

---

### Pantalla 4: Planes

Explica con total transparencia el modelo de acceso gratuito actual y deja definida la estructura comercial para fases posteriores.

La cabecera aclara desde la primera línea que hoy toda la plataforma base es gratuita y no solicita tarjeta bancaria. Debajo se muestran tres tarjetas comparativas:

1. **Plan Estudiante (Gratis — Activo ahora):** Acceso completo a los 17 módulos base, búsqueda y filtros del catálogo, guardado de módulos en cuenta, seguimiento de estado y recursos iniciales incluidos en cada ficha. CTA: `Crear cuenta gratis` (o `Tu plan actual` si el usuario ya ingresó).
2. **Plan Pro (Próximamente):** Pensado para quienes buscan acelerar aún más su trabajo. Incluirá paquetes de plantillas editables avanzadas (finanzas, horarios, Office y planeación), biblioteca ampliada de flujos para conectar IAs con aplicaciones, rutas guiadas por carrera o nivel y recordatorios inteligentes. CTA secundario: `Avisarme cuando salga`.
3. **Plan Docente y Grupos (Próximamente):** Orientado a profesores o grupos de estudio. Incluirá recursos extendidos de planeación de clases, rúbricas descargables y gestión de accesos grupales. CTA secundario: `Solicitar información`.

Debajo de las tarjetas se incluye una **tabla comparativa breve** (máximo 6 filas: Módulos base, Guardado y progreso, Recursos de muestra, Plantillas avanzadas, Rutas guiadas y Soporte grupal) y un bloque de **4 preguntas frecuentes**: si hace falta tarjeta para empezar, qué pasará con el progreso guardado cuando existan planes de pago, si los 17 módulos actuales seguirán disponibles y cómo solicitar aviso del Plan Pro.

---

### Pantalla 5: Portal de Cuenta (`Manejo de cuenta`)

Cubre el manejo de cuenta de forma clara y sin campos innecesarios. Si el visitante no ha iniciado sesión, ve una pantalla dividida simple con pestañas para `Iniciar sesión` y `Crear cuenta gratis` (nombre, correo electrónico, contraseña y etapa educativa: Preparatoria, Universidad o Autodidacta).

Una vez dentro, el portal organiza la información en tres pestañas o secciones laterales:

1. **Mis módulos:** Muestra los módulos que el estudiante guardó y los que marcó como `En curso` o `Completado`. Cada fila indica ruta, título, estado actual y un botón `Continuar` que abre directo la ficha del módulo. Si todavía no guarda ninguno, aparece una guía breve con enlace al catálogo.
2. **Perfil y preferencias:** Permite editar nombre, correo, etapa educativa y ruta de interés principal, además de activar o desactivar preferencias simples de avisos por correo (por ejemplo, novedades de nuevos módulos o aviso de lanzamiento del Plan Pro).
3. **Mi plan:** Muestra el estado de la cuenta (`Plan Estudiante — Gratis / Activo`), la fecha de registro y un bloque reservado para consultar historial o cambiar de nivel cuando la suscripción de pago esté habilitada.

---

## 5. Recorridos clave del usuario

### Flujo A: Visitante nuevo descubre un módulo y crea cuenta gratuita
1. Entra a **Inicio**, lee la propuesta y hace clic en `Explorar catálogo gratis` o en una de las 4 rutas.
2. En **Catálogo**, filtra por ruta o busca un tema (por ejemplo `Investigación científica`) y abre la ficha.
3. Revisa el temario y el recurso de muestra en **Detalle de Módulo** y pulsa `Guardar en mi cuenta`.
4. Como no tiene sesión, completa el registro rápido (correo, contraseña y nivel de estudios) y regresa automáticamente con el módulo guardado en **Mis módulos**.

### Flujo B: Estudiante recurrente retoma su estudio
1. Entra desde `Mi cuenta` en la barra superior e inicia sesión.
2. En la pestaña **Mis módulos**, filtra o revisa los que tiene en estado `En curso`.
3. Pulsa `Continuar`, revisa la siguiente unidad del temario y cambia el estado a `Completado` al terminar.

### Flujo C: Visitante evalúa si la plataforma tiene costo
1. Selecciona `Planes` en el menú principal o en el bloque informativo de Inicio.
2. Comprueba en la primera tarjeta que **Plan Estudiante** es gratuito sin tarjeta y revisa la tabla comparativa.
3. Si le interesan las plantillas futuras del **Plan Pro**, deja su correo en `Avisarme cuando salga` o pasa directo a `Crear cuenta gratis`.

---

## 6. Registro de decisiones y fuera de alcance (YAGNI para v1)

### Decisiones cerradas

| Tema | Decisión tomada | Motivo |
| :--- | :--- | :--- |
| Enfoque inicial | Sitio de presentación, catálogo, planes y portal básico de cuenta. | Validar estructura y contenido antes de construir herramientas complejas. |
| Audiencia prioritaria | Estudiantes de preparatoria, universidad y autodidactas. | Unifica tono, ejemplos y selección de módulos. |
| Organización temática | 17 módulos en 4 rutas + 2 áreas operativas (`Planes` y `Manejo de cuenta`). | Evita menús interminables y da contexto a cada tema. |
| Monetización en v1 | Acceso gratuito total con arquitectura de planes visible. | Permite captar usuarios iniciales y preparar el paso a Pro sin rehacer pantallas. |
| Dirección visual | Editorial Académico Moderno en modo claro. | Facilita la lectura de guías de estudio y proyecta seriedad académica. |
| Nombre de marca | Autonomía de la Mano | Refleja acompañamiento cercano orientado a la independencia del estudiante. |
| Stack tecnológico (v1) | Next.js (App Router, React, TypeScript, Tailwind CSS) con persistencia local en navegador (`localStorage`) mediante capa de almacenamiento desacoplada | Permite entregar páginas rápidas y navegables desde el día uno y migrar cuentas y progreso a base de datos sin rehacer la interfaz. |

### Fuera de alcance en v1

Para lanzar una primera versión enfocada y evitar sobreingeniería, los siguientes elementos quedan fuera de v1 y se reservan para etapas posteriores:
- **Pasarela de pagos activa y cobros recurrentes:** En v1 solo existe la vista informativa de planes y la captura opcional de interés para Pro.
- **Chat de IA integrado con consumo de API:** Los temas de IA se enseñan con comparativas, prompts y flujos aplicables en herramientas externas; no se construye un asistente propio en v1.
- **Gestor interactivo de tareas, calendario o flashcards dentro de la app:** Los módulos de tiempo, recordatorios y memorización entregan métodos y plantillas descargables; la herramienta interactiva dedicada pertenece a una fase 2.
- **Motor de exámenes automatizados y certificados oficiales:** El progreso en v1 se basa en estados marcados por el estudiante (`Pendiente`, `En curso`, `Completado`).
- **Foros, comentarios o funciones sociales entre alumnos y docentes.**
- **Aplicación móvil nativa** (el sitio web será responsivo para funcionar correctamente en teléfono desde el navegador).

---

## 7. Estado de aprobación e implementación

La especificación queda aprobada con el nombre **Autonomía de la Mano**, la arquitectura de 17 módulos en 4 rutas más `Planes` y `Manejo de cuenta`, y el stack basado en Next.js, React, TypeScript y Tailwind CSS para construir la primera versión navegable en navegador.
