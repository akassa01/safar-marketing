export const SITE_URL = "https://getsafar.ca";
export const SITE_NAME = "Safar";
export const SITE_TITLE = "Safar | Travel Map & Trip Planner App for iPhone";
export const SITE_DESCRIPTION =
  "Save the places you love from Apple Maps, screenshots, Google Maps, or Beli, collect travel picks from friends who've been, and plan your next trip. Free on iPhone.";
export const SUPPORT_EMAIL = "support@getsafar.ca";

// Verbatim App Store reviews shared between the homepage UI and MobileApplication JSON-LD.
export const APP_REVIEWS = [
  {
    quote:
      "i love to travel and to learn about other people's travels so this is the perfect way to do both :)",
    author: "flipfaizan",
  },
  {
    quote: "Currently looking through all my friend's recs for my next trips",
    author: "jenakm",
  },
  {
    quote: "Maybe the best app I've ever used",
    author: "bellybubjoe",
  },
] as const;

export const APP_SCREENSHOTS = [
  `${SITE_URL}/screenshots/trip.png`,
  `${SITE_URL}/screenshots/ask.png`,
  `${SITE_URL}/screenshots/here-now.png`,
  `${SITE_URL}/screenshots/save.png`,
  `${SITE_URL}/screenshots/map.png`,
] as const;
