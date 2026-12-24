import React, { Suspense } from "react";
import type { Metadata } from "next";
import { CatalogClient } from "@/components/CatalogClient";
import { getAllModuleSourceCounts } from "@/lib/researchLoader";
import { getAllModuleLessonCounts } from "@/lib/courseLoader";

export const metadata: Metadata = {
  title: "Catálogo de módulos",
  description:
    "Explora los 17 módulos de Autonomía de la Mano organizados en 4 rutas: IA y creación digital, estudio y docencia, productividad y finanzas personales.",
};

export default function CatalogPage() {
  const sourceCounts = getAllModuleSourceCounts();
  const lessonCounts = getAllModuleLessonCounts();

  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 text-sm text-ink-muted">
          Cargando catálogo de módulos...
        </div>
      }
    >
      <CatalogClient sourceCounts={sourceCounts} lessonCounts={lessonCounts} />
    </Suspense>
  );
}
