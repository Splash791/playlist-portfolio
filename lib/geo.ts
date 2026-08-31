/** Simple equirectangular projection — good enough for a static "visited places" map, not for real navigation. */
export function projectToXY(
  lat: number,
  lon: number,
  width: number,
  height: number
): { x: number; y: number } {
  const x = ((lon + 180) / 360) * width;
  const y = ((90 - lat) / 180) * height;
  return { x, y };
}
