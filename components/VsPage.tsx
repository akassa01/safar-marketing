import Link from "next/link";
import Nav from "@/components/Nav";
import Download from "@/components/Download";
import Footer from "@/components/Footer";
import { APP_STORE_URL } from "@/lib/appStore";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { VS_PAGES, type VsPageConfig } from "@/lib/vsPages";

export default function VsPage({ page }: { page: VsPageConfig }) {
  const pageUrl = `${SITE_URL}/vs/${page.slug}`;
  const otherComparisons = VS_PAGES.filter((item) => item.slug !== page.slug);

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

        {/* Side-by-side table */}
        <section className="bg-background py-16 lg:py-24">
          <div className="max-w-5xl mx-auto px-6">
            <h2
              className="font-headline font-extrabold uppercase text-dark tracking-tight leading-[0.95] mb-10"
              style={{ fontSize: "clamp(2rem, 4vw, 3.25rem)" }}
            >
              Side-by-side comparison
            </h2>

            <div className="bg-white rounded-3xl shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse font-sans">
                  <thead>
                    <tr className="border-b border-dark/10">
                      <th className="py-5 px-6 text-xs font-semibold uppercase tracking-wider text-dark/50 w-1/4">
                        Feature
                      </th>
                      <th className="py-5 px-6 text-xs font-semibold uppercase tracking-wider text-accent w-[37.5%]">
                        Safar
                      </th>
                      <th className="py-5 px-6 text-xs font-semibold uppercase tracking-wider text-dark/60 w-[37.5%]">
                        {page.competitorName}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {page.rows.map((row) => (
                      <tr key={row.feature} className="border-b border-dark/8 last:border-b-0">
                        <th
                          scope="row"
                          className="py-5 px-6 text-sm font-semibold text-dark align-top"
                        >
                          {row.feature}
                        </th>
                        <td className="py-5 px-6 text-sm text-dark/85 leading-relaxed align-top">
                          {row.safar}
                        </td>
                        <td className="py-5 px-6 text-sm text-dark/70 leading-relaxed align-top">
                          {row.competitor}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* Which one fits */}
        <section className="bg-background py-16 lg:py-24">
          <div className="max-w-5xl mx-auto px-6">
            <h2
              className="font-headline font-extrabold uppercase text-dark tracking-tight leading-[0.95] mb-10"
              style={{ fontSize: "clamp(2rem, 4vw, 3.25rem)" }}
            >
              Which one fits how you travel?
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <article className="bg-white rounded-3xl p-8 shadow-sm">
                <h3 className="font-headline text-2xl font-extrabold uppercase tracking-tight text-dark mb-5">
                  {page.chooseSafarHeading}
                </h3>
                <ul className="space-y-3 text-dark/75 text-base leading-relaxed font-sans list-disc list-inside">
                  {page.chooseSafarPoints.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>

              <article className="bg-white rounded-3xl p-8 shadow-sm">
                <h3 className="font-headline text-2xl font-extrabold uppercase tracking-tight text-dark/80 mb-5">
                  {page.chooseCompetitorHeading}
                </h3>
                <ul className="space-y-3 text-dark/65 text-base leading-relaxed font-sans list-disc list-inside">
                  {page.chooseCompetitorPoints.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            </div>

            {page.relatedGuide && (
              <div className="mt-8 bg-accent/10 rounded-3xl p-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <p className="text-dark font-semibold text-base font-sans">
                    {page.relatedGuide.label}
                  </p>
                  <p className="text-dark/65 text-sm font-sans mt-1">
                    {page.relatedGuide.description}
                  </p>
                </div>
                <Link
                  href={page.relatedGuide.href}
                  className="flex-none text-sm font-medium text-dark border border-dark/20 rounded-full px-5 py-2.5 hover:bg-dark hover:text-background transition-colors text-center"
                >
                  Read the guide →
                </Link>
              </div>
            )}
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-background py-16 lg:py-24">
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

        {/* Other comparisons */}
        <section className="bg-background pb-24 lg:pb-32">
          <div className="max-w-5xl mx-auto px-6">
            <h2
              className="font-headline font-extrabold uppercase text-dark tracking-tight text-center leading-none mb-10"
              style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.75rem)" }}
            >
              More comparisons
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {otherComparisons.map((other) => (
                <Link
                  key={other.slug}
                  href={`/vs/${other.slug}`}
                  className="bg-white rounded-3xl p-7 shadow-sm hover:shadow-md transition-shadow flex flex-col gap-2"
                >
                  <span className="font-headline text-2xl font-extrabold uppercase tracking-tight text-dark leading-tight">
                    {other.navLabel}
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
