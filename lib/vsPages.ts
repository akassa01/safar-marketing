import type { Metadata } from "next";
import { SITE_NAME } from "@/lib/site";

export type VsSlug = "google-maps" | "mapstr" | "wanderlog" | "polarsteps";

export interface ComparisonRow {
  feature: string;
  safar: string;
  competitor: string;
}

export interface VsPageConfig {
  slug: VsSlug;
  competitorName: string;
  navLabel: string;
  metaTitle: string;
  metaDescription: string;
  ogLeadIn: string;
  ogTitle: string;
  ogDetail: string;
  h1: string;
  heroSummary: string;
  heroImage: string;
  heroAlt: string;
  rows: readonly ComparisonRow[];
  chooseSafarHeading: string;
  chooseSafarPoints: readonly string[];
  chooseCompetitorHeading: string;
  chooseCompetitorPoints: readonly string[];
  relatedGuide?: {
    href: string;
    label: string;
    description: string;
  };
  faqs: readonly {
    question: string;
    answer: string;
  }[];
}

export const VS_PAGES: readonly VsPageConfig[] = [
  {
    slug: "google-maps",
    competitorName: "Google Maps",
    navLabel: "Safar vs Google Maps",
    metaTitle: "Safar vs Google Maps Lists for Travel Planning | Safar",
    metaDescription:
      "Compare Safar and Google Maps saved lists for organizing travel spots, collecting friends' recommendations, and planning trips on iPhone.",
    ogLeadIn: "Safar vs Google Maps",
    ogTitle: "Your travel map vs. hundreds of scattered pins",
    ogDetail: "City-grouped trips, notes, and friends' picks on iPhone",
    h1: "Safar vs Google Maps Lists.",
    heroSummary:
      "Google Maps is genuinely unbeatable for directions, transit times, opening hours, and crowdsourced reviews, and almost everyone already has it. It just was never built to be a travel home: once your saved pins pile up across trips, Safar gives them real structure by city, trip, and friends' picks.",
    heroImage: "/screenshots/map.png",
    heroAlt: "Safar profile showing a world map of visited cities and saved places",
    rows: [
      {
        feature: "Navigation, hours & reviews",
        safar: "Opens places in Maps when you are ready to walk or drive there",
        competitor: "Best-in-class live directions, transit times, hours, and crowdsourced reviews",
      },
      {
        feature: "Platforms & availability",
        safar: "Native iPhone app, plus web links for Ask Friends and shared city guides",
        competitor: "Available everywhere on iOS, Android, and desktop web",
      },
      {
        feature: "Organization across trips",
        safar: "Grouped automatically by city, trip, category, and neighbourhood",
        competitor: "Custom lists are easy to start, though hundreds of pins across trips blur together",
      },
      {
        feature: "Collecting recs from friends",
        safar: "Send one Ask Friends link; friends add spots in any browser with no app or login",
        competitor: "Collaborative lists work well when everyone is already signed into Google Maps",
      },
      {
        feature: "Trip planning view",
        safar: "Dedicated trip card with dates, Stay/Eat/Do rings, private stay, and city map",
        competitor: "No trip dates, readiness view, or separation between past trips and upcoming ones",
      },
      {
        feature: "Save from screenshots & social",
        safar: "Share a screenshot, link, or Apple Maps pin straight to Safar from iOS",
        competitor: "Best when searching and pinning places manually inside Google Maps",
      },
    ],
    chooseSafarHeading: "Why Safar is the better travel home",
    chooseSafarPoints: [
      "Every city you have visited and every spot you saved lives in one calm map instead of scattered star lists.",
      "Upcoming trips pull your saves, your friends' picks, and what is left to book into one focused city view.",
      "Friends can send recommendations from any browser without signing into a shared Google list.",
      "You can import your existing Google Maps Takeout CSVs and Beli lists, then still open Maps whenever you need directions.",
    ],
    chooseCompetitorHeading: "Where Google Maps is better",
    chooseCompetitorPoints: [
      "Live driving, walking, and public transit navigation around the world.",
      "Real-time business hours, Street View, menus, and deep public reviews.",
      "Zero learning curve across Android, iPhone, and desktop browsers.",
    ],
    relatedGuide: {
      href: "/import-google-maps",
      label: "Already have hundreds of Google Maps pins? See how Google Maps import works",
      description:
        "Bring your Google Takeout CSV or unzipped Takeout folder into Safar grouped by city in under two minutes.",
    },
    faqs: [
      {
        question: "Do I have to stop using Google Maps if I use Safar?",
        answer:
          "No, and you probably should not. Google Maps is still the best tool for live directions, transit, and checking whether a spot is open. Safar is the better home for remembering where you have been, collecting friends' recs, and planning what to hit on a trip.",
      },
      {
        question: "Can I import my existing Google Maps saved places into Safar?",
        answer:
          "Yes. Export your Saved lists from Google Takeout as CSVs (or select the unzipped Takeout folder) and import them in Safar. You can also share individual Google Maps place links straight from iOS.",
      },
      {
        question: "Why not just use a collaborative Google Maps list for friend recs?",
        answer:
          "Collaborative Google Maps lists are genuinely handy when a whole group is co-editing one map on Google. When you just want quick picks from friends who have been to a city, Safar's Ask Friends link works in any browser with no login and lets you choose which spots make it onto your trip.",
      },
      {
        question: "Is Safar free on iPhone?",
        answer:
          "Yes. Safar is free on iPhone on the App Store, including Google Maps import, unlimited saved places, trip planning, and Ask Friends links.",
      },
    ],
  },
  {
    slug: "mapstr",
    competitorName: "Mapstr",
    navLabel: "Safar vs Mapstr",
    metaTitle: "Safar vs Mapstr | iPhone Travel Map & Friends' Picks",
    metaDescription:
      "Compare Safar and Mapstr for saving favorite places on iPhone. See how they differ on free place limits, trip planning, Beli import, and collecting friends' picks.",
    ogLeadIn: "Safar vs Mapstr",
    ogTitle: "Built for trips, not just pins",
    ogDetail: "Free on iPhone with trip planning and browser-only friend recs",
    h1: "Safar vs Mapstr.",
    heroSummary:
      "Mapstr did a lot to popularize personal place maps, and it still shines if you love custom hashtag systems, follow curated media maps, or need Android. For iPhone travellers, though, Safar goes further where it counts: no 300-place free cap, real trip planning, Beli import, and friend recommendations that do not require an app.",
    heroImage: "/screenshots/trip.png",
    heroAlt: "An upcoming Toronto trip in Safar with Stay, Eat, and Do rings and a map of saved spots",
    rows: [
      {
        feature: "Custom tags & curated maps",
        safar: "Clean built-in categories, city grouping, and notes with zero tag upkeep",
        competitor: "Richer custom hashtags, pin colors, and public maps from creators and publications",
      },
      {
        feature: "Platforms",
        safar: "Native SwiftUI iPhone app + web views for shared city guides and Ask Friends",
        competitor: "Full apps on both iOS and Android",
      },
      {
        feature: "Free tier place limit",
        safar: "Free on iPhone with no 300-place cap",
        competitor: "Free up to 300 saved places; Mapstr Plus subscription unlocks unlimited spots",
      },
      {
        feature: "Trip planning",
        safar: "Dedicated upcoming trips with dates, Stay/Eat/Do rings, private stay, and return trips",
        competitor: "Focused on your global pin map and tags rather than dedicated trip views",
      },
      {
        feature: "Ask friends for picks",
        safar: "Send one Ask Friends link; friends add spots in any browser with no app or account",
        competitor: "Great for browsing friends' maps once they are on Mapstr",
      },
      {
        feature: "Import & saving",
        safar: "City-grouped import for Google Maps, Beli, and text, plus iOS screenshot and link sharing",
        competitor: "Supports Google Maps, CSV, KML, and social links with rich place metadata",
      },
    ],
    chooseSafarHeading: "Why Safar is the better fit overall on iPhone",
    chooseSafarPoints: [
      "You never hit a 300-place paywall just for saving places over a few years of travel.",
      "Your saved map connects directly to upcoming trips with dates, Stay/Eat/Do rings, and neighbourhood grouping when you arrive.",
      "Friends can drop their favorite spots into your trip from any browser, even if they never install Safar.",
      "Native iPhone feel with built-in Beli and Google Maps import organized automatically by city.",
    ],
    chooseCompetitorHeading: "Where Mapstr is better",
    chooseCompetitorPoints: [
      "Cross-platform support if you use Android or switch between Android and iOS.",
      "Following curated maps from magazines, chefs, and creators alongside custom hashtag systems.",
      "Built-in restaurant booking availability filters and partner perks on Mapstr Plus.",
    ],
    relatedGuide: {
      href: "/ask-friends",
      label: "See how Ask Friends collects recommendations without forcing friends to download an app",
      description:
        "Share one link per city and review every pick with your friend's note right inside your trip.",
    },
    faqs: [
      {
        question: "Does Safar have a 300-place limit like Mapstr's free plan?",
        answer:
          "No. Safar is free on iPhone and does not cap your saved places at 300.",
      },
      {
        question: "What does Mapstr do better than Safar?",
        answer:
          "Mapstr has an Android app, deeper custom hashtagging, and a big library of public maps from publications and creators. If you want a cleaner iPhone app that connects your map directly to real trip planning and lets friends contribute without downloading anything, Safar fits better.",
      },
      {
        question: "Can I bring my saved places from Google Maps or Beli into Safar?",
        answer:
          "Yes. Safar's city-grouped Import accepts Google Maps Takeout CSVs, individual Google Maps place links, Beli lists, and plain text lists without posting spam to your friends' feed.",
      },
      {
        question: "Does Safar work on Android?",
        answer:
          "Safar is iPhone-only right now, though friends on Android or desktop can view shared city guides and send recommendations through your Ask Friends links in any web browser.",
      },
    ],
  },
  {
    slug: "wanderlog",
    competitorName: "Wanderlog",
    navLabel: "Safar vs Wanderlog",
    metaTitle: "Safar vs Wanderlog | Travel Map vs Itinerary Builder",
    metaDescription:
      "Compare Safar and Wanderlog. Choose between a calm iPhone travel map built around saved places and friends' picks, or a full day-by-day itinerary planner.",
    ogLeadIn: "Safar vs Wanderlog",
    ogTitle: "A calm travel map vs. a full itinerary spreadsheet",
    ogDetail: "Save spots, ask friends, and explore by neighbourhood on iPhone",
    h1: "Safar vs Wanderlog.",
    heroSummary:
      "Wanderlog is genuinely one of the strongest itinerary builders around if you are coordinating a multi-stop road trip, forwarding flight confirmations, and splitting group budgets. Most trips do not need a spreadsheet, though, and for everyday travel planning and remembering places, Safar is far calmer and faster to live in.",
    heroImage: "/screenshots/here-now.png",
    heroAlt: "Here Now in Safar listing nearby saved spots and friends' picks in Toronto with distances",
    rows: [
      {
        feature: "Budgets, bookings & road trips",
        safar: "Intentionally lightweight: private stay + places without spreadsheet clutter",
        competitor: "Best-in-class expense splitting, email reservation forwarding, and Pro route optimization",
      },
      {
        feature: "Desktop & group co-editing",
        safar: "Native iPhone app with browser-only links for friends to drop picks",
        competitor: "Full web, iOS, and Android apps built for real-time group itinerary editing",
      },
      {
        feature: "Planning style",
        safar: "Calm, city-first trip hub: Stay/Eat/Do rings, map, and neighbourhood grouping",
        competitor: "Detailed day-by-day itinerary builder, checklists, and structured daily schedules",
      },
      {
        feature: "Lifetime travel map",
        safar: "Permanent world map of every visited city, bucket list, and favorite spot",
        competitor: "Organized around individual trip documents rather than a lifetime travel map",
      },
      {
        feature: "Offline access",
        safar: "Cached cities and saved places work offline on iPhone for free",
        competitor: "Offline maps and plans require a Wanderlog Pro subscription",
      },
      {
        feature: "Saving spots year-round",
        safar: "Native iOS share sheet for screenshots, Apple Maps, links, Google Maps, and Beli",
        competitor: "Geared toward actively building a trip rather than casual year-round place saving",
      },
    ],
    chooseSafarHeading: "Why Safar is the better everyday travel app",
    chooseSafarPoints: [
      "You want to save great spots all year round and have them waiting whenever you book a city.",
      "You prefer exploring by neighbourhood and seeing what is good right nearby instead of following an hour-by-hour schedule.",
      "You want one home for both past trips (your visited world map) and upcoming trips, with offline access included for free.",
      "You want a calm, native iPhone app rather than a dense trip document.",
    ],
    chooseCompetitorHeading: "Where Wanderlog is better",
    chooseCompetitorPoints: [
      "Multi-stop road trips where route optimization and driving times between stops matter.",
      "Group trips that need shared expense splitting, budgets, and live co-editing on desktop.",
      "Keeping flight, car rental, and hotel confirmation emails inside one itinerary.",
    ],
    relatedGuide: {
      href: "/save-places",
      label: "See how Safar saves places from screenshots, Apple Maps, and links all year round",
      description:
        "Capture spots the moment you see them and find them waiting on your trip map months later.",
    },
    faqs: [
      {
        question: "What does Wanderlog do better than Safar?",
        answer:
          "Wanderlog is better when you need a structured day-by-day schedule, group expense splitting, flight email forwarding, or automated road-trip route optimization. Safar is better for everything before and between those heavy itineraries: building a personal travel map, saving spots from anywhere, gathering friends' picks, and deciding where to go in the moment.",
      },
      {
        question: "Does Safar work offline while travelling?",
        answer:
          "Yes. Safar caches your cities and saved places on your iPhone so you can pull up your map and notes without cell service or a paid subscription.",
      },
      {
        question: "Can I use Safar if I already have Google Maps or Beli lists?",
        answer:
          "Yes. You can paste a list of places or import a Google Maps CSV or Beli list into Safar's city-grouped Import screen and review every match before saving.",
      },
      {
        question: "Is Safar available on web or Android?",
        answer:
          "The Safar app is iPhone-only right now. Shared city guides and Ask Friends recommendation links work in any mobile or desktop browser with no app required.",
      },
    ],
  },
  {
    slug: "polarsteps",
    competitorName: "Polarsteps",
    navLabel: "Safar vs Polarsteps",
    metaTitle: "Safar vs Polarsteps | Travel Map & Friends' Picks vs GPS Journal",
    metaDescription:
      "Compare Safar and Polarsteps on iPhone. Choose between a city-and-place travel map built around saved spots and friends' picks, or a GPS route tracker and photo journal.",
    ogLeadIn: "Safar vs Polarsteps",
    ogTitle: "Saved places and friends' picks vs. a GPS travel diary",
    ogDetail: "City-first travel map and trip planning on iPhone",
    h1: "Safar vs Polarsteps.",
    heroSummary:
      "Polarsteps is genuinely awesome if you want to record a big trip with an automatic GPS route line, share a photo diary with family back home, and print a hardcover book afterward. Most travel, though, is about remembering great places and deciding where to go next, and that is where Safar is far more useful trip after trip.",
    heroImage: "/screenshots/map.png",
    heroAlt: "Safar profile showing a world map of visited cities and saved places",
    rows: [
      {
        feature: "GPS route tracking & photo journal",
        safar: "Focused on places and short personal notes rather than route lines or photo blogs",
        competitor: "Best-in-class low-battery GPS route line, multi-photo steps, and live family updates",
      },
      {
        feature: "Printed Travel Books & Android",
        safar: "iPhone-only digital travel map (with browser views for shared guides and Ask Friends)",
        competitor: "Automatic printed hardcover Travel Books plus full iOS and Android apps",
      },
      {
        feature: "Saving specific restaurants & spots",
        safar: "Save from Apple Maps, screenshots, links, Google Maps CSV, or Beli lists",
        competitor: "Great for logging trip stops, though not built as a year-round saved-places database",
      },
      {
        feature: "Collecting recs from friends",
        safar: "Send one Ask Friends link; friends add spots from any browser with no app or login",
        competitor: "Designed for friends and family to follow your journey rather than send you picks",
      },
      {
        feature: "On-the-ground browsing",
        safar: "Here Now shows your saved spots and friends' picks nearby, grouped by neighbourhood",
        competitor: "Destination guides and route maps rather than your own neighbourhood shortlist",
      },
      {
        feature: "Backfilling past travel",
        safar: "Log past cities and bulk-import Google Maps or Beli lists quietly without GPS tracking",
        competitor: "Past trips can be added manually, though GPS route lines only record live as you travel",
      },
    ],
    chooseSafarHeading: "Why Safar is more useful across every trip",
    chooseSafarPoints: [
      "You want an active travel map that actually helps you plan your next trip, not just look back on old ones.",
      "You care more about saving specific restaurants, cafes, hotels, and bars than writing long travel blog posts.",
      "You want to backfill years of travel from Google Maps or Beli without running background GPS tracking.",
      "You want to ask friends who have been for picks and pull them up by neighbourhood once you land.",
    ],
    chooseCompetitorHeading: "Where Polarsteps is better",
    chooseCompetitorPoints: [
      "Tracking an epic multi-week backpacking trip or road trip with an automatic dotted GPS route line.",
      "Keeping family and friends updated with multi-photo journal entries while you are away.",
      "Turning your finished trip and photos into a printed hardcover Travel Book.",
      "Android support alongside iOS.",
    ],
    relatedGuide: {
      href: "/import-google-maps",
      label: "Already have years of saved travel spots? Bring them into Safar in one import",
      description:
        "Import Google Maps lists, Beli lists, or plain city lists grouped automatically by city.",
    },
    faqs: [
      {
        question: "What does Polarsteps do better than Safar?",
        answer:
          "Polarsteps is hard to beat for automatic GPS route tracking, long-form photo journaling for family back home, and printed hardcover Travel Books. Safar is better as an everyday travel map you actually use to save spots, collect friends' picks, and navigate a city when you arrive.",
      },
      {
        question: "Does Safar track my GPS route in the background like Polarsteps?",
        answer:
          "No. Safar does not run continuous background GPS route tracking. You log the cities you have visited, plan upcoming trips, and save the specific places you loved or want to try.",
      },
      {
        question: "Can I use Safar to backfill trips I took years ago?",
        answer:
          "Yes. You can add past cities in seconds and bulk-import saved places from Google Maps or Beli grouped automatically by city, without spamming your friends' feed.",
      },
      {
        question: "Can I use Polarsteps and Safar together?",
        answer:
          "Sure. Some travellers use Polarsteps as a photo diary on a once-in-a-lifetime trip and keep Safar as their permanent map of visited cities, saved spots, and friends' recommendations across every trip.",
      },
    ],
  },
] as const;

export function getVsPage(slug: VsSlug): VsPageConfig {
  const found = VS_PAGES.find((page) => page.slug === slug);
  if (!found) {
    throw new Error(`Unknown vs page slug: ${slug}`);
  }
  return found;
}

export function vsPageMetadata(page: VsPageConfig): Metadata {
  const url = `/vs/${page.slug}`;
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      url,
      title: page.metaTitle,
      description: page.metaDescription,
    },
    twitter: {
      card: "summary_large_image",
      title: page.metaTitle,
      description: page.metaDescription,
    },
  };
}
