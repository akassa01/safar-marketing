import Link from "next/link";
import Nav from "@/components/Nav";
import Download from "@/components/Download";
import Footer from "@/components/Footer";
import { APP_STORE_URL } from "@/lib/appStore";
import { LANDING_PAGES, type LandingPageConfig } from "@/lib/landingPages";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export default function LandingPage({ page }: { page: LandingPageConfig }) {
  const pageUrl = `${SITE_URL}/${page.slug}`;
  const otherPages = LANDING_PAGES.filter((item) => item.slug !== page.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: page.metaTitle,
        description: page.metaDescription,
        inLanguage: "en",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#app` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: SITE_NAME,
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: page.navLabel,
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: page.faqs.map(({ question, answer }) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: {
            "@type": "Answer",
            text: answer,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Nav />
      <main>
        {/* Hero */}
        <section className="relative flex items-center bg-background overflow-hidden pt-28 pb-20 lg:pt-36 lg:pb-28">
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage: "radial-gradient(#2E2E2E 1.5px, transparent 1.5px)",
              backgroundSize: "32px 32px",
            }}
          />

          <div className="relative max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-12 items-center w-full">
            <div>
              <h1
                className="font-headline font-extrabold uppercase leading-[0.92] tracking-tight text-dark mb-6"
                style={{ fontSize: "clamp(2.75rem, 5vw, 4.75rem)" }}
              >
                {page.h1}
              </h1>
              <p className="text-dark/65 text-lg leading-relaxed mb-8 max-w-lg font-sans">
                {page.heroSummary}
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <a href={APP_STORE_URL} aria-label="Download Safar on the App Store">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/app-store-badge.svg"
                    alt="Download on the App Store"
                    width={160}
                    height={53}
                  />
                </a>
                <Link
                  href="/"
                  className="text-sm font-medium text-dark/70 hover:text-dark underline underline-offset-4 transition-colors"
                >
                  Explore all Safar features
                </Link>
              </div>
            </div>

            <div className="flex justify-center lg:justify-end">
              <div
                className="relative rounded-[44px] border-[7px] border-dark shadow-2xl -rotate-2 overflow-hidden"
                style={{ width: "260px", background: "#1a1a1a" }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={page.heroImage} alt={page.heroAlt} className="w-full block" />
              </div>
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="bg-background py-20 lg:py-28">
          <div className="max-w-6xl mx-auto px-6">
            <div className="max-w-2xl mb-14">
              <h2
                className="font-headline font-extrabold uppercase text-dark tracking-tight leading-[0.95] mb-4"
                style={{ fontSize: "clamp(2rem, 4vw, 3.25rem)" }}
              >
                {page.benefitsHeading}
              </h2>
              <p className="text-dark/60 text-lg leading-relaxed font-sans">
                {page.benefitsIntro}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {page.benefits.map(({ title, body }) => (
                <article
                  key={title}
                  className="bg-white rounded-3xl p-8 flex flex-col gap-3 shadow-sm"
                >
                  <h3 className="font-headline text-2xl font-extrabold uppercase tracking-tight text-dark leading-tight">
                    {title}
                  </h3>
                  <p className="text-dark/65 text-base leading-relaxed font-sans">{body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="bg-background py-16 lg:py-24">
          <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">
            <div>
              <h2
                className="font-headline font-extrabold uppercase text-dark tracking-tight leading-[0.95] mb-4"
                style={{ fontSize: "clamp(2rem, 4vw, 3.25rem)" }}
              >
                {page.stepsHeading}
              </h2>
              <p className="text-dark/60 text-lg leading-relaxed font-sans mb-10">
                {page.stepsIntro}
              </p>

              <ol className="flex flex-col gap-7">
                {page.steps.map(({ title, body }, index) => (
                  <li key={title} className="flex items-start gap-4">
                    <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-accent/15 text-sm font-semibold text-dark mt-0.5">
                      {index + 1}
                    </span>
                    <div>
                      <h3 className="text-dark font-semibold text-base font-sans mb-1">
                        {title}
                      </h3>
                      <p className="text-dark/65 text-base leading-relaxed font-sans">{body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="flex justify-center">
              <div
                className="relative rounded-[44px] border-[7px] border-dark shadow-2xl overflow-hidden"
                style={{ width: "min(300px, 80vw)", background: "#1a1a1a" }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={page.stepsImage}
                  alt={page.stepsAlt}
                  loading="lazy"
                  className="w-full block"
                />
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-background py-20 lg:py-28">
          <div className="max-w-4xl mx-auto px-6">
            <h2
              className="font-headline font-extrabold uppercase text-dark tracking-tight text-center leading-none mb-12"
              style={{ fontSize: "clamp(2rem, 4vw, 3.25rem)" }}
            >
              FAQ
            </h2>

            <dl className="flex flex-col gap-5">
              {page.faqs.map(({ question, answer }) => (
                <div key={question} className="bg-white rounded-3xl p-7 shadow-sm">
                  <dt className="text-dark font-semibold text-lg font-sans mb-2">{question}</dt>
                  <dd className="text-dark/65 text-base leading-relaxed font-sans">{answer}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Related guides */}
        <section className="bg-background pb-24 lg:pb-32">
          <div className="max-w-6xl mx-auto px-6">
            <h2
              className="font-headline font-extrabold uppercase text-dark tracking-tight text-center leading-none mb-10"
              style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.75rem)" }}
            >
              Built for every part of a trip
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {otherPages.map((other) => (
                <Link
                  key={other.slug}
                  href={`/${other.slug}`}
                  className="bg-white rounded-3xl p-7 shadow-sm hover:shadow-md transition-shadow flex flex-col gap-2"
                >
                  <span className="font-headline text-2xl font-extrabold uppercase tracking-tight text-dark leading-tight">
                    {other.ogTitle}
                  </span>
                  <span className="text-dark/60 text-sm leading-relaxed font-sans mt-1">
                    {other.metaDescription}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <Download />
      </main>
      <Footer />
    </>
  );
}
