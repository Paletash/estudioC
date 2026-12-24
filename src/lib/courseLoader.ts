import fs from "fs";
import path from "path";
import { parseRichBlocks } from "@/lib/researchLoader";
import {
  CourseLesson,
  LessonQuizQuestion,
  RichBlock,
} from "@/types/platform";

const COURSES_ROOT = path.join(process.cwd(), "docs", "courses");

function parseFrontmatter(raw: string): {
  meta: Record<string, string>;
  body: string;
} {
  const normalized = raw.replace(/\r\n/g, "\n");
  const fmMatch = normalized.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!fmMatch) {
    return { meta: {}, body: normalized };
  }

  const meta: Record<string, string> = {};
  for (const line of fmMatch[1].split("\n")) {
    const idx = line.indexOf(":");
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    const val = line
      .slice(idx + 1)
      .trim()
      .replace(/^["']|["']$/g, "");
    meta[key] = val;
  }

  return { meta, body: fmMatch[2] };
}

function parseTakeaways(body: string): string[] {
  return body
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => /^[-*]\s+/.test(line))
    .map((line) => line.replace(/^[-*]\s+/, "").trim());
}

function parseQuiz(body: string): LessonQuizQuestion[] {
  const questionBlocks = body
    .split(/^###\s+Pregunta\s+\d+[^\n]*$/im)
    .map((part) => part.trim())
    .filter(Boolean);

  const questions: LessonQuizQuestion[] = [];

  for (const block of questionBlocks) {
    const lines = block.split("\n").map((l) => l.trim());
    let question = "";
    const options: string[] = [];
    let correctIndex = 0;
    let explanation = "";
    let mode: "none" | "question" | "explanation" = "none";

    for (const line of lines) {
      if (!line || line === "---") continue;

      if (/^Pregunta:\s*/i.test(line)) {
        question = line.replace(/^Pregunta:\s*/i, "").trim();
        mode = "question";
        continue;
      }

      if (/^Explicación:\s*/i.test(line)) {
        explanation = line.replace(/^Explicación:\s*/i, "").trim();
        mode = "explanation";
        continue;
      }

      const optMatch = line.match(/^-\s+\[([ xX])\]\s+(.+)$/);
      if (optMatch) {
        if (optMatch[1].toLowerCase() === "x") {
          correctIndex = options.length;
        }
        options.push(optMatch[2].trim());
        mode = "none";
        continue;
      }

      if (mode === "question") {
        question = `${question} ${line}`.trim();
      } else if (mode === "explanation") {
        explanation = `${explanation} ${line}`.trim();
      }
    }

    if (question && options.length >= 2) {
      questions.push({
        question,
        options,
        correctIndex,
        explanation,
      });
    }
  }

  return questions;
}

function parseLessonFile(
  moduleSlug: string,
  filePath: string
): CourseLesson | null {
  const raw = fs.readFileSync(filePath, "utf8");
  const { meta, body } = parseFrontmatter(raw);

  const fileSlug = path
    .basename(filePath, ".md")
    .replace(/^\d+-/, "");
  const slug = meta.slug || fileSlug;
  const number = (meta.number || "01").padStart(2, "0");
  const title = meta.title || slug;
  const duration = meta.duration || "15 min";
  const summary = meta.summary || "";

  const sectionRegex = /^## (.+)$/gm;
  const matches: { heading: string; start: number; bodyStart: number }[] = [];
  let m: RegExpExecArray | null;

  while ((m = sectionRegex.exec(body)) !== null) {
    matches.push({
      heading: m[1].trim(),
      start: m.index,
      bodyStart: m.index + m[0].length,
    });
  }

  let scenario: RichBlock[] = [];
  let development: RichBlock[] = [];
  let workedExample: RichBlock[] = [];
  let guidedPractice: RichBlock[] = [];
  let whenNotToUse: RichBlock[] = [];
  let takeaways: string[] = [];
  let quiz: LessonQuizQuestion[] = [];

  for (let i = 0; i < matches.length; i++) {
    const cur = matches[i];
    const end = i + 1 < matches.length ? matches[i + 1].start : body.length;
    const secBody = body
      .slice(cur.bodyStart, end)
      .replace(/\n---\s*$/, "")
      .trim();

    if (cur.heading === "Escenario real") {
      scenario = parseRichBlocks(secBody);
    } else if (cur.heading === "Desarrollo paso a paso") {
      development = parseRichBlocks(secBody);
    } else if (cur.heading === "Antes y después: ejemplo resuelto") {
      workedExample = parseRichBlocks(secBody);
    } else if (cur.heading.startsWith("Práctica guiada")) {
      guidedPractice = parseRichBlocks(secBody);
    } else if (cur.heading === "Cuándo NO aplicar esto") {
      whenNotToUse = parseRichBlocks(secBody);
    } else if (cur.heading === "Resumen de bolsillo") {
      takeaways = parseTakeaways(secBody);
    } else if (cur.heading === "Autoevaluación") {
      quiz = parseQuiz(secBody);
    }
  }

  return {
    moduleSlug,
    slug,
    number,
    title,
    duration,
    summary,
    scenario,
    development,
    workedExample,
    guidedPractice,
    whenNotToUse,
    takeaways,
    quiz,
  };
}

export function getCourseLessonsByModule(moduleSlug: string): CourseLesson[] {
  const moduleDir = path.join(COURSES_ROOT, moduleSlug);
  if (!fs.existsSync(moduleDir)) return [];

  const files = fs
    .readdirSync(moduleDir, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith(".md"))
    .map((entry) => entry.name)
    .sort();

  const lessons: CourseLesson[] = [];
  for (const fileName of files) {
    const parsed = parseLessonFile(
      moduleSlug,
      path.join(moduleDir, fileName)
    );
    if (parsed) lessons.push(parsed);
  }
  return lessons;
}

export function getCourseLesson(
  moduleSlug: string,
  lessonSlug: string
): CourseLesson | null {
  const lessons = getCourseLessonsByModule(moduleSlug);
  return lessons.find((item) => item.slug === lessonSlug) ?? null;
}

export function getAllCourseLessonParams(): {
  slug: string;
  leccion: string;
}[] {
  if (!fs.existsSync(COURSES_ROOT)) return [];
  const moduleDirs = fs
    .readdirSync(COURSES_ROOT, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);

  const params: { slug: string; leccion: string }[] = [];
  for (const moduleSlug of moduleDirs) {
    const lessons = getCourseLessonsByModule(moduleSlug);
    for (const lesson of lessons) {
      params.push({ slug: moduleSlug, leccion: lesson.slug });
    }
  }
  return params;
}

export function getAllModuleLessonCounts(): Record<string, number> {
  if (!fs.existsSync(COURSES_ROOT)) return {};
  const moduleDirs = fs
    .readdirSync(COURSES_ROOT, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);

  const counts: Record<string, number> = {};
  for (const moduleSlug of moduleDirs) {
    counts[moduleSlug] = getCourseLessonsByModule(moduleSlug).length;
  }
  return counts;
}

export function getAllModuleCourseDurations(): Record<string, number> {
  if (!fs.existsSync(COURSES_ROOT)) return {};
  const moduleDirs = fs
    .readdirSync(COURSES_ROOT, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);

  const durations: Record<string, number> = {};
  for (const moduleSlug of moduleDirs) {
    const lessons = getCourseLessonsByModule(moduleSlug);
    let sum = 0;
    for (const lesson of lessons) {
      const m = lesson.duration.match(/(\d+)/);
      sum += m ? Number(m[1]) : 0;
    }
    durations[moduleSlug] = sum;
  }
  return durations;
}
