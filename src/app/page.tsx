import Link from "next/link";
import { LEARNING_ROUTES } from "@/data/routes";
import { getFeaturedModules, getModulesByRoute } from "@/data/modules";
import { getAllModuleSourceCounts } from "@/lib/researchLoader";
import {
  getAllModuleCourseDurations,
  getAllModuleLessonCounts,
} from "@/lib/courseLoader";
import { ModuleCard } from "@/components/ModuleCard";
import { HomeHeroPreview } from "@/components/HomeHeroPreview";

export default function HomePage() {
  const featuredModules = getFeaturedModules();
  const sourceCounts = getAllModuleSourceCounts();
  const lessonCounts = getAllModuleLessonCounts();
  const courseDurations = getAllModuleCourseDurations();

  return (
    <div>
      {/* 1. HERO ASIMÉTRICO */}
      <section className="mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6 lg:pt-16 lg:pb-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center rounded-full border border-border-subtle bg-surface px-3.5 py-1 text-xs font-medium text-ink-muted">
              Para preparatoria, universidad y estudio independiente
            </p>

            <h1 className="mt-5 font-serif text-4xl font-semibold tracking-tight text-ink sm:text-5xl leading-[1.12]">
              Aprende a usar la IA, organizar tu estudio y manejar tus finanzas en
              un solo lugar.
            </h1>

            <p className="mt-5 max-w-xl text-base text-ink-muted sm:text-lg leading-relaxed">
              Guías concretas respaldadas por fuentes académicas y documentación
              oficial, con ejercicios de práctica y plantillas listas para tus
              clases, exámenes y proyectos diarios.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/catalogo"
                className="inline-flex items-center justify-center rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-white hover:bg-accent-hover active:scale-[0.98] transition-all"
              >
                Explorar catálogo gratis
              </Link>
              <a
                href="#como-funciona"
                className="inline-flex items-center justify-center rounded-lg border border-border-subtle bg-surface px-5 py-3 text-sm font-medium text-ink hover:border-border-strong transition-colors"
              >
                Ver cómo funciona
              </a>
            </div>

            <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-border-subtle pt-6 max-w-md">
              <div>
                <dt className="text-xs text-ink-muted">Módulos base</dt>
                <dd className="mt-0.5 font-serif text-2xl font-semibold text-ink">
                  17
                </dd>
              </div>
              <div>
                <dt className="text-xs text-ink-muted">Rutas claras</dt>
                <dd className="mt-0.5 font-serif text-2xl font-semibold text-ink">
                  4
                </dd>
              </div>
              <div>
                <dt className="text-xs text-ink-muted">Acceso inicial</dt>
                <dd className="mt-0.5 font-serif text-2xl font-semibold text-ink">
                  Gratis
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-5">
            <HomeHeroPreview
              lessonCounts={lessonCounts}
              courseDurations={courseDurations}
            />
          </div>
        </div>
      </section>

      {/* 2. MAPA DE LAS 4 RUTAS */}
      <section className="border-y border-border-subtle bg-surface py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
              Estructura temática
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-ink sm:text-4xl">
              Cuatro rutas para cubrir lo que la escuela no siempre enseña.
            </h2>
            <p className="mt-3 text-base text-ink-muted">
              Cada ruta agrupa módulos independientes para que vayas directo al
              tema que necesitas resolver esta semana.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {LEARNING_ROUTES.map((route) => {
              const count = getModulesByRoute(route.id).length;
              return (
                <article
                  key={route.id}
                  className="editorial-card rounded-xl p-6 flex flex-col justify-between bg-paper"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className="inline-flex items-center rounded-md px-2.5 py-1 text-xs font-semibold"
                        style={{
                          backgroundColor: route.badgeBg,
                          color: route.badgeText,
                        }}
                      >
                        Ruta {route.order}
                      </span>
                      <span className="text-xs font-medium text-ink-muted">
                        {count} {count === 1 ? "módulo" : "módulos"}
                      </span>
                    </div>

                    <h3 className="mt-4 font-serif text-2xl font-semibold text-ink">
                      {route.title}
                    </h3>

                    <p className="mt-2.5 text-sm text-ink-muted leading-relaxed">
                      {route.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-border-subtle flex items-center justify-between">
                    <Link
                      href={`/catalogo?ruta=${route.id}`}
                      className="text-sm font-semibold text-accent hover:text-accent-hover transition-colors"
                    >
                      Ver módulos de esta ruta
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. MÓDULOS DE ARRANQUE RÁPIDO */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
              Selección inicial
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-ink sm:text-4xl">
              Por dónde empezar hoy
            </h2>
            <p className="mt-2 text-base text-ink-muted">
              Cuatro guías breves pensadas para resolver pendientes reales esta
              misma semana.
            </p>
          </div>
          <Link
            href="/catalogo"
            className="text-sm font-semibold text-accent hover:text-accent-hover transition-colors"
          >
            Ver los 17 módulos
          </Link>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featuredModules.map((mod) => (
            <ModuleCard
              key={mod.slug}
              moduleItem={mod}
              sourceCount={sourceCounts[mod.slug]}
              lessonCount={lessonCounts[mod.slug]}
            />
          ))}
        </div>
      </section>

      {/* 4. CÓMO FUNCIONA */}
      <section
        id="como-funciona"
        className="border-y border-border-subtle bg-surface py-16 lg:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
              Metodología simple
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-ink sm:text-4xl">
              Del tema al resultado en tres pasos.
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-border-subtle bg-paper p-6">
              <span className="font-mono text-sm font-semibold text-accent">
                01
              </span>
              <h3 className="mt-3 font-serif text-xl font-semibold text-ink">
                Elige una ruta o busca tu tema
              </h3>
              <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                Filtra por nivel o palabra clave para ir directo a lo que te
                toca entregar o estudiar hoy.
              </p>
            </div>

            <div className="rounded-xl border border-border-subtle bg-paper p-6">
              <span className="font-mono text-sm font-semibold text-accent">
                02
              </span>
              <h3 className="mt-3 font-serif text-xl font-semibold text-ink">
                Sigue la guía y aplica la plantilla
              </h3>
              <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                Cada ficha incluye unidades cortas, herramientas recomendadas y
                un recurso práctico copiable.
              </p>
            </div>

            <div className="rounded-xl border border-border-subtle bg-paper p-6">
              <span className="font-mono text-sm font-semibold text-accent">
                03
              </span>
              <h3 className="mt-3 font-serif text-xl font-semibold text-ink">
                Guarda tu avance en tu cuenta
              </h3>
              <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                Marca módulos como pendientes, en curso o completados para
                retomar exactamente donde te quedaste.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. ACCESO GRATUITO Y ANTICIPO DE PLANES */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
        <div className="rounded-2xl border border-border-subtle bg-surface p-7 sm:p-10 grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              Acceso de lanzamiento
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-ink">
              Gratis para empezar, preparado para crecer contigo.
            </h2>
            <p className="mt-3 text-base text-ink-muted leading-relaxed">
              Hoy puedes consultar los 17 módulos base y guardar tu progreso sin
              tarjeta ni pagos. Más adelante sumaremos plantillas avanzadas y
              flujos extendidos como opciones en Planes.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/planes"
                className="inline-flex items-center justify-center rounded-lg border border-border-subtle bg-paper px-4 py-2.5 text-sm font-medium text-ink hover:border-border-strong transition-colors"
              >
                Conocer planes futuros
              </Link>
              <Link
                href="/cuenta?mode=register"
                className="inline-flex items-center justify-center rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-white hover:bg-accent-hover transition-colors"
              >
                Crear cuenta gratuita
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-xl border border-border-subtle bg-paper p-6">
            <div className="flex items-center justify-between">
              <span className="font-serif text-xl font-semibold text-ink">
                Plan Estudiante
              </span>
              <span className="rounded-md bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800">
                Gratis · Activo
              </span>
            </div>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-muted">
              <li>17 módulos educativos disponibles sin límite</li>
              <li>Guardado y seguimiento de progreso en tu cuenta</li>
              <li>Recursos y plantillas base copiables</li>
              <li>Sin tarjeta bancaria ni cobros automáticos</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 6. CIERRE */}
      <section className="mx-auto max-w-6xl px-4 pb-6 sm:px-6">
        <div className="border-t border-border-subtle pt-12 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-ink sm:text-3xl">
              Arma tu ruta de estudio hoy mismo.
            </h2>
            <p className="mt-1.5 text-sm text-ink-muted">
              Explora los módulos o crea tu cuenta en menos de un minuto.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/cuenta?mode=register"
              className="inline-flex items-center justify-center rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent-hover transition-colors"
            >
              Crear cuenta gratuita
            </Link>
            <Link
              href="/catalogo"
              className="inline-flex items-center justify-center rounded-lg border border-border-subtle bg-surface px-5 py-2.5 text-sm font-medium text-ink hover:border-border-strong transition-colors"
            >
              Ir al catálogo
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
