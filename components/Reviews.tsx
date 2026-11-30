// Verbatim App Store reviews. Update them by hand when better ones come in.
const reviews = [
  {
    quote: "i love to travel and to learn about other people's travels so this is the perfect way to do both :)",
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
];

function Stars() {
  return (
    <span className="text-accent tracking-[0.15em]" aria-hidden="true">
      ★★★★★
    </span>
  );
}

export default function Reviews() {
  return (
    <section className="bg-background pb-24 lg:pb-36">
      <div className="max-w-6xl mx-auto px-6">
        <p className="text-accent text-xs font-semibold tracking-[0.25em] uppercase text-center mb-4">
          From the App Store
        </p>
        <h2
          className="font-headline font-extrabold uppercase text-dark tracking-tight text-center leading-none mb-14"
          style={{ fontSize: "clamp(2.25rem, 4vw, 3.5rem)" }}
        >
          5.0 out of 5
        </h2>

        <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map(({ quote, author }) => (
            <li key={author} className="bg-white rounded-3xl p-8 flex flex-col gap-5 shadow-sm">
              <Stars />
              <blockquote className="text-dark text-lg leading-relaxed font-sans flex-1">
                &ldquo;{quote}&rdquo;
              </blockquote>
              <p className="text-dark/50 text-sm font-sans">{author}, App Store review</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
