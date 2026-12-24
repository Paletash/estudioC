# Base de investigación verificable: Autonomía de la Mano

Este directorio reúne el sustento técnico y académico de los 17 módulos educativos de **Autonomía de la Mano**. El trabajo se divide en 6 lotes para investigar cada bloque con calma, validar fuentes primarias y mantener trazabilidad exacta antes de trasladar el contenido ampliado a la plataforma web.

## Criterios de verificación

Cada afirmación conceptual, método de estudio, recomendación técnica o advertencia de seguridad debe apoyarse en al menos una fuente comprobable perteneciente a tres categorías:

1. **Literatura científica revisada por pares:** Artículos publicados en revistas o congresos académicos con DOI o identificador de archivo abierto (`arXiv`).
2. **Organismos internacionales, normativos o reguladores:** Guías educativas y marcos técnicos publicados por instituciones como UNESCO, NIST, OWASP, RAE o reguladores financieros oficiales.
3. **Documentación técnica oficial:** Guías mantenidas directamente por los autores de cada tecnología o plataforma (OpenAI, Anthropic, Google, Microsoft, etc.).

No se incluyen estadísticas inventadas, citas sin verificar ni enlaces secundarios de blogs sin respaldo primario.

## Avance por lotes (17 módulos)

| Lote | Ruta temática | Módulos incluidos | Estado | Documento |
| :--- | :--- | :--- | :--- | :--- |
| **Lote 1** | Ruta 1: IA y Creación Digital (parte 1) | Para qué sirve cada IA · Creación de prompts · Unir IAs con trabajos y aplicaciones | Completado | [01-para-que-sirve-cada-ia.md](./lote-1-ia/01-para-que-sirve-cada-ia.md), [02-creacion-de-prompts.md](./lote-1-ia/02-creacion-de-prompts.md), [03-unir-ias-con-trabajos-y-aplicaciones.md](./lote-1-ia/03-unir-ias-con-trabajos-y-aplicaciones.md) |
| **Lote 2** | Ruta 1: IA y Creación Digital (parte 2) | Creación de imágenes · Creación de videos · Programación | Completado | [04-creacion-de-imagenes.md](./lote-2-creacion/04-creacion-de-imagenes.md), [05-creacion-de-videos.md](./lote-2-creacion/05-creacion-de-videos.md), [06-programacion.md](./lote-2-creacion/06-programacion.md) |
| **Lote 3** | Ruta 2: Estudio y Academia (parte 1) | Investigación científica · Estudios para exámenes y memorización · Estudio independiente | Completado | [07-investigacion-cientifica.md](./lote-3-estudio/07-investigacion-cientifica.md), [08-estudios-para-examenes-y-memorizacion.md](./lote-3-estudio/08-estudios-para-examenes-y-memorizacion.md), [09-estudio-independiente.md](./lote-3-estudio/09-estudio-independiente.md) |
| **Lote 4** | Ruta 2: Estudio y Academia (parte 2) | Idiomas · Ortografía · Planeación de clases | Completado | [10-idiomas.md](./lote-4-comunicacion-docencia/10-idiomas.md), [11-ortografia.md](./lote-4-comunicacion-docencia/11-ortografia.md), [12-planeacion-de-clases.md](./lote-4-comunicacion-docencia/12-planeacion-de-clases.md) |
| **Lote 5** | Ruta 3: Productividad y Herramientas | Organización del tiempo · Organización y recordatorios · Programa de Office | Completado | [13-organizacion-del-tiempo.md](./lote-5-productividad-office/13-organizacion-del-tiempo.md), [14-organizacion-y-recordatorios.md](./lote-5-productividad-office/14-organizacion-y-recordatorios.md), [15-programa-de-office.md](./lote-5-productividad-office/15-programa-de-office.md) |
| **Lote 6** | Ruta 4: Finanzas Personales | Administración financiera · Estudio de inversión | Completado | [16-administracion-financiera.md](./lote-6-finanzas/16-administracion-financiera.md), [17-estudio-de-inversion.md](./lote-6-finanzas/17-estudio-de-inversion.md) |

## Estructura estándar de cada ficha de investigación

Cada documento de investigación sigue la misma organización para facilitar su revisión y futura integración en `src/data/modules.ts`:

- **Ficha de control:** Slug, ruta, nivel de entrada, objetivo de aprendizaje y alcance real.
- **Desarrollo por unidades:** Cuatro unidades con explicación técnica accesible y fundamento documental.
- **Errores frecuentes y mitos:** Prácticas comunes que generan fallos o falsa sensación de avance.
- **Ejercicios de verificación:** Actividades cortas para que el estudiante compruebe comprensión real.
- **Plantillas y recursos:** Material listo para copiar a la vista pública de la ficha.
- **Fuentes verificables:** Referencias completas con enlace directo y detalle de qué respalda cada fuente.
