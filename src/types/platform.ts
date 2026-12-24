export type RouteId =
  | "ia-creacion"
  | "estudio-academia"
  | "productividad-herramientas"
  | "finanzas-personales";

export type ModuleLevel = "Inicial" | "Intermedio";

export type ModuleFormat =
  | "Guía"
  | "Comparativa"
  | "Plantillas"
  | "Ejercicios"
  | "Flujos";

export type ModuleStatus = "pendiente" | "en-curso" | "completado";

export type StudyStage = "Preparatoria" | "Universidad" | "Autodidacta";

export interface LearningRoute {
  id: RouteId;
  order: string;
  shortTitle: string;
  title: string;
  description: string;
  badgeBg: string;
  badgeText: string;
  borderAccent: string;
}

export interface ModuleUnit {
  number: string;
  title: string;
  summary: string;
  keyPoints: string[];
}

export interface RecommendedTool {
  name: string;
  category: string;
  bestFor: string;
}

export interface PracticalResource {
  title: string;
  type: string;
  description: string;
  content: string;
}

export interface CourseModule {
  slug: string;
  title: string;
  routeId: RouteId;
  level: ModuleLevel;
  format: ModuleFormat;
  readTime: string;
  updatedAt: string;
  summary: string;
  objective: string;
  featured: boolean;
  learningOutcomes: string[];
  units: ModuleUnit[];
  tools: RecommendedTool[];
  resource: PracticalResource;
  relatedSlugs: [string, string];
}

export interface ModuleProgressItem {
  slug: string;
  saved: boolean;
  status: ModuleStatus;
  updatedAt: string;
  completedLessons?: string[];
  lastLessonSlug?: string;
}

export interface UserPreferences {
  notifyNewModules: boolean;
  notifyProLaunch: boolean;
  weeklyStudyReminder: boolean;
}

export interface UserAccount {
  id: string;
  name: string;
  email: string;
  password: string;
  stage: StudyStage;
  primaryRoute: RouteId;
  planName: "Plan Estudiante (Gratis)";
  createdAt: string;
  preferences: UserPreferences;
  progress: Record<string, ModuleProgressItem>;
}

export interface WaitlistRecord {
  plan: "Plan Pro" | "Plan Docente y Grupos";
  email: string;
  stage?: StudyStage;
  createdAt: string;
}

export type RichBlock =
  | { type: "subheading"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; ordered: boolean; items: string[] }
  | { type: "table"; headers: string[]; rows: string[][] }
  | { type: "code"; language: string; content: string }
  | { type: "quote"; text: string };

export interface ResearchUnit {
  number: string;
  title: string;
  blocks: RichBlock[];
}

export interface ResearchCalloutItem {
  title: string;
  detail: string;
}

export interface VerifiedSource {
  index: number;
  citation: string;
  urls: string[];
  supports: string;
}

export interface ModuleResearchData {
  slug: string;
  sourceFile: string;
  educationalNotice?: string;
  units: ResearchUnit[];
  commonMistakes: ResearchCalloutItem[];
  exercises: ResearchCalloutItem[];
  templateContent?: string;
  sources: VerifiedSource[];
}

export interface LessonQuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface CourseLesson {
  moduleSlug: string;
  slug: string;
  number: string;
  title: string;
  duration: string;
  summary: string;
  scenario: RichBlock[];
  development: RichBlock[];
  workedExample: RichBlock[];
  guidedPractice: RichBlock[];
  whenNotToUse: RichBlock[];
  takeaways: string[];
  quiz: LessonQuizQuestion[];
}

export interface CourseLessonSummary {
  slug: string;
  number: string;
  title: string;
  duration: string;
  summary: string;
  questionCount: number;
}
