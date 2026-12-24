import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getModuleBySlug } from "@/data/modules";
import {
  getAllCourseLessonParams,
  getCourseLesson,
  getCourseLessonsByModule,
} from "@/lib/courseLoader";
import { getModuleResearchBySlug } from "@/lib/researchLoader";
import { LessonViewClient } from "@/components/LessonViewClient";
import { CourseLessonSummary } from "@/types/platform";

interface LessonPageProps {
  params: Promise<{ slug: string; leccion: string }>;
}

export async function generateStaticParams() {
  return getAllCourseLessonParams();
}

export async function generateMetadata({
  params,
}: LessonPageProps): Promise<Metadata> {
  const { slug, leccion } = await params;
  const moduleItem = getModuleBySlug(slug);
  const lesson = getCourseLesson(slug, leccion);

  if (!moduleItem || !lesson) {
    return { title: "Lección no encontrada" };
  }

  return {
    title: `${lesson.number}. ${lesson.title} — ${moduleItem.title}`,
    description: lesson.summary,
  };
}

export default async function LessonPage({ params }: LessonPageProps) {
  const { slug, leccion } = await params;
  const moduleItem = getModuleBySlug(slug);
  const lesson = getCourseLesson(slug, leccion);

  if (!moduleItem || !lesson) {
    notFound();
  }

  const allLessons: CourseLessonSummary[] = getCourseLessonsByModule(slug).map(
    (item) => ({
      slug: item.slug,
      number: item.number,
      title: item.title,
      duration: item.duration,
      summary: item.summary,
      questionCount: item.quiz.length,
    })
  );

  const research = getModuleResearchBySlug(slug);
  const sourceCount = research?.sources.length ?? 0;

  return (
    <LessonViewClient
      moduleItem={moduleItem}
      lesson={lesson}
      allLessons={allLessons}
      sourceCount={sourceCount}
    />
  );
}
