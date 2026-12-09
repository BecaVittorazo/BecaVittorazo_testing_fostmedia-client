import { NewsletterForm } from "./content/NewsletterForm"

/** Orange newsletter panel used on the homepage and under articles. */
export default function NewsletterBanner() {
  return (
    <section data-tone="canvas" aria-labelledby="newsletter-title" className="bg-canvas px-4 py-section-sm md:px-block">
      <div className="container-page flex flex-col items-center rounded-panel bg-brand px-card py-section-sm text-center text-on-brand shadow-panel">
        <p className="mb-stack text-overline font-bold uppercase text-on-brand">FOST Newsletter</p>
        <h2 id="newsletter-title" className="mb-stack text-h2 font-semibold md:text-h1">
          A fresh perspective.
        </h2>
        <p className="mb-block max-w-xl text-body-lg text-on-brand">
          Get a weekly roundup of FOST articles, talks and events in your inbox.
        </p>
        <NewsletterForm tone="onBrand" className="max-w-xl" />
        <p className="mt-inline text-body-sm text-on-brand">
          FOST does not sell your information or share it with unaffiliated third parties.
        </p>
      </div>
    </section>
  )
}
