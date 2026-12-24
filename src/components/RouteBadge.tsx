import { getRouteById } from "@/data/routes";
import { RouteId } from "@/types/platform";

interface RouteBadgeProps {
  routeId: RouteId;
  compact?: boolean;
}

export function RouteBadge({ routeId, compact = false }: RouteBadgeProps) {
  const route = getRouteById(routeId);

  return (
    <span
      className="inline-flex items-center rounded-md px-2.5 py-1 text-xs font-medium tracking-tight"
      style={{
        backgroundColor: route.badgeBg,
        color: route.badgeText,
      }}
    >
      {compact ? route.shortTitle : `Ruta ${route.order} · ${route.shortTitle}`}
    </span>
  );
}
