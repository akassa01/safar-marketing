import Link from "next/link";

const features = [
  {
    title: "Plan a trip",
    description:
      "Add your dates and see everything for that city in one place: your saves, your friends' picks, and what's left to book.",
    image: "/screenshots/trip.png",
    alt: "An upcoming Toronto trip with Stay, Eat, and Do rings and a map of saved spots",
    links: [],
  },
  {
    title: "Ask friends who've been",
    description:
      "Send one link. Friends add their spots from any browser, no app needed, and you save the ones you want.",
    image: "/screenshots/ask.png",
    alt: "Three spots from friends, each with a note, waiting to be saved to the trip",
    links: [{ href: "/ask-friends", label: "See how Ask Friends works" }],
  },
  {
    title: "What's good right here",
    description:
      "Away from home, see your saved spots and friends' picks nearby, grouped by neighbourhood.",
    image: "/screenshots/here-now.png",
    alt: "Here Now in Toronto, listing nearby saved spots with their distances",
    links: [],
  },
  {
    title: "Save from anywhere",
    description:
      "Share a place from Apple Maps, a link, a post, or a screenshot. Safar finds it and saves it under the right city.",
    image: "/screenshots/save.png",
    alt: "The Save to Safar sheet for St. Lawrence Market in Toronto, with a category, Liked, Disliked, and Bucket List options, and a note field",
    links: [{ href: "/save-places", label: "How Save from anywhere works" }],
  },
  {
    title: "Your map",
    description:
      "Every city you've visited and every place you've saved, with notes for next time. Bring your lists from Google Maps or Beli.",
    image: "/screenshots/map.png",
    alt: "A profile with a world map of visited cities and counts of cities and countries",
    links: [
      { href: "/import-google-maps", label: "Import from Google Maps" },
      { href: "/import-beli", label: "Import from Beli" },
    ],
  },
];

export default function Features() {
  return (
    <section className="bg-background py-24 lg:py-36">
      <div className="max-w-7xl mx-auto px-6">
        {/* One feature per row; the phone alternates sides on desktop and stacks under the text on mobile. */}
        <div className="flex flex-col gap-24 lg:gap-32">
          {features.map(({ title, description, image, alt, links }, i) => (
            <div
              key={title}
              className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center max-w-5xl mx-auto w-full"
            >
              <div className={`text-center lg:text-left ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                <h2
                  className="font-headline font-extrabold uppercase text-dark tracking-tight leading-[0.95] mb-5"
                  style={{ fontSize: "clamp(2.25rem, 4vw, 3.5rem)" }}
                >
                  {title}
                </h2>
                <p className="text-dark/60 text-lg leading-relaxed font-sans max-w-md mx-auto lg:mx-0">
                  {description}
                </p>
                {links.length > 0 && (
                  <div className="mt-5 flex flex-wrap justify-center lg:justify-start gap-x-5 gap-y-2">
                    {links.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="text-sm font-medium text-accent hover:text-dark underline underline-offset-4 transition-colors"
                      >
                        {link.label} →
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <div className={`flex justify-center ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                <div
                  className="relative rounded-[44px] border-[7px] border-dark shadow-2xl overflow-hidden"
                  style={{ width: "min(320px, 80vw)", background: "#1a1a1a" }}
                >
                  <img src={image} alt={alt} loading="lazy" className="w-full block" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
