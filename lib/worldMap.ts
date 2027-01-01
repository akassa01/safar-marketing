import shapes from "@/lib/worldShapes.json";

export const WORLD_VIEW = { width: 1000, height: 550 };

interface WorldShape {
  d: string;
  visited: boolean;
  /** Center of a visited country that is too small to see filled in. */
  dot: [number, number] | null;
}

/** Same folding as `CountryShapes.key` in the app: letters and digits, no accents. */
function key(name: string): string {
  return name
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]/gu, "");
}

/** Every country outline, marked with whether its name is in `countries`. */
function worldShapes(countries: string[]): WorldShape[] {
  const visited = new Set(countries.map(key));
  return (shapes as { names: string[]; d: string; dot?: number[] }[]).map((shape) => {
    const isVisited = shape.names.some((name) => visited.has(name));
    return {
      d: shape.d,
      visited: isVisited,
      dot: isVisited && shape.dot ? [shape.dot[0], shape.dot[1]] : null,
    };
  });
}

const GREEN = "#34C759";
const LAND = "#DCDBD3";
const BORDER = "#F8F6F2";

/** The map as an SVG image, for the page and the link preview. */
export function worldSvg(countries: string[]): string {
  const all = worldShapes(countries);
  const paths = (visited: boolean) =>
    all
      .filter((shape) => shape.visited === visited)
      .map((shape) => shape.d)
      .join("");
  const dots = all
    .flatMap((shape) => (shape.dot ? [shape.dot] : []))
    .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="${GREEN}" stroke="#fff" stroke-width="2"/>`)
    .join("");
  const { width, height } = WORLD_VIEW;
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">` +
    `<g fill-rule="evenodd" stroke="${BORDER}" stroke-width="1">` +
    `<path fill="${LAND}" d="${paths(false)}"/><path fill="${GREEN}" d="${paths(true)}"/></g>${dots}</svg>`
  );
}
