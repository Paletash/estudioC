"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Bookmark, Check } from "lucide-react";
import { CourseModule } from "@/types/platform";
import { RouteBadge } from "@/components/RouteBadge";
import { useAccount } from "@/context/AccountContext";

interface ModuleCardProps {
  moduleItem: CourseModule;
  sourceCount?: number;
  lessonCount?: number;
}

export function ModuleCard({
  moduleItem,
  sourceCount,
  lessonCount,
}: ModuleCardProps) {
  const router = useRouter();
  const { account, hydrated, toggleSaveModule } = useAccount();
  const [feedback, setFeedback] = useState<string | null>(null);

  const savedItem = hydrated ? account?.progress[moduleItem.slug] : undefined;
  const isSaved = Boolean(savedItem?.saved);

  const handleSave = () => {
    if (!account) {
      router.push(`/cuenta?mode=register&next=/modulos/${moduleItem.slug}`);
      return;
    }
    toggleSaveModule(moduleItem.slug);
    setFeedback(isSaved ? "Quitado de tu cuenta" : "Guardado en tu cuenta");
    setTimeout(() => setFeedback(null), 1800);
  };

  return (
    <article className="editorial-card flex flex-col justify-between rounded-xl p-5 sm:p-6">
      <div>
        <div className="flex items-center justify-between gap-2">
          <RouteBadge routeId={moduleItem.routeId} compact />
          <span className="text-xs font-medium text-ink-muted">
            {typeof lessonCount === "number" && lessonCount > 0
              ? `Curso · ${lessonCount} lecciones`
              : moduleItem.readTime}
          </span>
        </div>

        <h3 className="mt-4 font-serif text-xl font-semibold leading-snug text-ink">
          <Link
            href={`/modulos/${moduleItem.slug}`}
            className="hover:text-accent transition-colors"
          >
            {moduleItem.title}
          </Link>
        </h3>

        <p className="mt-2.5 text-sm text-ink-muted line-clamp-2 leading-relaxed">
          {moduleItem.summary}
        </p>
      </div>

      <div className="mt-6 pt-4 border-t border-border-subtle">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted mb-3.5">
          <span>Nivel: {moduleItem.level}</span>
          <span>
            {typeof sourceCount === "number" && sourceCount > 0
              ? `${sourceCount} fuentes · ${moduleItem.format}`
              : `Formato: ${moduleItem.format}`}
          </span>
        </div>

        <div className="flex items-center justify-between gap-3">
          <Link
            href={`/modulos/${moduleItem.slug}`}
            className="text-sm font-semibold text-accent hover:text-accent-hover transition-colors"
          >
            Ver módulo
          </Link>

          <button
            type="button"
            onClick={handleSave}
            aria-pressed={isSaved}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all cursor-pointer active:scale-[0.98] ${
              isSaved
                ? "border border-accent/30 bg-blue-50 text-accent"
                : "border border-border-subtle bg-paper text-ink-muted hover:text-ink hover:border-border-strong"
            }`}
          >
            {isSaved ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                Guardado
              </>
            ) : (
              <>
                <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                Guardar
              </>
            )}
          </button>
        </div>

        {feedback && (
          <p className="mt-2 text-xs text-accent" role="status" aria-live="polite">
            {feedback}
          </p>
        )}
      </div>
    </article>
  );
}
