import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  COURSE_MODULES,
  getModuleBySlug,
  getRelatedModules,
} from "@/data/modules";
import { getModuleResearchBySlug } from "@/lib/researchLoader";
import { getCourseLessonsByModule } from "@/lib/courseLoader";
import { ModuleDetailClient } from "@/components/ModuleDetailClient";
import { CourseLessonSummary } from "@/types/platform";

interface ModulePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return COURSE_MODULES.map((mod) => ({ slug: mod.slug }));
}

export async function generateMetadata({
  params,
}: ModulePageProps): Promise<Metadata> {
  const { slug } = await params;
  const moduleItem = getModuleBySlug(slug);

  if (!moduleItem) {
    return { title: "Módulo no encontrado" };
  }

  return {
    title: moduleItem.title,
    description: moduleItem.summary,
  };
}

export default async function ModulePage({ params }: ModulePageProps) {
  const { slug } = await params;
  const moduleItem = getModuleBySlug(slug);

  if (!moduleItem) {
    notFound();
  }

  const relatedModules = getRelatedModules(moduleItem);
  const research = getModuleResearchBySlug(moduleItem.slug);
  const courseLessons: CourseLessonSummary[] = getCourseLessonsByModule(
    moduleItem.slug
  ).map((lesson) => ({
    slug: lesson.slug,
    number: lesson.number,
    title: lesson.title,
    duration: lesson.duration,
    summary: lesson.summary,
    questionCount: lesson.quiz.length,
  }));

  return (
    <ModuleDetailClient
      moduleItem={moduleItem}
      relatedModules={relatedModules}
      research={research}
      courseLessons={courseLessons}
    />
  );
}
