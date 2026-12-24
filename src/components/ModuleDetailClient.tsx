"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  ArrowRight,
  Bookmark,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Copy,
  ExternalLink,
  ShieldCheck,
} from "lucide-react";
import {
  CourseLessonSummary,
  CourseModule,
  ModuleResearchData,
  ModuleStatus,
} from "@/types/platform";
import { getRouteById } from "@/data/routes";
import { RouteBadge } from "@/components/RouteBadge";
import { ModuleCard } from "@/components/ModuleCard";
import { InlineRichText, RichBlocks } from "@/components/RichText";
import { useAccount } from "@/context/AccountContext";

interface ModuleDetailClientProps {
  moduleItem: CourseModule;
  relatedModules: CourseModule[];
  research: ModuleResearchData | null;
  courseLessons?: CourseLessonSummary[];
}

const STATUS_OPTIONS: { value: ModuleStatus; label: string }[] = [
  { value: "pendiente", label: "Pendiente" },
  { value: "en-curso", label: "En curso" },
  { value: "completado", label: "Completado" },
];

function formatHostname(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export function ModuleDetailClient({
  moduleItem,
  relatedModules,
  research,
  courseLessons = [],
}: ModuleDetailClientProps) {
  const router = useRouter();
  const { account, hydrated, toggleSaveModule, setModuleStatus } = useAccount();
  const route = getRouteById(moduleItem.routeId);

  const unitNumbers = research
    ? research.units.map((u) => u.number)
    : moduleItem.units.map((u) => u.number);

  const [openUnits, setOpenUnits] = useState<string[]>(() =>
    unitNumbers[0] ? [unitNumbers[0]] : []
  );
  const [checkedExercises, setCheckedExercises] = useState<number[]>([]);
  const [copied, setCopied] = useState(false);
  const [actionNotice, setActionNotice] = useState<string | null>(null);

  const progress = hydrated ? account?.progress[moduleItem.slug] : undefined;
  const isSaved = Boolean(progress?.saved);
  const currentStatus: ModuleStatus = progress?.status ?? "pendiente";
  const completedLessonSlugs = progress?.completedLessons ?? [];
  const completedLessonsCount = completedLessonSlugs.filter((slug) =>
    courseLessons.some((l) => l.slug === slug)
  ).length;
  const hasFullCourse = courseLessons.length > 0;
  const totalCourseMinutes = courseLessons.reduce((acc, lesson) => {
    const match = lesson.duration.match(/(\d+)/);
    return acc + (match ? Number(match[1]) : 0);
  }, 0);
  const nextResumeLesson =
    courseLessons.find((l) => !completedLessonSlugs.includes(l.slug)) ??
    courseLessons[0];

  const resourceContent =
    research?.templateContent ?? moduleItem.resource.content;

  const allUnitsOpen =
    unitNumbers.length > 0 && openUnits.length === unitNumbers.length;

  const toggleUnit = (num: string) => {
    setOpenUnits((prev) =>
      prev.includes(num) ? prev.filter((item) => item !== num) : [...prev, num]
    );
  };

  const toggleAllUnits = () => {
    setOpenUnits(allUnitsOpen ? [] : unitNumbers);
  };

  const toggleExercise = (idx: number) => {
    setCheckedExercises((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const handleToggleSave = () => {
    if (!account) {
      router.push(`/cuenta?mode=register&next=/modulos/${moduleItem.slug}`);
      return;
    }
    toggleSaveModule(moduleItem.slug);
    setActionNotice(
      isSaved
        ? "Módulo quitado de tu lista guardada."
        : "Módulo guardado en tu cuenta."
    );
    setTimeout(() => setActionNotice(null), 2200);
  };

  const handleStatusChange = (status: ModuleStatus) => {
    if (!account) {
      router.push(`/cuenta?mode=register&next=/modulos/${moduleItem.slug}`);
      return;
    }
    setModuleStatus(moduleItem.slug, status);
    setActionNotice("Estado de avance actualizado.");
    setTimeout(() => setActionNotice(null), 2200);
  };

  const handleCopyResource = async () => {
    try {
      await navigator.clipboard.writeText(resourceContent);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const sourceCount = research?.sources.length ?? 0;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-12">
      {/* Breadcrumb */}
      <nav aria-label="Ruta de navegación" className="text-xs text-ink-muted">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/catalogo" className="hover:text-accent transition-colors">
              Catálogo
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link
              href={`/catalogo?ruta=${route.id}`}
              className="hover:text-accent transition-colors"
            >
              {route.shortTitle}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-ink font-medium truncate max-w-[240px] sm:max-w-none">
            {moduleItem.title}
          </li>
        </ol>
      </nav>

      <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:items-start">
        {/* Columna principal de lectura */}
        <article className="lg:col-span-8 max-w-[740px]">
          <header className="border-b border-border-subtle pb-7">
            <div className="flex flex-wrap items-center gap-2.5">
              <RouteBadge routeId={moduleItem.routeId} />
              {sourceCount > 0 && (
                <a
                  href="#fuentes-verificables"
                  className="inline-flex items-center gap-1.5 rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-800 hover:bg-emerald-100 transition-colors"
                >
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  Verificado · {sourceCount} fuentes primarias
                </a>
              )}
              <span className="text-xs text-ink-muted">
                Nivel: {moduleItem.level}
              </span>
              <span className="text-xs text-ink-muted">·</span>
              <span className="text-xs text-ink-muted">
                Formato: {moduleItem.format}
              </span>
              <span className="text-xs text-ink-muted">·</span>
              <span className="text-xs text-ink-muted">
                {hasFullCourse && totalCourseMinutes > 0
                  ? `Curso: ${courseLessons.length} lecciones (~${totalCourseMinutes} min)`
                  : `Lectura y práctica: ${moduleItem.readTime}`}
              </span>
            </div>

            <h1 className="mt-4 font-serif text-3xl font-semibold text-ink sm:text-4xl leading-tight">
              {moduleItem.title}
            </h1>

            <p className="mt-4 text-base text-ink-muted sm:text-lg leading-relaxed">
              {moduleItem.objective}
            </p>

            <p className="mt-3 text-xs text-ink-muted">
              Última actualización: {moduleItem.updatedAt}
            </p>
          </header>

          {research?.educationalNotice && (
            <div
              role="note"
              className="mt-6 rounded-xl border border-amber-200 bg-amber-50/70 px-4 py-3.5 text-xs sm:text-sm text-amber-950 leading-relaxed"
            >
              <strong className="font-semibold">Aviso educativo:</strong>{" "}
              {research.educationalNotice}
            </div>
          )}

          {/* Qué vas a aprender */}
          <section aria-labelledby="que-aprenderas" className="mt-8">
            <h2
              id="que-aprenderas"
              className="font-serif text-2xl font-semibold text-ink"
            >
              Qué vas a aprender
            </h2>
            <ul className="mt-4 space-y-2.5 rounded-xl border border-border-subtle bg-surface p-5 sm:p-6">
              {moduleItem.learningOutcomes.map((outcome, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 text-sm text-ink leading-relaxed"
                >
                  <span
                    aria-hidden="true"
                    className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-subtle text-xs font-semibold text-ink"
                  >
                    {index + 1}
                  </span>
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Temario desarrollado por unidades o lecciones completas */}
          {hasFullCourse ? (
            <section aria-labelledby="temario-unidades" className="mt-10">
              <div className="rounded-2xl border border-border-subtle bg-surface p-5 sm:p-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                      Curso completo paso a paso
                    </p>
                    <h2
                      id="temario-unidades"
                      className="mt-1 font-serif text-2xl font-semibold text-ink"
                    >
                      Ruta de {courseLessons.length} lecciones
                    </h2>
                    <p className="mt-1 text-xs text-ink-muted">
                      {completedLessonsCount} de {courseLessons.length}{" "}
                      lecciones completadas · Cada lección incluye ejemplo
                      resuelto, práctica guiada y autoevaluación.
                    </p>
                  </div>

                  {nextResumeLesson && (
                    <Link
                      href={`/modulos/${moduleItem.slug}/${nextResumeLesson.slug}`}
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-xs font-semibold text-white hover:bg-accent-hover transition-colors shrink-0"
                    >
                      <span>
                        {completedLessonsCount > 0
                          ? `Continuar en Lección ${nextResumeLesson.number}`
                          : `Comenzar curso (Lección ${nextResumeLesson.number})`}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  )}
                </div>

                <div
                  className="mt-4 h-2 w-full overflow-hidden rounded-full bg-paper border border-border-subtle"
                  aria-label={`Avance en el curso: ${completedLessonsCount} de ${courseLessons.length} lecciones`}
                >
                  <div
                    className="h-full bg-accent transition-all"
                    style={{
                      width: `${Math.round(
                        (completedLessonsCount / courseLessons.length) * 100
                      )}%`,
                    }}
                  />
                </div>

                <div className="mt-5 space-y-3">
                  {courseLessons.map((lesson) => {
                    const done = completedLessonSlugs.includes(lesson.slug);
                    return (
                      <article
                        key={lesson.slug}
                        className={`rounded-xl border p-4 sm:p-5 transition-colors ${
                          done
                            ? "border-emerald-300 bg-emerald-50/40"
                            : "border-border-subtle bg-paper/60 hover:border-border-strong"
                        }`}
                      >
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                          <div>
                            <div className="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
                              <span className="font-mono font-semibold text-accent">
                                Lección {lesson.number}
                              </span>
                              <span>·</span>
                              <span>{lesson.duration}</span>
                              {lesson.questionCount > 0 && (
                                <>
                                  <span>·</span>
                                  <span>
                                    {lesson.questionCount} preguntas de repaso
                                  </span>
                                </>
                              )}
                              {done && (
                                <span className="inline-flex items-center gap-1 rounded-md bg-emerald-100 px-2 py-0.5 text-[11px] font-semibold text-emerald-800">
                                  <CheckCircle2
                                    className="h-3 w-3"
                                    aria-hidden="true"
                                  />
                                  Completada
                                </span>
                              )}
                            </div>

                            <h3 className="mt-1.5 font-serif text-lg sm:text-xl font-semibold text-ink">
                              <Link
                                href={`/modulos/${moduleItem.slug}/${lesson.slug}`}
                                className="hover:text-accent transition-colors"
                              >
                                {lesson.title}
                              </Link>
                            </h3>
                            <p className="mt-1 text-sm text-ink-muted leading-relaxed">
                              {lesson.summary}
                            </p>
                          </div>

                          <Link
                            href={`/modulos/${moduleItem.slug}/${lesson.slug}`}
                            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-border-subtle bg-surface px-3.5 py-2 text-xs font-semibold text-ink hover:border-border-strong transition-colors shrink-0"
                          >
                            <span>{done ? "Repasar lección" : "Abrir lección"}</span>
                            <ArrowRight
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          </Link>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            </section>
          ) : (
            <section aria-labelledby="temario-unidades" className="mt-10">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2
                  id="temario-unidades"
                  className="font-serif text-2xl font-semibold text-ink"
                >
                  Desarrollo por unidades
                </h2>
                <button
                  type="button"
                  onClick={toggleAllUnits}
                  className="text-xs font-semibold text-accent hover:text-accent-hover cursor-pointer"
                >
                  {allUnitsOpen ? "Contraer todas" : "Expandir todas"}
                </button>
              </div>

              <div className="mt-4 space-y-3">
                {research && research.units.length > 0
                  ? research.units.map((unit) => {
                      const isOpen = openUnits.includes(unit.number);
                      const panelId = `unidad-panel-${unit.number}`;
                      return (
                        <div
                          key={unit.number}
                          className="rounded-xl border border-border-subtle bg-surface overflow-hidden"
                        >
                          <button
                            type="button"
                            aria-expanded={isOpen}
                            aria-controls={panelId}
                            onClick={() => toggleUnit(unit.number)}
                            className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left hover:bg-paper/60 transition-colors cursor-pointer"
                          >
                            <div className="flex items-baseline gap-3">
                              <span className="font-mono text-xs font-semibold text-accent">
                                {unit.number}
                              </span>
                              <span className="font-serif text-lg font-semibold text-ink">
                                {unit.title}
                              </span>
                            </div>
                            {isOpen ? (
                              <ChevronUp
                                className="h-4 w-4 shrink-0 text-ink-muted"
                                aria-hidden="true"
                              />
                            ) : (
                              <ChevronDown
                                className="h-4 w-4 shrink-0 text-ink-muted"
                                aria-hidden="true"
                              />
                            )}
                          </button>

                          {isOpen && (
                            <div
                              id={panelId}
                              className="border-t border-border-subtle bg-paper/40 px-5 py-5"
                            >
                              <RichBlocks blocks={unit.blocks} />
                            </div>
                          )}
                        </div>
                      );
                    })
                  : moduleItem.units.map((unit) => {
                      const isOpen = openUnits.includes(unit.number);
                      const panelId = `unidad-panel-${unit.number}`;
                      return (
                        <div
                          key={unit.number}
                          className="rounded-xl border border-border-subtle bg-surface overflow-hidden"
                        >
                          <button
                            type="button"
                            aria-expanded={isOpen}
                            aria-controls={panelId}
                            onClick={() => toggleUnit(unit.number)}
                            className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left hover:bg-paper/60 transition-colors cursor-pointer"
                          >
                            <div className="flex items-baseline gap-3">
                              <span className="font-mono text-xs font-semibold text-accent">
                                {unit.number}
                              </span>
                              <span className="font-serif text-lg font-semibold text-ink">
                                {unit.title}
                              </span>
                            </div>
                            {isOpen ? (
                              <ChevronUp
                                className="h-4 w-4 shrink-0 text-ink-muted"
                                aria-hidden="true"
                              />
                            ) : (
                              <ChevronDown
                                className="h-4 w-4 shrink-0 text-ink-muted"
                                aria-hidden="true"
                              />
                            )}
                          </button>

                          {isOpen && (
                            <div
                              id={panelId}
                              className="border-t border-border-subtle bg-paper/40 px-5 py-4"
                            >
                              <p className="text-sm text-ink leading-relaxed">
                                {unit.summary}
                              </p>
                              <ul className="mt-3 space-y-1.5 list-disc pl-5 text-sm text-ink-muted">
                                {unit.keyPoints.map((point, idx) => (
                                  <li key={idx}>{point}</li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      );
                    })}
              </div>
            </section>
          )}

          {/* Errores frecuentes y mitos */}
          {research && research.commonMistakes.length > 0 && (
            <section aria-labelledby="errores-frecuentes" className="mt-10">
              <div className="flex items-center gap-2">
                <AlertTriangle
                  className="h-5 w-5 text-amber-700"
                  aria-hidden="true"
                />
                <h2
                  id="errores-frecuentes"
                  className="font-serif text-2xl font-semibold text-ink"
                >
                  Errores frecuentes y mitos
                </h2>
              </div>
              <div className="mt-4 space-y-3">
                {research.commonMistakes.map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-border-subtle bg-surface p-4 sm:p-5"
                  >
                    <p className="text-sm font-semibold text-ink">
                      <InlineRichText text={item.title} />
                    </p>
                    <p className="mt-1.5 text-sm text-ink-muted leading-relaxed">
                      <InlineRichText text={item.detail} />
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Ejercicios de verificación */}
          {research && research.exercises.length > 0 && (
            <section aria-labelledby="ejercicios-verificacion" className="mt-10">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2
                  id="ejercicios-verificacion"
                  className="font-serif text-2xl font-semibold text-ink"
                >
                  Ejercicios de verificación
                </h2>
                <span className="text-xs text-ink-muted">
                  {checkedExercises.length} de {research.exercises.length}{" "}
                  completados en esta sesión
                </span>
              </div>
              <div className="mt-4 space-y-3">
                {research.exercises.map((exercise, idx) => {
                  const done = checkedExercises.includes(idx);
                  return (
                    <label
                      key={idx}
                      className={`flex items-start gap-3 rounded-xl border p-4 sm:p-5 transition-colors cursor-pointer ${
                        done
                          ? "border-emerald-300 bg-emerald-50/40"
                          : "border-border-subtle bg-surface hover:border-border-strong"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={done}
                        onChange={() => toggleExercise(idx)}
                        className="mt-1 h-4 w-4 rounded border-border-strong accent-accent shrink-0"
                      />
                      <div>
                        <p className="text-sm font-semibold text-ink">
                          {idx + 1}. <InlineRichText text={exercise.title} />
                        </p>
                        <p className="mt-1 text-sm text-ink-muted leading-relaxed">
                          <InlineRichText text={exercise.detail} />
                        </p>
                      </div>
                    </label>
                  );
                })}
              </div>
            </section>
          )}

          {/* Herramientas recomendadas */}
          <section aria-labelledby="herramientas-recomendadas" className="mt-10">
            <h2
              id="herramientas-recomendadas"
              className="font-serif text-2xl font-semibold text-ink"
            >
              Herramientas e IAs recomendadas
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {moduleItem.tools.map((tool) => (
                <div
                  key={tool.name}
                  className="rounded-xl border border-border-subtle bg-surface p-4"
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                    {tool.category}
                  </p>
                  <p className="mt-1 font-serif text-lg font-semibold text-ink">
                    {tool.name}
                  </p>
                  <p className="mt-1.5 text-sm text-ink-muted leading-relaxed">
                    {tool.bestFor}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Recurso práctico de muestra */}
          <section aria-labelledby="recurso-practico" className="mt-10">
            <div className="rounded-xl border border-border-subtle bg-surface p-5 sm:p-6">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-accent">
                    {moduleItem.resource.type}
                  </span>
                  <h2
                    id="recurso-practico"
                    className="mt-1 font-serif text-xl font-semibold text-ink"
                  >
                    {moduleItem.resource.title}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={handleCopyResource}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-border-subtle bg-paper px-3.5 py-2 text-xs font-semibold text-ink hover:border-border-strong transition-colors cursor-pointer shrink-0"
                >
                  {copied ? (
                    <>
                      <Check
                        className="h-3.5 w-3.5 text-emerald-700"
                        aria-hidden="true"
                      />
                      Copiado
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copiar recurso
                    </>
                  )}
                </button>
              </div>

              <p className="mt-2 text-sm text-ink-muted">
                {moduleItem.resource.description}
              </p>

              <pre className="mt-4 overflow-x-auto rounded-lg border border-border-subtle bg-paper p-4 font-mono text-xs leading-relaxed text-ink whitespace-pre-wrap">
                {resourceContent}
              </pre>
            </div>
          </section>

          {/* Fuentes verificables */}
          {research && research.sources.length > 0 && (
            <section
              id="fuentes-verificables"
              aria-labelledby="titulo-fuentes-verificables"
              className="mt-10"
            >
              <div className="rounded-2xl border border-border-subtle bg-surface p-5 sm:p-6">
                <div className="flex items-center gap-2">
                  <ShieldCheck
                    className="h-5 w-5 text-emerald-700"
                    aria-hidden="true"
                  />
                  <h2
                    id="titulo-fuentes-verificables"
                    className="font-serif text-2xl font-semibold text-ink"
                  >
                    Fuentes verificables
                  </h2>
                </div>
                <p className="mt-2 text-xs sm:text-sm text-ink-muted">
                  Referencias primarias revisadas por pares, documentación
                  oficial y organismos normativos que respaldan este módulo.
                </p>

                <ol className="mt-5 space-y-4 divide-y divide-border-subtle">
                  {research.sources.map((src) => (
                    <li key={src.index} className="pt-4 first:pt-0">
                      <p className="text-sm text-ink leading-relaxed">
                        <span className="font-mono text-xs font-semibold text-ink-muted mr-2">
                          [{src.index}]
                        </span>
                        <InlineRichText text={src.citation} />
                      </p>

                      {src.supports && (
                        <p className="mt-1.5 text-xs text-ink-muted leading-relaxed pl-6">
                          <strong className="font-semibold text-ink">
                            Qué respalda:
                          </strong>{" "}
                          <InlineRichText text={src.supports} />
                        </p>
                      )}

                      {src.urls.length > 0 && (
                        <div className="mt-2.5 flex flex-wrap gap-2 pl-6">
                          {src.urls.map((url) => (
                            <a
                              key={url}
                              href={url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-md border border-border-subtle bg-paper px-2.5 py-1 text-xs font-medium text-accent hover:border-border-strong hover:text-accent-hover transition-colors"
                            >
                              <span>Abrir fuente ({formatHostname(url)})</span>
                              <ExternalLink
                                className="h-3 w-3"
                                aria-hidden="true"
                              />
                            </a>
                          ))}
                        </div>
                      )}
                    </li>
                  ))}
                </ol>
              </div>
            </section>
          )}
        </article>

        {/* Barra lateral de acciones del estudiante */}
        <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
          <div className="rounded-2xl border border-border-subtle bg-surface p-5 sm:p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
              Tu seguimiento
            </p>
            <h2 className="mt-1.5 font-serif text-xl font-semibold text-ink">
              Guarda este módulo
            </h2>
            <p className="mt-1.5 text-sm text-ink-muted">
              {hydrated && account
                ? "Marca tu progreso para retomarlo rápido desde Mi cuenta."
                : "Crea una cuenta gratuita en un paso para guardar módulos y marcar tu avance."}
            </p>

            <button
              type="button"
              onClick={handleToggleSave}
              aria-pressed={isSaved}
              className={`mt-5 flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-all cursor-pointer active:scale-[0.98] ${
                isSaved
                  ? "border border-accent/30 bg-blue-50 text-accent hover:bg-blue-100"
                  : "bg-accent text-white hover:bg-accent-hover"
              }`}
            >
              {isSaved ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  Guardado en mi cuenta
                </>
              ) : (
                <>
                  <Bookmark className="h-4 w-4" aria-hidden="true" />
                  Guardar en mi cuenta
                </>
              )}
            </button>

            <div className="mt-5 pt-5 border-t border-border-subtle">
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted mb-2.5">
                Estado del módulo
              </p>
              <div className="grid grid-cols-3 gap-2">
                {STATUS_OPTIONS.map((opt) => {
                  const active =
                    Boolean(account) &&
                    Boolean(progress) &&
                    currentStatus === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => handleStatusChange(opt.value)}
                      aria-pressed={active}
                      className={`rounded-lg px-2.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                        active
                          ? "bg-ink text-white"
                          : "border border-border-subtle bg-paper text-ink-muted hover:text-ink"
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {actionNotice && (
              <p
                role="status"
                aria-live="polite"
                className="mt-3 text-xs font-medium text-accent"
              >
                {actionNotice}
              </p>
            )}

            <div className="mt-5 rounded-xl bg-paper p-3.5 text-xs text-ink-muted leading-relaxed">
              Este módulo forma parte del{" "}
              <strong className="font-semibold text-ink">
                Plan Estudiante (Gratis)
              </strong>
              . Sin límite de lecturas ni tarjeta bancaria.
            </div>

            {hydrated && account && (
              <Link
                href="/cuenta"
                className="mt-4 block text-center text-xs font-semibold text-accent hover:text-accent-hover"
              >
                Ir a Mis módulos en Mi cuenta
              </Link>
            )}
          </div>

          {/* Índice interno rápido */}
          <nav
            aria-label="Secciones de este módulo"
            className="hidden lg:block rounded-2xl border border-border-subtle bg-surface p-5"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
              En esta ficha
            </p>
            <ul className="mt-3 space-y-2 text-xs font-medium text-ink-muted">
              <li>
                <a href="#que-aprenderas" className="hover:text-accent">
                  Qué vas a aprender
                </a>
              </li>
              <li>
                <a href="#temario-unidades" className="hover:text-accent">
                  {hasFullCourse
                    ? `Ruta de lecciones (${courseLessons.length})`
                    : `Desarrollo por unidades (${unitNumbers.length})`}
                </a>
              </li>
              {research && research.commonMistakes.length > 0 && (
                <li>
                  <a href="#errores-frecuentes" className="hover:text-accent">
                    Errores frecuentes y mitos
                  </a>
                </li>
              )}
              {research && research.exercises.length > 0 && (
                <li>
                  <a
                    href="#ejercicios-verificacion"
                    className="hover:text-accent"
                  >
                    Ejercicios de verificación
                  </a>
                </li>
              )}
              <li>
                <a href="#recurso-practico" className="hover:text-accent">
                  Plantilla y recurso copiable
                </a>
              </li>
              {sourceCount > 0 && (
                <li>
                  <a href="#fuentes-verificables" className="hover:text-accent">
                    Fuentes verificables ({sourceCount})
                  </a>
                </li>
              )}
            </ul>
          </nav>
        </aside>
      </div>

      {/* Módulos relacionados */}
      {relatedModules.length > 0 && (
        <section
          aria-labelledby="modulos-relacionados"
          className="mt-14 border-t border-border-subtle pt-10"
        >
          <h2
            id="modulos-relacionados"
            className="font-serif text-2xl font-semibold text-ink"
          >
            Continúa con estos módulos relacionados
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {relatedModules.map((rel) => (
              <ModuleCard key={rel.slug} moduleItem={rel} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
