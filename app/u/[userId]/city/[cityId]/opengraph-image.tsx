import { ImageResponse } from "next/og";
import { COLORS, DotMap, OG_SIZE, OgFrame, loadWordmark } from "@/lib/og";
import { getSharedTrip } from "@/lib/sharedTrip";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "A city guide on Safar";

// Per-city social-preview image for shared links. Always returns a valid
// branded PNG: on any data-fetch failure it degrades to a city-only, then a
// fully generic Safar card, never a 500.
export default async function OgImage({
  params,
}: {
  params: Promise<{ userId: string; cityId: string }>;
}) {
  const { userId, cityId } = await params;

  let trip = null;
  try {
    trip = await getSharedTrip(userId, cityId);
  } catch {
    trip = null;
  }

  const coordinates = trip?.places.length
    ? trip.places
    : trip && trip.latitude !== null && trip.longitude !== null
      ? [{ latitude: trip.latitude, longitude: trip.longitude }]
      : [];

  const cityLine = trip
    ? [trip.cityName, trip.country].filter(Boolean).join(", ")
    : "Places worth returning to";
  const leadIn = trip?.sharerName
    ? `${trip.sharerName}'s guide to`
    : "A guide to";

  return new ImageResponse(
    (
      <OgFrame wordmark={await loadWordmark()}>
        <DotMap coordinates={coordinates} />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            // The right margin keeps a long name clear of the wordmark.
            margin: "auto 256px 48px 48px",
            gap: 8,
          }}
        >
          {trip && (
            <div
              style={{
                fontSize: 40,
                color: COLORS.sageMuted,
                fontWeight: 700,
                display: "flex",
              }}
            >
              {leadIn}
            </div>
          )}
          <div style={{ fontSize: 72, fontWeight: 800, display: "flex" }}>
            {cityLine}
          </div>
          {trip && trip.places.length > 0 && (
            <div
              style={{
                fontSize: 32,
                color: COLORS.sage,
                fontWeight: 700,
                display: "flex",
              }}
            >
              {`${trip.places.length} saved ${
                trip.places.length === 1 ? "place" : "places"
              }`}
            </div>
          )}
        </div>
      </OgFrame>
    ),
    size,
  );
}
