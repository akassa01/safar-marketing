import type { Metadata } from "next";
import { SITE_NAME } from "@/lib/site";

export type LandingSlug =
  | "import-google-maps"
  | "import-beli"
  | "ask-friends"
  | "save-places";

export interface LandingPageConfig {
  slug: LandingSlug;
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
  benefitsHeading: string;
  benefitsIntro: string;
  benefits: readonly {
    title: string;
    body: string;
  }[];
  stepsHeading: string;
  stepsIntro: string;
  stepsImage: string;
  stepsAlt: string;
  steps: readonly {
    title: string;
    body: string;
  }[];
  faqs: readonly {
    question: string;
    answer: string;
  }[];
}

export const LANDING_PAGES: readonly LandingPageConfig[] = [
  {
    slug: "import-google-maps",
    navLabel: "Import Google Maps",
    metaTitle: "Import Google Maps Saved Places into Your Travel Map | Safar",
    metaDescription:
      "Turn messy Google Maps saved places and Takeout CSV lists into a city-by-city travel map and trip planner on iPhone. Review every spot before you save.",
    ogLeadIn: "Import from Google Maps",
    ogTitle: "Turn your saved pins into a travel map",
    ogDetail: "City-grouped import on iPhone",
    h1: "Import Google Maps saved places into your travel map.",
    heroSummary:
      "Google Maps is great for directions, but terrible once you have hundreds of pins spread across dozens of cities. Bring your saved lists into Safar and see every spot grouped by city, ready for your next trip.",
    heroImage: "/screenshots/map.png",
    heroAlt: "Safar profile showing a world map of visited cities and saved places",
    benefitsHeading: "Why move saved places out of Google Maps",
    benefitsIntro:
      "Keep Google Maps for navigation and use Safar to remember where you have been and plan where you are going.",
    benefits: [
      {
        title: "Grouped by city automatically",
        body: "Import a Google Takeout CSV (or unzipped Takeout folder), share a Google Maps place link, or paste a list of spots. Safar sorts every place under the right city so you never dig through one giant list of pins again.",
      },
      {
        title: "Visited vs. want to go stays clean",
        body: "Past trips come in as places you have been, while lists named Want to go, Wishlist, or Bucket List stay on your bucket list. You can flip any city or individual spot before saving.",
      },
      {
        title: "Imports quietly, never spams friends",
        body: "Backfilling 20 cities and 200 spots will not flood your friends' feed with posts. Review every match on one screen and save everything privately to your map.",
      },
    ],
    stepsHeading: "How to import your Google Maps lists",
    stepsIntro:
      "One import screen handles Google Takeout CSVs, unzipped Takeout folders, place links, and pasted lists with no setup wizard.",
    stepsImage: "/screenshots/trip.png",
    stepsAlt: "A Toronto trip in Safar showing Stay, Eat, and Do rings and a city map of saved spots",
    steps: [
      {
        title: "Export your Google Maps list",
        body: "Download your Saved Places CSV from Google Takeout (or keep the unzipped Takeout folder), or copy a list of spot names directly on your iPhone.",
      },
      {
        title: "Drop it into Safar Import",
        body: "Open Import in Safar and paste your list or select your CSV. Safar detects the format automatically without making you pick a source first.",
      },
      {
        title: "Review by city and confirm",
        body: "Check each city group, toggle any spot between Visited and Want to go, and remove anything outdated before it touches your map.",
      },
      {
        title: "Plan trips with everything in one place",
        body: "Next time you book a city, your imported saves appear right alongside friends' picks, Stay/Eat/Do rings, and neighbourhood grouping when you arrive.",
      },
    ],
    faqs: [
      {
        question: "How do I export my saved places from Google Maps?",
        answer:
          "Visit Google Takeout (takeout.google.com), select Saved, and export your lists as CSV files. You can also share or paste individual Google Maps place links straight into Safar on iPhone.",
      },
      {
        question: "Will importing Google Maps places mix up places I have been with my bucket list?",
        answer:
          "No. Safar keeps lists named Want to go, Wishlist, or Bucket List as bucket-list spots, while backfilling past lists as visited by default. You can adjust any city or place in the review screen before saving.",
      },
      {
        question: "Will a bulk import send notifications or posts to my friends?",
        answer:
          "No. Bulk imports never publish posts to the friends feed, so you can backfill years of travel history quietly.",
      },
      {
        question: "Is Safar free to use on iPhone?",
        answer:
          "Yes. Safar is free on iPhone on the App Store and includes Google Maps import, your personal travel map, trip planning, and friends' picks.",
      },
    ],
  },
  {
    slug: "import-beli",
    navLabel: "Import Beli",
    metaTitle: "Import Beli Lists into Your Travel Map | Safar",
    metaDescription:
      "Bring your Beli restaurant lists into Safar and combine them with hotels, bars, parks, and friends' travel picks on one city-by-city iPhone travel map.",
    ogLeadIn: "Import from Beli",
    ogTitle: "Bring your Beli lists onto your travel map",
    ogDetail: "Restaurants plus every other spot in one city view",
    h1: "Bring your Beli lists into your travel map.",
    heroSummary:
      "Love tracking restaurants on Beli, but need a place for hotels, cafes, neighbourhoods, and everything else on a trip? Import your Beli lists into Safar and see every spot by city alongside your friends' picks.",
    heroImage: "/screenshots/map.png",
    heroAlt: "Safar profile showing a world map of visited cities and saved places",
    benefitsHeading: "Beli for food, Safar for the whole trip",
    benefitsIntro:
      "Keep ranking meals on Beli while organizing full trips, visited cities, and non-restaurant spots on one map.",
    benefits: [
      {
        title: "Built-in Beli list recognition",
        body: "Paste your Beli list into Safar's Import screen. Safar recognizes the format automatically and groups every restaurant under the right city.",
      },
      {
        title: "Restaurants alongside hotels, bars, and sights",
        body: "See your imported Beli spots next to boutiques, parks, museums, and stays on one city map, grouped by neighbourhood when you are actually in town.",
      },
      {
        title: "Review before anything saves",
        body: "Check every matched restaurant and city, switch individual spots between Been and Want to go, and import quietly without posting to your friends' feed.",
      },
    ],
    stepsHeading: "How to bring your Beli list into Safar",
    stepsIntro:
      "Move your saved spots over in under two minutes with full control over every city and place.",
    stepsImage: "/screenshots/here-now.png",
    stepsAlt: "Here Now in Safar listing nearby saved spots and friends' picks in Toronto with distances",
    steps: [
      {
        title: "Copy or share your Beli list",
        body: "Grab your Been or Want to Try list from Beli on your iPhone.",
      },
      {
        title: "Paste into Safar Import",
        body: "Open Import in Safar and paste your list. There is no extra source picker because Safar detects Beli formatting directly.",
      },
      {
        title: "Check cities and Want to go vs. Been",
        body: "Safar organizes every restaurant by city and lets you review or flip any place before saving.",
      },
      {
        title: "Use Here Now on your next trip",
        body: "When you land in a new city, open Here Now to see your imported Beli spots and friends' picks nearby, grouped by neighbourhood.",
      },
    ],
    faqs: [
      {
        question: "Can I use Safar alongside Beli instead of replacing it?",
        answer:
          "Yes. Many travellers keep Beli for detailed restaurant rankings and import their lists into Safar so food spots sit on the same city map as hotels, cafes, shops, and activities.",
      },
      {
        question: "Does importing from Beli separate Been from Want to Try?",
        answer:
          "Yes. Lists labeled Want to go, Want to try, or Bucket List stay on your bucket list, and you can flip any individual city or restaurant during review before saving.",
      },
      {
        question: "Will importing my Beli history spam my Safar friends?",
        answer:
          "No. Imports never create feed posts, so you can bring over dozens of cities at once quietly.",
      },
      {
        question: "Can I also collect picks from friends who do not use Beli or Safar?",
        answer:
          "Yes. With Safar's Ask Friends link, anyone can send you their favorite spots for a city from any web browser with no app or account required.",
      },
    ],
  },
  {
    slug: "ask-friends",
    navLabel: "Ask Friends",
    metaTitle: "Collect Travel Recommendations from Friends With One Link | Safar",
    metaDescription:
      "Send one shareable link to collect travel recommendations from friends in any browser, with no app or login required. Every pick lands inside your trip map.",
    ogLeadIn: "Ask Friends",
    ogTitle: "Collect travel recs with one link",
    ogDetail: "Friends add spots in any browser, no app needed",
    h1: "Collect travel recommendations from friends with one link.",
    heroSummary:
      "Stop losing restaurant recs in iMessage threads, Instagram DMs, and half-finished Notes docs. Send one link for your trip: friends add their favorite spots in any browser with no app needed, and every pick lands straight inside that city on Safar.",
    heroImage: "/screenshots/ask.png",
    heroAlt: "Three spots from friends in Safar, each with a personal note, waiting to be saved to the trip",
    benefitsHeading: "No more screenshots of group chats",
    benefitsIntro:
      "Everyone loves sharing their favorite spots from a trip, as long as it takes thirty seconds and does not force them to download an app.",
    benefits: [
      {
        title: "No app and no login for your friends",
        body: "Share your link in a group chat, text, or Instagram story. Friends open it in Safari or Chrome, search real places in that city, add a quick note, and hit submit.",
      },
      {
        title: "Every pick arrives with context",
        body: "Each recommendation lands in your trip inbox tagged with your friend's name and note so you remember why you saved that wine bar six months later.",
      },
      {
        title: "Save what fits, skip the rest",
        body: "Tap Save to add a friend's pick straight to your city map and trip plan. Already have a spot saved? Safar tells you instead of creating duplicates.",
      },
    ],
    stepsHeading: "How Ask Friends works",
    stepsIntro:
      "From one text message to an organized city map in under a minute.",
    stepsImage: "/screenshots/trip.png",
    stepsAlt: "An upcoming Toronto trip in Safar combining your saves and friends' picks on one map",
    steps: [
      {
        title: "Create a link for your upcoming city",
        body: "Open any upcoming trip or bucket-list city in Safar, tap Ask Friends, and optionally add a one-line note about what you are looking for.",
      },
      {
        title: "Drop the link in any chat",
        body: "Send your getsafar.ca/ask link to friends who have been. The link opens straight in their browser with zero sign-up friction.",
      },
      {
        title: "Friends add spots and notes",
        body: "They search places inside that city, pick a category, and jot down what to order or when to go.",
      },
      {
        title: "Review picks inside your trip",
        body: "Every submission shows up under your trip in Safar. Save the ones you want onto your map and see them grouped by neighbourhood once you arrive.",
      },
    ],
    faqs: [
      {
        question: "Do my friends need the Safar app or an account to send recommendations?",
        answer:
          "No. Your Ask Friends link opens directly in any mobile or desktop web browser. Friends just type their name, search places in your city, add an optional note, and submit.",
      },
      {
        question: "Are my Ask Friends links indexed on Google?",
        answer:
          "No. Every Ask Friends page is marked noindex and uses a private token, so only people you share the link with can add spots.",
      },
      {
        question: "What happens if a friend recommends a spot I already saved?",
        answer:
          "Safar recognizes spots you already have on your visited or bucket list so you never end up with duplicate pins, and can attach their note cleanly.",
      },
      {
        question: "Can I see friends' picks on a map while I am walking around the city?",
        answer:
          "Yes. Once you save picks to your trip, they appear on your city map, in Here Now sorted by distance, and grouped By neighbourhood.",
      },
    ],
  },
  {
    slug: "save-places",
    navLabel: "Save Places",
    metaTitle: "Save Places from Screenshots, Links & Apple Maps | Safar",
    metaDescription:
      "Save restaurants, cafes, hotels, and travel spots from screenshots, Apple Maps, posts, or web links on iPhone. Safar files every spot under the right city.",
    ogLeadIn: "Save From Anywhere",
    ogTitle: "Save spots from screenshots, links & Apple Maps",
    ogDetail: "Filed under the right city on your iPhone travel map",
    h1: "Save places from screenshots, links, and Apple Maps.",
    heroSummary:
      "Great travel spots show up everywhere: an Apple Maps pin, an article, a post, or a screenshot buried in your camera roll. Share any of them to Safar from the iOS share sheet and it finds the place and files it under the right city.",
    heroImage: "/screenshots/save.png",
    heroAlt: "The Save to Safar share sheet for St. Lawrence Market in Toronto with category, Liked, Disliked, Bucket List, and note controls",
    benefitsHeading: "Stop losing places in your camera roll",
    benefitsIntro:
      "One iOS share sheet keeps every recommendation organized by city instead of scattered across five apps.",
    benefits: [
      {
        title: "Works from any iPhone app",
        body: "Share directly from Apple Maps, Safari, Photos, Notes, or social apps using the native iOS share sheet. No copy-pasting addresses back and forth.",
      },
      {
        title: "Screenshots, links, and multi-spot lists",
        body: "Share a single restaurant to open the full editor right away, or share a list or article with multiple spots to get a clean city-grouped checklist.",
      },
      {
        title: "Processed on device, confirmed by you",
        body: "Safar reads links, lists, and screenshots on your iPhone, matches real places, and lets you pick Bucket List, Liked, or Disliked plus a note before saving.",
      },
    ],
    stepsHeading: "How Save from anywhere works",
    stepsIntro:
      "Capture a spot the second you see it and actually find it again when you land.",
    stepsImage: "/screenshots/here-now.png",
    stepsAlt: "Here Now in Safar showing saved spots nearby in Toronto",
    steps: [
      {
        title: "Tap Share on any map, link, or screenshot",
        body: "See a cafe in an article, a spot in Apple Maps, or a screenshot in your Photos library? Tap the iOS Share button and pick Safar.",
      },
      {
        title: "Safar finds the place and city",
        body: "Maps links, web pages, text lists, and screenshots are read on your iPhone and matched to the real place under the right city.",
      },
      {
        title: "Tag it and add a quick note",
        body: "Choose Bucket List, Liked, or Disliked, pick a category, and jot down who recommended it or what to try.",
      },
      {
        title: "See it nearby when you travel",
        body: "When you are actually in that city, open Here Now or your trip map to see every spot you saved months ago, grouped by neighbourhood.",
      },
    ],
    faqs: [
      {
        question: "Can I save places from a screenshot of an Instagram or TikTok post?",
        answer:
          "Yes. Take a screenshot, tap Share in Photos, and choose Safar. Safar reads the place names on your iPhone, matches them on the map, and lets you confirm before saving them under the right city.",
      },
      {
        question: "What happens if I share an article or list with multiple places?",
        answer:
          "For 2 to 10 spots, Safar shows a city-grouped checklist right in the share sheet. For longer lists with more than 10 spots, Safar queues them for the full Import review screen next time you open the app.",
      },
      {
        question: "Does Safar send my screenshots to a paid cloud AI?",
        answer:
          "No. Screenshot text reading and place extraction run on your iPhone with deterministic checks, and nothing is saved until you confirm the matched places.",
      },
      {
        question: "Can I save places from Apple Maps too?",
        answer:
          "Yes. Sharing directly from Apple Maps opens the Save to Safar sheet immediately with the place, city, and category ready to save.",
      },
    ],
  },
] as const;

export function getLandingPage(slug: LandingSlug): LandingPageConfig {
  const found = LANDING_PAGES.find((page) => page.slug === slug);
  if (!found) {
    throw new Error(`Unknown landing page slug: ${slug}`);
  }
  return found;
}

export function landingPageMetadata(page: LandingPageConfig): Metadata {
  const url = `/${page.slug}`;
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
