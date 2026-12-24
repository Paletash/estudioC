import { LearningRoute, RouteId } from "@/types/platform";

export const LEARNING_ROUTES: LearningRoute[] = [
  {
    id: "ia-creacion",
    order: "01",
    shortTitle: "IA y Creación Digital",
    title: "Inteligencia Artificial y Creación Digital",
    description:
      "Criterio para elegir herramientas de IA, redactar prompts precisos, generar material visual o código y conectar flujos con tus entregas.",
    badgeBg: "#EEF2FF",
    badgeText: "#3730A3",
    borderAccent: "#C7D2FE",
  },
  {
    id: "estudio-academia",
    order: "02",
    shortTitle: "Estudio y Docencia",
    title: "Estudio, Academia y Docencia",
    description:
      "Métodos de memorización para exámenes, estudio autónomo, investigación científica, idiomas, ortografía y planeación de clases.",
    badgeBg: "#ECFDF5",
    badgeText: "#065F46",
    borderAccent: "#A7F3D0",
  },
  {
    id: "productividad-herramientas",
    order: "03",
    shortTitle: "Productividad y Office",
    title: "Productividad y Herramientas",
    description:
      "Control del tiempo semanal, recordatorios de proyectos y fechas límite, y dominio práctico de Word, Excel y PowerPoint.",
    badgeBg: "#FFFBEB",
    badgeText: "#92400E",
    borderAccent: "#FDE68A",
  },
  {
    id: "finanzas-personales",
    order: "04",
    shortTitle: "Finanzas Personales",
    title: "Finanzas Personales",
    description:
      "Presupuesto realista para estudiantes, control de gastos y fundamentos claros para entender el ahorro y la inversión sin especulación.",
    badgeBg: "#F0F9FF",
    badgeText: "#075985",
    borderAccent: "#BAE6FD",
  },
];

export const ROUTE_MAP: Record<RouteId, LearningRoute> = LEARNING_ROUTES.reduce(
  (acc, route) => {
    acc[route.id] = route;
    return acc;
  },
  {} as Record<RouteId, LearningRoute>
);

export function getRouteById(id: RouteId): LearningRoute {
  return ROUTE_MAP[id];
}
