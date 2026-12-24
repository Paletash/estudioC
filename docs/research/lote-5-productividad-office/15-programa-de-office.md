# Investigación de módulo: Programa de Office

## Ficha de control

| Campo | Valor |
| :--- | :--- |
| Slug en plataforma | `programa-de-office` |
| Ruta temática | Ruta 3 — Productividad y Herramientas |
| Nivel de entrada | Inicial / Intermedio |
| Audiencia objetivo | Estudiantes de preparatoria, universidad y autodidactas |
| Objetivo operativo | Dominar la estructura profesional en Word, el análisis confiable con `BUSCARX` (`XLOOKUP`) y Tablas dinámicas en Excel, y el diseño accesible mediante Patrón de diapositivas en PowerPoint |

---

## Unidad 1: Microsoft Word — estilos integrados, secciones e índice automático

Muchos estudiantes elaboran reportes de veinte páginas poniendo títulos en negrita a mano y escribiendo el índice página por página al final. En cuanto agregan un párrafo en la página 3, toda la numeración del índice queda mal.

Según la documentación oficial de **Microsoft Support** para Word (`support.microsoft.com/word`):
1. **Estilos integrados antes que formato manual:** Aplica los estilos `Título 1`, `Título 2` y `Título 3` (*Heading 1–3*) en los encabezados de tu documento. Si quieres cambiar fuente o tamaño, modifica el estilo una sola vez y todo el documento se actualiza de forma uniforme.
2. **Tabla de contenido automática:** Ve a **Referencias > Tabla de contenido** y elige un estilo automático. Word lee los estilos de título y construye el índice usando los estilos internos `TOC 1`, `TOC 2` y `TOC 3`. Al terminar de editar el trabajo, basta presionar `F9` o elegir **Actualizar tabla** para refrescar títulos y números de página.
3. **Saltos de sección para numeración limpia:** Para que la portada no lleve número y el contenido empiece en página 1, inserta un **Salto de sección (Página siguiente)** (`Disposición > Saltos`), desactiva **Vincular al anterior** en el pie de página de la nueva sección e inicia la numeración ahí.

---

## Unidad 2: Microsoft Excel — datos tabulares limpios y función `BUSCARX` (`XLOOKUP`)

Antes de escribir cualquier fórmula o gráfica, la documentación oficial de **Microsoft Support** para Excel (`support.microsoft.com/excel`) exige una estructura tabular limpia: **una sola fila de encabezados únicos**, cada fila representando un registro completo, sin filas ni columnas vacías intermedias y sin subtotales mezclados dentro de la tabla de origen.

Para cruzar información entre tablas (por ejemplo, traer calificaciones, precios o nombres desde otra hoja), Microsoft recomienda **`BUSCARX` (`XLOOKUP`)** como sucesora moderna y más segura de `BUSCARV` (`VLOOKUP`), `BUSCARH` e `INDICE/COINCIDIR`:

```excel
=XLOOKUP(lookup_value, lookup_array, return_array, [if_not_found], [match_mode], [search_mode])
```

Ventajas clave documentadas por Microsoft:
- Busca en cualquier dirección (izquierda, derecha, arriba o abajo), sin depender de contar columnas ni de que el dato buscado esté en la primera columna.
- Usa coincidencia exacta (`0`) por defecto (a diferencia de `BUSCARV`, que usaba coincidencia aproximada si omitías el cuarto argumento).
- Permite definir el texto o valor de `[if_not_found]` dentro de la misma fórmula, evitando envolverla en `SI.ERROR`.
- **Nota de compatibilidad:** `XLOOKUP` (`BUSCARX`) está disponible en Excel para Microsoft 365, Excel 2021, Excel 2024 y Excel para la Web; **no** existe en Excel 2016 ni Excel 2019 (donde se recurre a `INDICE/COINCIDIR`).

Complementa esto con seis funciones esenciales escolares (`SUMA`, `PROMEDIO`, `SI`, `CONTAR.SI`, `SUMAR.SI.CONJUNTO`) y referencias absolutas con signo `$` (`$B$2:$B$50`) cuando arrastres fórmulas.

---

## Unidad 3: Tablas dinámicas (*PivotTables*) en Excel

Cuando necesitas resumir cientos de filas (encuestas escolares, gastos del semestre o registros de laboratorio), escribir decenas de fórmulas manuales propicia errores. De acuerdo con **Microsoft Support**, una **Tabla dinámica** permite calcular, resumir y comparar grandes conjuntos de datos en segundos sin alterar la tabla original:

1. Selecciona una celda dentro de tu tabla limpia y ve a **Insertar > Tabla dinámica** (en hoja nueva o existente).
2. Arrastra campos en el panel de **Campos de tabla dinámica** hacia cuatro áreas:
   - **Filtros:** Segmentan todo el reporte por un criterio global (por ejemplo, semestre o carrera).
   - **Filas:** Muestran categorías verticalmente.
   - **Columnas:** Muestran categorías en encabezados horizontales.
   - **Valores:** Agregan los datos numéricos (Suma, Promedio, Recuento, Máximo o Mínimo).
3. En **Diseño > Diseño de informe** puedes cambiar entre formato **Compacto** (por defecto), **Esquema** o **Tabular** según si vas a copiar el resumen a un reporte formal.

---

## Unidad 4: Microsoft PowerPoint — Patrón de diapositivas y accesibilidad

Para crear presentaciones limpias, coherentes y legibles para cualquier persona, la documentación oficial de **Microsoft Support** para PowerPoint (`support.microsoft.com/powerpoint`) destaca dos herramientas poco aprovechadas por estudiantes:

1. **Patrón de diapositivas (*Slide Master*) y marcadores nativos:** En **Vista > Patrón de diapositivas** defines tipografías, colores, logotipos y posiciones de títulos para toda la presentación de una sola vez. Microsoft advierte explícitamente contra el hábito de crear todas las diapositivas usando diseños **En blanco** y dibujando cuadros de texto manualmente: los cuadros dibujados a mano rompen el orden de lectura para lectores de pantalla, quedan fuera de la vista de esquema y fallan al exportar documentos de apoyo.
2. **Comprobador de accesibilidad (`Revisar > Comprobar accesibilidad`):** Analiza la presentación y clasifica hallazgos en **Errores** (como imágenes o gráficas sin texto alternativo *alt text*), **Advertencias** (bajo contraste entre texto y fondo o desorden de lectura) y **Sugerencias**, ofreciendo correcciones guiadas en el panel derecho antes de entregar o exportar a PDF.

---

## Errores frecuentes y mitos

- **Mito: "Para hacer un índice en Word hay que usar tabulaciones o puntitos manuales."** Falso. Usar estilos de título y tabla de contenido automática evita desajustes cada vez que editas el documento.
- **Error: Combinar celdas en tablas de Excel que luego quieres filtrar o analizar.** Las celdas combinadas rompen ordenamientos, fórmulas de rango y Tablas dinámicas; usa formato visual limpio sin combinar celdas en hojas de datos.
- **Error: Construir diapositivas con cuadros de texto sueltos sobre fondos con poco contraste.** Dificulta la lectura desde el fondo del salón y rompe la accesibilidad.

---

## Ejercicios de verificación para el estudiante

1. **Índice automático en Word (5 minutos):** Toma un trabajo escolar previo, aplica `Título 1` y `Título 2` en cinco apartados, inserta una Tabla de contenido en la primera página, mueve un párrafo para cambiar el salto de página y actualiza el índice con `F9`.
2. **Tabla limpia + Tabla dinámica en Excel:** Crea una tabla de 15 registros simulados (Fecha, Categoría, Materia, Horas o Monto) sin celdas combinadas ni filas vacías, inserta una Tabla dinámica para resumir totales por Categoría y comprueba el resultado con una fórmula `SUMAR.SI`.
3. **Auditoría en PowerPoint:** Abre una presentación tuya y ejecuta **Revisar > Comprobar accesibilidad**. Corrige todas las imágenes sin texto alternativo y cualquier advertencia de contraste u orden de lectura.

---

## Plantilla lista para la web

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

---

## Fuentes verificables

1. **Microsoft Support.** *Insertar una tabla de contenido y uso de estilos en Microsoft Word*. https://support.microsoft.com/word  
   *Qué respalda:* Creación de tablas de contenido automáticas a partir de estilos de título (`Heading 1–3`), estilos `TOC` y actualización mediante `F9`.
2. **Microsoft Support.** *Función BUSCARX (XLOOKUP) y Tablas dinámicas (PivotTables) en Microsoft Excel*. https://support.microsoft.com/excel  
   *Qué respalda:* Sintaxis completa, coincidencia exacta por defecto y matriz de compatibilidad de `XLOOKUP`, así como requisitos de datos limpios y cuadrantes de Tablas dinámicas.
3. **Microsoft Support.** *Uso del Patrón de diapositivas (Slide Master) y Comprobador de accesibilidad en PowerPoint*. https://support.microsoft.com/powerpoint  
   *Qué respalda:* Importancia de marcadores de posición nativos frente a cuadros manuales en diseños en blanco y flujo de revisión del Comprobador de accesibilidad.
