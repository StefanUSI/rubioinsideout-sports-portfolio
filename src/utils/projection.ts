/**
 * Places a coordinate on src/assets/worldmap.svg, as percentages of the map.
 * The map uses the Natural Earth projection; scale and origin were fitted to
 * the centres of 22 small countries (mean error 0.03 % of the map width).
 */
export function project(lat: number, lon: number): { x: number; y: number } {
  const { x, y } = onMap(lat, lon);
  return { x: ((x + 2.4) / 964.8) * 100, y: ((y - 236.6) / 502.8) * 100 };
}

/** The same in the units of the map's own viewBox. */
export function onMap(lat: number, lon: number): { x: number; y: number } {
  const p = (lat * Math.PI) / 180;
  const width = (0.8707 - 0.131979 * p ** 2 - 0.013791 * p ** 4 + 0.003971 * p ** 10 - 0.001529 * p ** 12) / 0.8707;
  const height = p * (1.007226 + 0.015085 * p ** 2 - 0.044475 * p ** 6 + 0.028874 * p ** 8 - 0.005916 * p ** 10);
  return { x: 2.7 * lon * width + 477.33, y: -177.64 * height + 483.86 };
}
