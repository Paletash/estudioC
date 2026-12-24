"use client";

import React, { useState } from "react";
import Link from "next/link";
import { COURSE_MODULES } from "@/data/modules";
import { RouteBadge } from "@/components/RouteBadge";

const PREVIEW_SLUGS = [
  "para-que-sirve-cada-ia",
  "estudios-para-examenes-y-memorizacion",
  "administracion-financiera",
];

interface HomeHeroPreviewProps {
  lessonCounts?: Record<string, number>;
  courseDurations?: Record<string, number>;
}

export function HomeHeroPreview({
  lessonCounts,
  courseDurations,
}: HomeHeroPreviewProps) {
  const previewModules = PREVIEW_SLUGS.map((slug) =>
    COURSE_MODULES.find((item) => item.slug === slug)
  ).filter((item): item is NonNullable<typeof item> => Boolean(item));

  const [selectedSlug, setSelectedSlug] = useState(
    previewModules[0]?.slug ?? ""
  );

  const activeModule =
    previewModules.find((item) => item.slug === selectedSlug) ??
    previewModules[0];

  if (!activeModule) return null;

  const activeLessonCount = lessonCounts?.[activeModule.slug] ?? 0;
  const activeCourseMinutes = courseDurations?.[activeModule.slug] ?? 0;

  return (
    <div className="rounded-2xl border border-border-subtle bg-surface p-5 sm:p-6 shadow-[0_1px_2px_rgba(26,29,32,0.04),0_12px_24px_-8px_rgba(26,29,32,0.08)]">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-border-subtle">
        <span className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
          Vista previa de ficha
        </span>
        <div
          role="tablist"
          aria-label="Cambiar módulo de vista previa"
          className="flex flex-wrap gap-1.5"
        >
          {previewModules.map((mod, idx) => {
            const selected = mod.slug === activeModule.slug;
            return (
              <button
                key={mod.slug}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setSelectedSlug(mod.slug)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                  selected
                    ? "bg-ink text-white"
                    : "bg-paper text-ink-muted hover:text-ink"
                }`}
              >
                0{idx + 1}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-5">
        <div className="flex items-center justify-between gap-2">
          <RouteBadge routeId={activeModule.routeId} />
          <span className="text-xs text-ink-muted">
            {activeModule.level} ·{" "}
            {activeLessonCount > 0 && activeCourseMinutes > 0
              ? `${activeLessonCount} lecciones (~${activeCourseMinutes} min)`
              : activeModule.readTime}
          </span>
        </div>

        <h2 className="mt-4 font-serif text-2xl font-semibold text-ink leading-snug">
          {activeModule.title}
        </h2>
        <p className="mt-2 text-sm text-ink-muted leading-relaxed">
          {activeModule.objective}
        </p>

        <div className="mt-5 rounded-xl border border-border-subtle bg-paper p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted mb-2.5">
            {activeLessonCount > 0
              ? `Curso de ${activeLessonCount} lecciones largas`
              : `Incluye ${activeModule.units.length} unidades prácticas`}
          </p>
          <ul className="space-y-2 text-sm text-ink">
            {activeModule.units.slice(0, 3).map((unit) => (
              <li key={unit.number} className="flex items-baseline gap-2.5">
                <span className="font-mono text-xs text-ink-muted">
                  {unit.number}
                </span>
                <span>{unit.title}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5 flex items-center justify-between pt-4 border-t border-border-subtle">
          <span className="text-xs text-ink-muted">
            Recurso: {activeModule.resource.type}
          </span>
          <Link
            href={`/modulos/${activeModule.slug}`}
            className="text-sm font-semibold text-accent hover:text-accent-hover transition-colors"
          >
            Abrir ficha completa
          </Link>
        </div>
      </div>
    </div>
  );
}
