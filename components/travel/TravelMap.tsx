import { projectToXY } from "@/lib/geo";
import type { TravelEntry } from "@/content/travel";

const MAP_WIDTH = 800;
const MAP_HEIGHT = 400;

// Graticule lines every 30 degrees, drawn behind the pins as a minimal static "basemap" —
// no coastline data, no external map tiles, just a lat/lon reference grid built from the
// same projectToXY helper the pins use, so it always stays in sync with pin placement.
const LATITUDE_LINES = [-60, -30, 0, 30, 60];
const LONGITUDE_LINES = [-150, -120, -90, -60, -30, 0, 30, 60, 90, 120, 150];

export function TravelMap({ entries }: { entries: TravelEntry[] }) {
  return (
    <svg
      viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
      role="img"
      aria-label="Map of visited places"
      className="w-full rounded-xl border border-text-muted/20 bg-bg-elevated"
    >
      <g stroke="var(--text-muted)" strokeOpacity={0.15} strokeWidth={1}>
        {LATITUDE_LINES.map((lat) => {
          const { y } = projectToXY(lat, 0, MAP_WIDTH, MAP_HEIGHT);
          return <line key={`lat-${lat}`} x1={0} y1={y} x2={MAP_WIDTH} y2={y} />;
        })}
        {LONGITUDE_LINES.map((lon) => {
          const { x } = projectToXY(0, lon, MAP_WIDTH, MAP_HEIGHT);
          return <line key={`lon-${lon}`} x1={x} y1={0} x2={x} y2={MAP_HEIGHT} />;
        })}
      </g>

      {entries
        .filter((entry) => entry.coordinates)
        .map((entry) => {
          const [lat, lon] = entry.coordinates!;
          const { x, y } = projectToXY(lat, lon, MAP_WIDTH, MAP_HEIGHT);
          const isNearRightEdge = x > MAP_WIDTH * 0.7;
          return (
            <g key={entry.slug}>
              <circle cx={x} cy={y} r={6} fill="var(--accent)" />
              <text
                x={isNearRightEdge ? x - 10 : x + 10}
                y={y + 4}
                textAnchor={isNearRightEdge ? "end" : "start"}
                fontSize={12}
                fill="var(--text-primary)"
              >
                {entry.place}
              </text>
            </g>
          );
        })}
    </svg>
  );
}
