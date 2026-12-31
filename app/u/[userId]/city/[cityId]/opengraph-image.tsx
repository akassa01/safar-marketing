import { OG_SIZE, ogImage } from "@/lib/og";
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

  const count = trip?.places.length ?? 0;
  return ogImage({
    leadIn: trip ? leadIn : null,
    title: cityLine,
    detail: count > 0 ? `${count} saved ${count === 1 ? "place" : "places"}` : null,
    coordinates,
  });
}
