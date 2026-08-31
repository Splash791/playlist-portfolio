import { projectToXY } from "@/lib/geo";
import type { TravelEntry } from "@/content/travel";

const MAP_WIDTH = 800;
const MAP_HEIGHT = 400;

export function TravelMap({ entries }: { entries: TravelEntry[] }) {
  return (
    <svg
      viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
      role="img"
      aria-label="Map of visited places"
      className="w-full rounded-xl border border-text-muted/20 bg-bg-elevated"
    >
      {entries
        .filter((entry) => entry.coordinates)
        .map((entry) => {
          const [lat, lon] = entry.coordinates!;
          const { x, y } = projectToXY(lat, lon, MAP_WIDTH, MAP_HEIGHT);
          return (
            <g key={entry.slug}>
              <circle cx={x} cy={y} r={6} fill="var(--accent)" />
              <text x={x + 10} y={y + 4} fontSize={12} fill="var(--text-primary)">
                {entry.place}
              </text>
            </g>
          );
        })}
    </svg>
  );
}
