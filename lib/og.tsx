/**
 * Shared OpenGraph image building blocks (next/og ImageResponse JSX).
 * Ported from the sibling safar-web-app repo so shared-city links unfurl
 * with on-brand art. Brand: cream background, sage accents, charcoal text,
 * dotted world map from city / place coordinates (equirectangular projection).
 */

import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const OG_SIZE = { width: 1200, height: 630 };

export const COLORS = {
  cream: "#f8f6f2",
  charcoal: "#2e2e2e",
  sage: "#76846f",
  sageMuted: "#9ba896",
};

export function projectCoordinate(
  latitude: number,
  longitude: number,
  width: number,
  height: number,
): { x: number; y: number } {
  const x = ((longitude + 180) / 360) * width;
  const y = ((90 - latitude) / 180) * height;
  return { x, y };
}

export function DotMap({
  coordinates,
  width = 1200,
  height = 630,
  dotSize = 14,
}: {
  coordinates: { latitude: number; longitude: number }[];
  width?: number;
  height?: number;
  dotSize?: number;
}) {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        opacity: 0.9,
      }}
    >
      {coordinates.slice(0, 120).map((coordinate, i) => {
        const { x, y } = projectCoordinate(
          coordinate.latitude,
          coordinate.longitude,
          width,
          height,
        );
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x - dotSize / 2,
              top: y - dotSize / 2,
              width: dotSize,
              height: dotSize,
              borderRadius: "50%",
              backgroundColor: COLORS.sage,
              border: `3px solid ${COLORS.cream}`,
            }}
          />
        );
      })}
    </div>
  );
}

/**
 * The app's wordmark. The file is exactly this size, because ImageResponse leaves
 * rough edges when it scales an image down.
 */
const WORDMARK = { width: 160, height: 72 };

/** Reads the wordmark as a data URL, because ImageResponse can't load a relative path. */
export async function loadWordmark(): Promise<string> {
  const file = await readFile(join(process.cwd(), "public/og-wordmark.png"), "base64");
  return `data:image/png;base64,${file}`;
}

export function OgFrame({
  children,
  wordmark,
}: {
  children: React.ReactNode;
  wordmark: string;
}) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        backgroundColor: COLORS.cream,
        color: COLORS.charcoal,
        fontFamily: "sans-serif",
        position: "relative",
      }}
    >
      {children}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={wordmark}
        alt="Safar"
        width={WORDMARK.width}
        height={WORDMARK.height}
        style={{ position: "absolute", bottom: 48, right: 48 }}
      />
    </div>
  );
}
