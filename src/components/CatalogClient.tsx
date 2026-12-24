"use client";

import React, { useMemo, useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { COURSE_MODULES } from "@/data/modules";
import { LEARNING_ROUTES } from "@/data/routes";
import { ModuleCard } from "@/components/ModuleCard";
import { RouteId } from "@/types/platform";

type FilterValue = "todos" | "para-empezar" | RouteId;

const QUICK_SUGGESTIONS = ["Excel", "prompts", "exámenes", "inversión"];

interface CatalogClientProps {
  sourceCounts?: Record<string, number>;
  lessonCounts?: Record<string, number>;
}

export function CatalogClient({
  sourceCounts = {},
  lessonCounts = {},
}: CatalogClientProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const rutaParam = searchParams.get("ruta") as RouteId | null;

  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<FilterValue>("todos");

  useEffect(() => {
    if (
      rutaParam &&
      LEARNING_ROUTES.some((route) => route.id === rutaParam)
    ) {
      setFilter(rutaParam);
    } else if (!rutaParam) {
      setFilter((prev) =>
        LEARNING_ROUTES.some((r) => r.id === prev) ? "todos" : prev
      );
    }
  }, [rutaParam]);

  const handleFilterChange = (next: FilterValue) => {
    setFilter(next);
    if (LEARNING_ROUTES.some((r) => r.id === next)) {
      router.replace(`/catalogo?ruta=${next}`, { scroll: false });
    } else {
      router.replace("/catalogo", { scroll: false });
    }
  };

  const filteredModules = useMemo(() => {
    const q = query.trim().toLowerCase();

    return COURSE_MODULES.filter((mod) => {
      if (filter === "para-empezar" && mod.level !== "Inicial") {
        return false;
      }
      if (
        filter !== "todos" &&
        filter !== "para-empezar" &&
        mod.routeId !== filter
      ) {
        return false;
      }

      if (!q) return true;

      const searchableText = [
        mod.title,
        mod.summary,
        mod.objective,
        mod.format,
        mod.level,
        ...mod.tools.map((t) => `${t.name} ${t.category}`),
        ...mod.units.map((u) => `${u.title} ${u.summary}`),
      ]
        .join(" ")
        .toLowerCase();

      return searchableText.includes(q);
    });
  }, [filter, query]);

  const resetAll = () => {
    setQuery("");
    handleFilterChange("todos");
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-14">
      <div className="border-b border-border-subtle pb-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
              Biblioteca abierta
            </p>
            <h1 className="mt-2 font-serif text-3xl font-semibold text-ink sm:text-4xl">
              Catálogo de módulos
            </h1>
            <p className="mt-2 text-base text-ink-muted max-w-2xl">
              Explora las 4 rutas temáticas o busca por herramienta, materia o
              habilidad práctica.
            </p>
          </div>

          <p className="text-sm font-medium text-ink-muted" aria-live="polite">
            {filteredModules.length}{" "}
            {filteredModules.length === 1
              ? "módulo disponible"
              : "módulos disponibles"}
          </p>
        </div>

        {/* Buscador */}
        <div className="mt-7 max-w-xl">
          <label
            htmlFor="buscador-modulos"
            className="block text-xs font-semibold uppercase tracking-wider text-ink-muted mb-2"
          >
            Buscar por tema o herramienta
          </label>
          <div className="relative">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
            />
            <input
              id="buscador-modulos"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ej. Excel, prompts, exámenes, investigación, inversión..."
              className="w-full rounded-xl border border-border-subtle bg-surface py-2.5 pl-10 pr-10 text-sm text-ink placeholder:text-ink-muted/70 focus:border-accent"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Borrar búsqueda"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 text-ink-muted hover:text-ink cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Barra de filtros */}
        <div
          role="group"
          aria-label="Filtrar catálogo por ruta o nivel"
          className="mt-5 flex flex-wrap gap-2"
        >
          <button
            type="button"
            onClick={() => handleFilterChange("todos")}
            aria-pressed={filter === "todos"}
            className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
              filter === "todos"
                ? "bg-ink text-white"
                : "border border-border-subtle bg-surface text-ink-muted hover:text-ink"
            }`}
          >
            Todos ({COURSE_MODULES.length})
          </button>

          <button
            type="button"
            onClick={() => handleFilterChange("para-empezar")}
            aria-pressed={filter === "para-empezar"}
            className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
              filter === "para-empezar"
                ? "bg-ink text-white"
                : "border border-border-subtle bg-surface text-ink-muted hover:text-ink"
            }`}
          >
            Para empezar (
            {COURSE_MODULES.filter((m) => m.level === "Inicial").length})
          </button>

          {LEARNING_ROUTES.map((route) => {
            const count = COURSE_MODULES.filter(
              (m) => m.routeId === route.id
            ).length;
            const active = filter === route.id;
            return (
              <button
                key={route.id}
                type="button"
                onClick={() => handleFilterChange(route.id)}
                aria-pressed={active}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? "ring-2 ring-accent ring-offset-1"
                    : "border border-border-subtle hover:border-border-strong"
                }`}
                style={{
                  backgroundColor: active ? route.badgeBg : "#FFFFFF",
                  color: active ? route.badgeText : "#5A626A",
                }}
              >
                {route.shortTitle} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Cuadrícula o estado vacío */}
      {filteredModules.length > 0 ? (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredModules.map((mod) => (
            <ModuleCard
              key={mod.slug}
              moduleItem={mod}
              sourceCount={sourceCounts[mod.slug]}
              lessonCount={lessonCounts[mod.slug]}
            />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-2xl border border-border-subtle bg-surface p-8 text-center">
          <h2 className="font-serif text-2xl font-semibold text-ink">
            No encontramos módulos con esa búsqueda
          </h2>
          <p className="mt-2 text-sm text-ink-muted">
            Prueba con otro término o limpia los filtros activos para ver los 17
            módulos completos.
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            <span className="text-xs text-ink-muted mr-1">Sugerencias:</span>
            {QUICK_SUGGESTIONS.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => {
                  setQuery(term);
                  handleFilterChange("todos");
                }}
                className="rounded-md border border-border-subtle bg-paper px-3 py-1 text-xs font-medium text-ink hover:border-border-strong cursor-pointer"
              >
                {term}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={resetAll}
            className="mt-6 inline-flex items-center justify-center rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-accent-hover cursor-pointer"
          >
            Limpiar filtros
          </button>
        </div>
      )}
    </div>
  );
}
