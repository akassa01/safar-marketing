/**
 * Shared OpenGraph image building blocks (next/og ImageResponse JSX).
 * Ported from the sibling safar-web-app repo so shared-city links unfurl
 * with on-brand art. Brand: cream background, sage accents, charcoal text,
 * dotted world map from city / place coordinates (equirectangular projection).
 */

import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { CATEGORY_COLORS, type CategoryKey } from "@/lib/placeCategories";
import { CATEGORY_ICON_PATHS } from "@/lib/placeIcons";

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

function DotMap({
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
async function loadWordmark(): Promise<string> {
  const file = await readFile(join(process.cwd(), "public/og-wordmark.png"), "base64");
  return `data:image/png;base64,${file}`;
}

function OgFrame({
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

/** A category's color washed over the card, a large faint icon, and the icon's badge. */
function PlaceArt({ category }: { category: CategoryKey }) {
  const color = CATEGORY_COLORS[category];
  const path = CATEGORY_ICON_PATHS[category];
  return (
    // ImageResponse ignores `inset`, so give the size.
    <div style={{ position: "absolute", top: 0, left: 0, ...OG_SIZE, display: "flex" }}>
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          ...OG_SIZE,
          backgroundColor: color,
          opacity: 0.13,
        }}
      />
      <svg
        viewBox="0 0 256 256"
        width={520}
        height={520}
        style={{
          position: "absolute",
          top: -70,
          right: -50,
          opacity: 0.22,
          transform: "rotate(12deg)",
        }}
      >
        <path d={path} fill={color} />
      </svg>
      <div
        style={{
          position: "absolute",
          top: 48,
          left: 48,
          width: 128,
          height: 128,
          borderRadius: 64,
          backgroundColor: color,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <svg viewBox="0 0 256 256" width={72} height={72}>
          {/* White is too faint on yellow. */}
          <path d={path} fill={category === "shop" ? COLORS.charcoal : "#ffffff"} />
        </svg>
      </div>
    </div>
  );
}

const TITLE_LIMIT = 90;

/** The preview image every shared link uses: up to three lines of text and the wordmark. */
export async function ogImage({
  leadIn,
  title,
  detail,
  coordinates = [],
  category,
}: {
  leadIn?: string | null;
  title: string;
  detail?: string | null;
  coordinates?: { latitude: number; longitude: number }[];
  /** Draws the card in this category's color, with its icon. For places. */
  category?: CategoryKey;
}): Promise<ImageResponse> {
  const shown =
    title.length > TITLE_LIMIT ? `${title.slice(0, TITLE_LIMIT).trimEnd()}…` : title;
  return new ImageResponse(
    (
      <OgFrame wordmark={await loadWordmark()}>
        <DotMap coordinates={coordinates} />
        {category && <PlaceArt category={category} />}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            // The right margin keeps a long name clear of the wordmark.
            margin: "auto 256px 48px 48px",
            gap: 8,
          }}
        >
          {leadIn && (
            <div
              style={{
                fontSize: 40,
                color: category ? COLORS.charcoal : COLORS.sageMuted,
                fontWeight: 700,
                display: "flex",
              }}
            >
              {leadIn}
            </div>
          )}
          <div
            style={{
              fontSize: shown.length > 40 ? 56 : 72,
              fontWeight: 800,
              display: "flex",
            }}
          >
            {shown}
          </div>
          {detail && (
            <div
              style={{
                fontSize: 32,
                color: category ? COLORS.charcoal : COLORS.sage,
                fontWeight: 700,
                display: "flex",
              }}
            >
              {detail}
            </div>
          )}
        </div>
      </OgFrame>
    ),
    OG_SIZE,
  );
}
