"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Lightbulb,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import {
  CourseLesson,
  CourseLessonSummary,
  CourseModule,
} from "@/types/platform";
import { getRouteById } from "@/data/routes";
import { RouteBadge } from "@/components/RouteBadge";
import { InlineRichText, RichBlocks } from "@/components/RichText";
import { useAccount } from "@/context/AccountContext";

interface LessonViewClientProps {
  moduleItem: CourseModule;
  lesson: CourseLesson;
  allLessons: CourseLessonSummary[];
  sourceCount: number;
}

export function LessonViewClient({
  moduleItem,
  lesson,
  allLessons,
  sourceCount,
}: LessonViewClientProps) {
  const router = useRouter();
  const {
    account,
    hydrated,
    toggleLessonComplete,
    markLessonVisited,
  } = useAccount();

  const route = getRouteById(moduleItem.routeId);

  const [selectedAnswers, setSelectedAnswers] = useState<
    Record<number, number>
  >({});
  const [checkedQuestions, setCheckedQuestions] = useState<
    Record<number, boolean>
  >({});
  const [completionNotice, setCompletionNotice] = useState<string | null>(null);

  useEffect(() => {
    if (hydrated && account) {
      markLessonVisited(moduleItem.slug, lesson.slug);
    }
  }, [hydrated, account, moduleItem.slug, lesson.slug, markLessonVisited]);

  const completedLessons = hydrated
    ? account?.progress[moduleItem.slug]?.completedLessons ?? []
    : [];
  const isCompleted = completedLessons.includes(lesson.slug);
  const completedCount = completedLessons.filter((slug) =>
    allLessons.some((item) => item.slug === slug)
  ).length;

  const currentIdx = allLessons.findIndex((item) => item.slug === lesson.slug);
  const prevLesson = currentIdx > 0 ? allLessons[currentIdx - 1] : null;
  const nextLesson =
    currentIdx >= 0 && currentIdx < allLessons.length - 1
      ? allLessons[currentIdx + 1]
      : null;

  const correctCheckedCount = lesson.quiz.reduce((acc, q, idx) => {
    if (checkedQuestions[idx] && selectedAnswers[idx] === q.correctIndex) {
      return acc + 1;
    }
    return acc;
  }, 0);
  const totalCheckedCount = Object.values(checkedQuestions).filter(Boolean).length;

  const handleSelectOption = (qIdx: number, optIdx: number) => {
    setSelectedAnswers((prev) => ({ ...prev, [qIdx]: optIdx }));
    setCheckedQuestions((prev) => {
      if (!prev[qIdx]) return prev;
      const copy = { ...prev };
      delete copy[qIdx];
      return copy;
    });
  };

  const handleCheckQuestion = (qIdx: number) => {
    if (typeof selectedAnswers[qIdx] !== "number") return;
    setCheckedQuestions((prev) => ({ ...prev, [qIdx]: true }));
  };

  const handleToggleComplete = () => {
    if (!account) {
      router.push(
        `/cuenta?mode=register&next=/modulos/${moduleItem.slug}/${lesson.slug}`
      );
      return;
    }
    toggleLessonComplete(moduleItem.slug, lesson.slug, allLessons.length);
    setCompletionNotice(
      isCompleted
        ? "Lección marcada como pendiente."
        : "Lección marcada como completada en tu cuenta."
    );
    setTimeout(() => setCompletionNotice(null), 2400);
  };

  const progressPercent =
    allLessons.length > 0
      ? Math.round((completedCount / allLessons.length) * 100)
      : 0;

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
          <li>
            <Link
              href={`/modulos/${moduleItem.slug}`}
              className="hover:text-accent transition-colors"
            >
              {moduleItem.title}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-ink font-medium">Lección {lesson.number}</li>
        </ol>
      </nav>

      <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:items-start">
        {/* Columna principal de lectura */}
        <article className="lg:col-span-8 max-w-[740px]">
          <header className="border-b border-border-subtle pb-7">
            <div className="flex flex-wrap items-center gap-2.5">
              <RouteBadge routeId={moduleItem.routeId} compact />
              <span className="rounded-md border border-border-subtle bg-surface px-2.5 py-1 text-xs font-semibold text-ink">
                Lección {lesson.number} de{" "}
                {String(allLessons.length).padStart(2, "0")}
              </span>
              <span className="text-xs text-ink-muted">
                Duración estimada: {lesson.duration}
              </span>
              {sourceCount > 0 && (
                <Link
                  href={`/modulos/${moduleItem.slug}#fuentes-verificables`}
                  className="inline-flex items-center gap-1 text-xs font-medium text-emerald-800 hover:underline"
                >
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  Ver {sourceCount} fuentes del módulo
                </Link>
              )}
            </div>

            <h1 className="mt-4 font-serif text-3xl font-semibold text-ink sm:text-4xl leading-tight">
              {lesson.title}
            </h1>

            <p className="mt-4 text-base text-ink-muted sm:text-lg leading-relaxed">
              {lesson.summary}
            </p>
          </header>

          {/* 1. Escenario real */}
          {lesson.scenario.length > 0 && (
            <section
              id="escenario-real"
              aria-labelledby="titulo-escenario"
              className="mt-8 rounded-2xl border border-border-subtle border-l-4 border-l-accent bg-surface p-5 sm:p-6"
            >
              <div className="flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-accent" aria-hidden="true" />
                <h2
                  id="titulo-escenario"
                  className="font-serif text-xl font-semibold text-ink"
                >
                  Escenario real
                </h2>
              </div>
              <div className="mt-3">
                <RichBlocks blocks={lesson.scenario} />
              </div>
            </section>
          )}

          {/* 2. Desarrollo paso a paso */}
          {lesson.development.length > 0 && (
            <section
              id="desarrollo-leccion"
              aria-labelledby="titulo-desarrollo"
              className="mt-10"
            >
              <h2
                id="titulo-desarrollo"
                className="font-serif text-2xl font-semibold text-ink border-b border-border-subtle pb-3"
              >
                Desarrollo paso a paso
              </h2>
              <div className="mt-5">
                <RichBlocks blocks={lesson.development} />
              </div>
            </section>
          )}

          {/* 3. Antes y después: ejemplo resuelto */}
          {lesson.workedExample.length > 0 && (
            <section
              id="ejemplo-resuelto"
              aria-labelledby="titulo-ejemplo"
              className="mt-10 rounded-2xl border border-border-subtle bg-surface p-5 sm:p-6"
            >
              <div className="flex items-center gap-2">
                <Lightbulb
                  className="h-4 w-4 text-amber-700"
                  aria-hidden="true"
                />
                <h2
                  id="titulo-ejemplo"
                  className="font-serif text-2xl font-semibold text-ink"
                >
                  Antes y después: ejemplo resuelto
                </h2>
              </div>
              <div className="mt-4">
                <RichBlocks blocks={lesson.workedExample} />
              </div>
            </section>
          )}

          {/* 4. Práctica guiada */}
          {lesson.guidedPractice.length > 0 && (
            <section
              id="practica-guiada"
              aria-labelledby="titulo-practica"
              className="mt-10 rounded-2xl border border-border-subtle bg-paper p-5 sm:p-6"
            >
              <div className="flex items-center gap-2">
                <Wrench className="h-4 w-4 text-ink" aria-hidden="true" />
                <h2
                  id="titulo-practica"
                  className="font-serif text-2xl font-semibold text-ink"
                >
                  Práctica guiada
                </h2>
              </div>
              <div className="mt-4">
                <RichBlocks blocks={lesson.guidedPractice} />
              </div>
            </section>
          )}

          {/* 5. Cuándo NO aplicar esto */}
          {lesson.whenNotToUse.length > 0 && (
            <section
              id="cuando-no-aplicar"
              aria-labelledby="titulo-cuando-no"
              className="mt-10 rounded-2xl border border-amber-200 bg-amber-50/50 p-5 sm:p-6"
            >
              <div className="flex items-center gap-2">
                <AlertTriangle
                  className="h-4 w-4 text-amber-800"
                  aria-hidden="true"
                />
                <h2
                  id="titulo-cuando-no"
                  className="font-serif text-xl font-semibold text-ink"
                >
                  Cuándo NO aplicar esto
                </h2>
              </div>
              <div className="mt-3">
                <RichBlocks blocks={lesson.whenNotToUse} />
              </div>
            </section>
          )}

          {/* 6. Autoevaluación interactiva */}
          {lesson.quiz.length > 0 && (
            <section
              id="autoevaluacion"
              aria-labelledby="titulo-autoevaluacion"
              className="mt-10 rounded-2xl border border-border-subtle bg-surface p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                    Recuerdo activo
                  </p>
                  <h2
                    id="titulo-autoevaluacion"
                    className="mt-1 font-serif text-2xl font-semibold text-ink"
                  >
                    Autoevaluación de la lección
                  </h2>
                </div>
                {totalCheckedCount > 0 && (
                  <span className="rounded-md bg-subtle px-3 py-1 text-xs font-semibold text-ink">
                    {correctCheckedCount} de {lesson.quiz.length} correctas
                  </span>
                )}
              </div>

              <div className="mt-6 space-y-6">
                {lesson.quiz.map((q, qIdx) => {
                  const chosen = selectedAnswers[qIdx];
                  const isChecked = Boolean(checkedQuestions[qIdx]);
                  const isCorrect = isChecked && chosen === q.correctIndex;

                  return (
                    <fieldset
                      key={qIdx}
                      className="rounded-xl border border-border-subtle bg-paper p-4 sm:p-5"
                    >
                      <legend className="text-sm font-semibold text-ink leading-relaxed">
                        {qIdx + 1}. <InlineRichText text={q.question} />
                      </legend>

                      <div className="mt-3 space-y-2">
                        {q.options.map((opt, optIdx) => {
                          const selected = chosen === optIdx;
                          let stateClasses =
                            "border-border-subtle bg-surface hover:border-border-strong";
                          if (isChecked) {
                            if (optIdx === q.correctIndex) {
                              stateClasses =
                                "border-emerald-400 bg-emerald-50/70";
                            } else if (selected) {
                              stateClasses = "border-red-300 bg-red-50/70";
                            }
                          } else if (selected) {
                            stateClasses = "border-accent bg-blue-50/40";
                          }

                          return (
                            <label
                              key={optIdx}
                              className={`flex items-start gap-3 rounded-lg border px-3.5 py-2.5 text-sm text-ink transition-colors cursor-pointer ${stateClasses}`}
                            >
                              <input
                                type="radio"
                                name={`pregunta-${qIdx}`}
                                checked={selected}
                                onChange={() =>
                                  handleSelectOption(qIdx, optIdx)
                                }
                                className="mt-1 h-4 w-4 accent-accent shrink-0"
                              />
                              <span className="leading-relaxed">
                                <InlineRichText text={opt} />
                              </span>
                            </label>
                          );
                        })}
                      </div>

                      <div className="mt-3.5 flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          disabled={typeof chosen !== "number"}
                          onClick={() => handleCheckQuestion(qIdx)}
                          className="rounded-lg bg-ink px-3.5 py-1.5 text-xs font-semibold text-white hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                        >
                          Comprobar respuesta
                        </button>
                      </div>

                      {isChecked && (
                        <div
                          role="status"
                          aria-live="polite"
                          className={`mt-3 rounded-lg border px-3.5 py-2.5 text-xs leading-relaxed ${
                            isCorrect
                              ? "border-emerald-200 bg-emerald-50 text-emerald-950"
                              : "border-amber-200 bg-amber-50 text-amber-950"
                          }`}
                        >
                          <p className="font-semibold">
                            {isCorrect
                              ? "Correcto."
                              : "Revisa este punto:"}
                          </p>
                          <p className="mt-1">
                            <InlineRichText text={q.explanation} />
                          </p>
                        </div>
                      )}
                    </fieldset>
                  );
                })}
              </div>
            </section>
          )}

          {/* 7. Resumen de bolsillo */}
          {lesson.takeaways.length > 0 && (
            <section
              id="resumen-bolsillo"
              aria-labelledby="titulo-resumen"
              className="mt-10 rounded-2xl border border-border-subtle bg-surface p-5 sm:p-6"
            >
              <h2
                id="titulo-resumen"
                className="font-serif text-xl font-semibold text-ink"
              >
                Resumen de bolsillo
              </h2>
              <ul className="mt-3 space-y-2 list-disc pl-5 text-sm text-ink leading-relaxed">
                {lesson.takeaways.map((point, idx) => (
                  <li key={idx}>
                    <InlineRichText text={point} />
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Barra inferior de cierre y navegación entre lecciones */}
          <footer className="mt-10 rounded-2xl border border-border-subtle bg-surface p-5 sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  Avance de la lección {lesson.number}
                </p>
                <p className="mt-1 text-sm text-ink">
                  {isCompleted
                    ? "Ya marcaste esta lección como completada."
                    : "Cuando termines la práctica y la autoevaluación, guarda tu avance."}
                </p>
              </div>

              <button
                type="button"
                onClick={handleToggleComplete}
                aria-pressed={isCompleted}
                className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-all cursor-pointer shrink-0 ${
                  isCompleted
                    ? "border border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100"
                    : "bg-accent text-white hover:bg-accent-hover"
                }`}
              >
                {isCompleted ? (
                  <>
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    Lección completada
                  </>
                ) : (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    Marcar lección completada
                  </>
                )}
              </button>
            </div>

            {completionNotice && (
              <p
                role="status"
                aria-live="polite"
                className="mt-3 text-xs font-medium text-accent"
              >
                {completionNotice}
              </p>
            )}

            <div className="mt-6 pt-5 border-t border-border-subtle flex flex-wrap items-center justify-between gap-3">
              {prevLesson ? (
                <Link
                  href={`/modulos/${moduleItem.slug}/${prevLesson.slug}`}
                  className="inline-flex items-center gap-2 rounded-lg border border-border-subtle bg-paper px-3.5 py-2 text-xs font-semibold text-ink hover:border-border-strong"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  Anterior: {prevLesson.number}. {prevLesson.title}
                </Link>
              ) : (
                <Link
                  href={`/modulos/${moduleItem.slug}`}
                  className="inline-flex items-center gap-2 rounded-lg border border-border-subtle bg-paper px-3.5 py-2 text-xs font-semibold text-ink hover:border-border-strong"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  Volver a portada del módulo
                </Link>
              )}

              {nextLesson ? (
                <Link
                  href={`/modulos/${moduleItem.slug}/${nextLesson.slug}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-ink px-4 py-2 text-xs font-semibold text-white hover:opacity-90"
                >
                  Siguiente: {nextLesson.number}. {nextLesson.title}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              ) : (
                <Link
                  href={`/modulos/${moduleItem.slug}#fuentes-verificables`}
                  className="inline-flex items-center gap-2 rounded-lg bg-ink px-4 py-2 text-xs font-semibold text-white hover:opacity-90"
                >
                  Ver temario completo y fuentes
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              )}
            </div>
          </footer>
        </article>

        {/* Barra lateral de navegación del curso */}
        <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
          <div className="rounded-2xl border border-border-subtle bg-surface p-5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                Lecciones del módulo
              </p>
              <span className="text-xs font-semibold text-ink">
                {completedCount}/{allLessons.length}
              </span>
            </div>

            <div
              className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-paper border border-border-subtle"
              aria-label={`Progreso del módulo: ${progressPercent}%`}
            >
              <div
                className="h-full bg-accent transition-all"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <nav aria-label="Lista de lecciones" className="mt-4 space-y-2">
              {allLessons.map((item) => {
                const isCurrent = item.slug === lesson.slug;
                const itemDone = completedLessons.includes(item.slug);

                return (
                  <Link
                    key={item.slug}
                    href={`/modulos/${moduleItem.slug}/${item.slug}`}
                    aria-current={isCurrent ? "page" : undefined}
                    className={`flex items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-xs transition-colors ${
                      isCurrent
                        ? "border-accent bg-blue-50/50 text-ink font-semibold"
                        : "border-border-subtle bg-paper/60 text-ink-muted hover:text-ink hover:border-border-strong"
                    }`}
                  >
                    <span className="font-mono mt-0.5 shrink-0 text-accent">
                      {item.number}
                    </span>
                    <span className="flex-1 leading-snug">{item.title}</span>
                    {itemDone && (
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-emerald-700"
                        aria-label="Completada"
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-4 pt-4 border-t border-border-subtle flex items-center justify-between text-xs">
              <Link
                href={`/modulos/${moduleItem.slug}`}
                className="font-semibold text-accent hover:text-accent-hover"
              >
                Portada y recursos
              </Link>
              {hydrated && account && (
                <Link
                  href="/cuenta"
                  className="font-medium text-ink-muted hover:text-ink"
                >
                  Mi cuenta
                </Link>
              )}
            </div>
          </div>

          <nav
            aria-label="Secciones de la lección"
            className="hidden lg:block rounded-2xl border border-border-subtle bg-surface p-5"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
              En esta lección
            </p>
            <ul className="mt-3 space-y-2 text-xs font-medium text-ink-muted">
              <li>
                <a href="#escenario-real" className="hover:text-accent">
                  Escenario real
                </a>
              </li>
              <li>
                <a href="#desarrollo-leccion" className="hover:text-accent">
                  Desarrollo paso a paso
                </a>
              </li>
              <li>
                <a href="#ejemplo-resuelto" className="hover:text-accent">
                  Antes y después: ejemplo resuelto
                </a>
              </li>
              <li>
                <a href="#practica-guiada" className="hover:text-accent">
                  Práctica guiada
                </a>
              </li>
              <li>
                <a href="#cuando-no-aplicar" className="hover:text-accent">
                  Cuándo NO aplicar esto
                </a>
              </li>
              <li>
                <a href="#autoevaluacion" className="hover:text-accent">
                  Autoevaluación ({lesson.quiz.length} preguntas)
                </a>
              </li>
              <li>
                <a href="#resumen-bolsillo" className="hover:text-accent">
                  Resumen de bolsillo
                </a>
              </li>
            </ul>
          </nav>
        </aside>
      </div>
    </div>
  );
}
