---
slug: powerpoint-patron-accesibilidad-y-checklist-office
number: "04"
title: PowerPoint con Patrón, accesibilidad y cierre técnico
duration: "16 min"
summary: Diseña presentaciones uniformes con el Patrón de diapositivas, usa marcadores nativos, valida accesibilidad según Microsoft Support y aplica el checklist técnico final en Office.
---

## Escenario real

Un equipo de cuatro estudiantes se reparte una exposición universitaria de doce diapositivas el sábado por la tarde. Cada quien trabaja desde su computadora usando diseños **En blanco** y dibujando cuadros de texto sueltos con el ratón. Cuando unen los cuatro archivos el domingo por la noche, un integrante usó Arial 18 azul sobre fondo gris claro, otro puso Calibri 11 en seis párrafos largos, el logotipo del grupo brinca dos centímetros entre cada lámina y una gráfica vital aparece sin título alternativo ni contraste legible desde el fondo del aula.

Al proyectar la presentación el lunes en clase, las personas sentadas atrás entrecierran los ojos sin leer las etiquetas de la gráfica, y cuando el docente pide exportar el esquema o revisar con lector de pantalla, la mitad de las diapositivas sale desordenada o vacía.

Diseñar desde el **Patrón de diapositivas (*Slide Master*)**, respetar marcadores nativos y correr el **Comprobador de accesibilidad** transforma exposiciones desordenadas en materiales claros en menos de diez minutos, cerrando todo el flujo técnico de Office antes de entregar.

## Desarrollo paso a paso

### 1. Patrón de diapositivas (*Slide Master*) vs. cuadros dibujados a mano

Muchos usuarios pierden media hora acomodando manualmente el tamaño de letra, color y posición del título en treinta diapositivas distintas, una por una. Cuando luego deciden cambiar la tipografía o mover el logotipo escolar, vuelven a editar treinta láminas seguidas.

De acuerdo con la documentación oficial de **Microsoft Support** para PowerPoint (`support.microsoft.com/powerpoint`), el lugar correcto donde se gobierna toda la coherencia visual es **Vista > Patrón de diapositivas (*Slide Master*)**:

1. Al abrir **Vista > Patrón de diapositivas**, ves arriba del panel izquierdo una diapositiva maestra grande (el patrón principal) y debajo varios diseños hijos (*Título y objetos*, *Dos objetos*, *Encabezado de sección*).
2. Todo cambio que aplicas en la **diapositiva maestra superior** —fuente de títulos, fuente del cuerpo, paleta de colores, logotipo institucional o número de diapositiva— se hereda automáticamente a **todas** las diapositivas de la presentación sin tocarlas una por una.
3. Al cerrar el Patrón (**Patrón de diapositivas > Cerrar vista Patrón**), insertas diapositivas eligiendo diseños con **marcadores de posición nativos** (*Placeholders*: los recuadros punteados predefinidos de título y de contenido).

Microsoft Support advierte explícitamente contra el hábito extendido de crear todas las láminas con diseño **En blanco** dibujando **cuadros de texto sueltos** (`Insertar > Cuadro de texto`) en cada página. Esos cuadros dibujados a mano provocan tres fallos técnicos documentados:
- **Rompen el orden de lectura** en lectores de pantalla usados por personas con discapacidad visual.
- **Desaparecen de la Vista de esquema** (*Vista > Vista Esquema*), impidiendo revisar o exportar fácilmente el guion completo del archivo.
- **Fallan al generar documentos de apoyo y notas**, entregando hojas incompletas o desordenadas al exportar a Word o PDF con estructura.

### 2. Comprobador de accesibilidad: Errores, Advertencias y Sugerencias

Antes de dar por terminada una exposición académica o profesional, PowerPoint incluye una auditoría automática oficial en **Revisar > Comprobar accesibilidad** (`Check Accessibility`). Ejecutarla toma treinta segundos y clasifica cada hallazgo en el panel derecho según tres niveles claros documentados por Microsoft Support:

| Nivel de hallazgo (PowerPoint) | Qué detecta concretamente en tus diapositivas | Cómo se corrige en segundos |
| :--- | :--- | :--- |
| **1. Errores (*Errors*)** | Imágenes, ilustraciones o gráficas insertadas sin texto alternativo (*alt text*), diapositivas sin título único o tablas sin encabezado claro. | Haz clic sobre el aviso en el panel derecho, abre *Texto alternativo* y describe brevemente qué muestra la imagen/gráfica (o márcala como decorativa si es un simple adorno). |
| **2. Advertencias (*Warnings*)** | Poco contraste entre el color del texto y el fondo (ej. letra gris claro sobre crema, o blanco sobre amarillo), y posible **desorden de lectura** de objetos. | Aumenta el contraste hacia combinaciones oscuras sobre claro (o viceversa) y ordena las capas desde el panel *Orden de lectura*. |
| **3. Sugerencias (*Tips*)** | Diapositivas con exceso de contenido o encabezados repetidos idénticos entre dos láminas seguidas. | Agrega subtítulo diferenciador (*Resultados — parte 1 / parte 2*) o divide láminas sobrecargadas. |

Además de cumplir estándares de inclusión, revisar estas alertas mejora directamente la experiencia presencial de todo el salón: el alto contraste facilita la lectura desde la última fila con proyector cansado, los títulos únicos orientan a quien mira la pantalla tras distraerse dos segundos y cada lámina respira sin muros de texto en letra diminuta.

### 3. Exportación segura a PDF e integración técnica de la suite Office

Al trabajar en Word, Excel y PowerPoint para la misma investigación o entrega semestral, gran parte de los tropiezos ocurren justo en los últimos cinco minutos antes de subir el archivo a plataforma: tablas cortadas al exportar a PDF, fuentes raras sustituidas en otra computadora o gráficas pegadas con enlaces rotos.

Reúne las tres aplicaciones dentro de una sola disciplina de cierre técnico:

- **En Word:** estilos integrados (`Título 1–3`), saltos de sección con numeración limpia tras la portada y actualización final de la Tabla de contenido mediante **`F9` > *Actualizar toda la tabla*** justo antes de guardar en PDF.
- **En Excel:** datos crudos tabulares limpios sin celdas combinadas ni huecos, referencias fijas con `` `$` `` (`F4`), `BUSCARX` (o `INDICE/COINCIDIR` cuando hay equipos con Excel 2016/2019) y Tablas dinámicas en formato tabular ya ejecutadas con **Actualizar**.
- **En PowerPoint:** diseño uniforme gobernado desde **Patrón de diapositivas**, uso exclusivo de marcadores de posición nativos, ejecución de **Revisar > Comprobar accesibilidad** y comprobación visual del PDF exportado página por página verificando que ninguna gráfica, ecuación o tipografía cambió al abrirlo fuera del editor original.

## Antes y después: ejemplo resuelto

Observemos cómo corrige una presentación grupal de diez diapositivas sobre energías limpias un estudiante universitario diez minutos antes de exportar el archivo definitivo (caso ilustrativo).

**Antes (diseños En blanco + cuadros sueltos + bajo contraste + cero revisión):**

Los tres compañeros armaron diez láminas usando siempre el diseño **En blanco** y dibujando cuadros de texto encima de fotos de internet. La lámina 3 tiene texto blanco encima de nubes claras casi ilegible; las láminas 4 y 5 tienen títulos de distinto tamaño en esquinas distintas; las tres gráficas de Excel pegadas como imagen carecen de *alt text* y dos láminas llevan exactamente el mismo encabezado genérico *"Resultados"*. Al probar la exportación a esquema o pasar el archivo a otro equipo sin esa tipografía instalada, los títulos se desbordan en dos renglones tapando las gráficas.

**Después (Patrón unificado + marcadores nativos + Comprobador de accesibilidad en cero errores):**

El estudiante aplica el flujo oficial documentado por Microsoft Support:

| Ajuste aplicado en PowerPoint | Acción ejecutada en 8 minutos | Mejora técnica obtenida |
| :--- | :--- | :--- |
| **Coherencia desde Patrón** | Abre **Vista > Patrón de diapositivas**, fija tipografía estándar clara (28 pt título / 20 pt cuerpo), alto contraste oscuro sobre fondo claro y logotipo fijo en la esquina superior en la diapositiva maestra. | Todas las diapositivas heredan exactamente la misma ubicación, fuente y tamaño sin mover cuadros a mano. |
| **Migración a marcadores nativos** | Cambia láminas *En blanco* hacia diseños nativos (*Título y objetos* / *Dos objetos*) moviendo títulos y listas dentro de sus marcadores reales. | La *Vista de esquema* muestra las 10 láminas limpias en orden y el orden de lectura queda intacto. |
| **Comprobador de accesibilidad** | Ejecuta **Revisar > Comprobar accesibilidad**: agrega *alt text* descriptivo a las 3 gráficas (*"Gráfica de barras comparando costo por kWh entre 2020 y 2025"*), quita texto blanco sobre cielo sustituyéndolo por recuadro oscuro sólido y diferencia *"Resultados 1/2"* vs. *"Resultados 2/2"*. | Panel en cero *Errores* y cero *Advertencias*; lectura clara desde el fondo del aula y PDF limpio al abrir en cualquier pantalla. |

## Práctica guiada: Auditoría en PowerPoint y Checklist completo de Office

Abre una presentación propia anterior (o una copia de algún trabajo universitario con al menos cuatro diapositivas e imágenes) junto con la lista de verificación completa del módulo.

1. **Audita desde `Vista > Patrón de diapositivas` (4 minutos):** entra a la diapositiva maestra superior, ajusta un color uniforme de título y tipografía base limpia, cierra el patrón y comprueba cuántas láminas cambiaron automáticamente. Detecta si alguna diapositiva usó cuadros dibujados sobre diseño *En blanco* (no cambió con el patrón) y cámbiala a un diseño con marcadores nativos.
2. **Corre `Revisar > Comprobar accesibilidad` (5 minutos):** revisa el panel derecho. Si aparecen imágenes o gráficas bajo **Errores**, añade un *alt text* claro de una oración explicando el dato que aporta (o márcala como decorativa si no comunica información). Corrige al menos una **Advertencia** de contraste u orden de lectura.
3. **Adopta el `CHECKLIST TÉCNICO ANTES DE ENTREGAR EN OFFICE` (3 minutos):** guárdalo como lista de cierre antes de exportar a PDF cualquier documento de Word, libro de Excel o presentación de PowerPoint del semestre.

```text
CHECKLIST TÉCNICO ANTES DE ENTREGAR EN OFFICE (WORD · EXCEL · POWERPOINT)

WORD (REPORTES Y TESIS):
[ ] Encabezados con estilos integrados (Título 1 / Título 2), no solo negrita manual.
[ ] Tabla de contenido automática actualizada (F9) antes de exportar a PDF.
[ ] Saltos de sección configurados si la portada no lleva número de página.

EXCEL (DATOS Y ANÁLISIS):
[ ] Hoja de datos con una sola fila de encabezados, sin celdas combinadas ni filas vacías.
[ ] Referencias absolutas ($) revisadas en fórmulas arrastradas; XLOOKUP (o INDICE/COINCIDIR) en cruces.
[ ] Si hay resumen por categorías, validado con Tabla dinámica.

POWERPOINT (EXPOSICIONES):
[ ] Marcadores de posición nativos y ajustes globales desde Patrón de diapositivas.
[ ] Comprobador de accesibilidad ejecutado (alt text, contraste y orden de lectura revisados).
```

## Cuándo NO aplicar esto

- **No conviertas cada diagrama complejo ilustrado con decenas de flechas superpuestas en treinta marcadores de texto separados intentando forzar plantillas simples:** en láminas puntuales que incluyen un diagrama visual libre muy específico (por ejemplo, un plano arquitectónico anotado o un circuito técnico con rótulos situados), sí conserva los elementos gráficos necesarios agrupados con lógica, añadiendo un título nativo claro arriba en el marcador estándar y redactando un **texto alternativo global descriptivo** más un orden de lectura limpio en el panel de accesibilidad.
- **No dejes fuentes descargadas de sitios raros sin incrustarlas o sin probar el PDF en otro dispositivo:** si usas una tipografía personalizada fuera del paquete estándar de Office y expones en la computadora del salón escolar, al abrir el `.pptx` original se deformarán los saltos de línea; elige tipografías universales limpias desde el Patrón o lleva siempre respaldo exportado en PDF verificado.

## Resumen de bolsillo

- **Gobierna todo desde el Patrón:** Microsoft Support (`support.microsoft.com/powerpoint`) indica ajustar fuentes, colores y ubicación global en **Vista > Patrón de diapositivas** usando marcadores nativos en vez de diseños *En blanco* con cuadros sueltos.
- **Audita antes de exportar:** **Revisar > Comprobar accesibilidad** atrapa imágenes sin *alt text* (Errores), problemas de contraste u orden de lectura (Advertencias) y títulos repetidos o sobrecarga (Sugerencias).
- **Cierre integrado en tres aplicaciones:** estilos y `F9` en Word, tablas limpias con `` `$` ``, `BUSCARX` y Tablas dinámicas actualizadas en Excel, y Patrón + accesibilidad en PowerPoint.

## Autoevaluación

### Pregunta 1

Pregunta: De acuerdo con la documentación oficial de Microsoft PowerPoint, ¿qué problemas provoca construir diapositivas usando el diseño **En blanco** y dibujando cuadros de texto manuales en lugar de usar marcadores de posición nativos?

- [ ] Reduce automáticamente el tamaño del archivo PDF a la mitad sin perder estructura.
- [x] Rompe el orden de lectura en lectores de pantalla, deja esos textos fuera de la Vista de esquema y provoca fallos al exportar notas o documentos de apoyo.
- [ ] Impide insertar gráficas de barras o fotografías en toda la presentación.

Explicación: Los marcadores de posición nativos conectados al Patrón conservan semántica de título/cuerpo, orden lógico para lectores de pantalla y compatibilidad con la Vista de esquema.

### Pregunta 2

Pregunta: Al ejecutar **Revisar > Comprobar accesibilidad** en PowerPoint aparecen **Errores** por imágenes y gráficas sin *alt text* y **Advertencias** por bajo contraste. ¿Qué acción resuelve correctamente ambos avisos?

- [ ] Desactivar el Comprobador de accesibilidad en opciones de Windows antes de guardar.
- [x] Redactar texto alternativo breve describiendo qué dato o escena aporta cada imagen/gráfica (o marcar adornos como decorativos) y ajustar los colores del texto frente al fondo hacia alto contraste.
- [ ] Convertir todas las diapositivas en capturas de pantalla gigantes pegadas como una sola foto sin texto.

Explicación: El texto alternativo transmite la información visual a lectores de pantalla y el ajuste de contraste asegura lectura nítida tanto en dispositivos asistivos como en proyectores de aula.

### Pregunta 3

Pregunta: ¿Cuál combinación de verificaciones finales resume el **cierre técnico correcto en Office** justo antes de subir una entrega académica importante en PDF?

- [ ] Teclear a mano el índice en Word, combinar títulos en la tabla origen de Excel y usar cuadros sueltos sin patrón en PowerPoint.
- [x] Actualizar la tabla de contenido con `F9` tras usar estilos en Word, validar referencias fijas y actualizar Tablas dinámicas en Excel, y confirmar Patrón + Comprobador de accesibilidad en PowerPoint.
- [ ] Cambiar únicamente el nombre del archivo a `FINAL_FINAL_DEFINITIVO.pptx` sin abrir el documento exportado.

Explicación: Estas tres comprobaciones integradas eliminan índices desfasados, fórmulas rotas, datos no refrescados y presentaciones visualmente inconsistentes o inaccesibles.
