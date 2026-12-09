import { FiArrowRight } from "react-icons/fi"

type WelcomeBarProps = {
  /** Bold first part of the promise. */
  lead?: string
  /** Regular second part of the promise. */
  rest?: string
  cta?: { label: string; href: string }
}

/**
 * Announcement bar at the top of the homepage: the one-line promise and a
 * black pill button (orange on hover), on the ink → orange gradient.
 */
export default function WelcomeBar({
  lead = "A clear signal on the future of software technologies",
  rest = "for API, AI and digital business decision-makers.",
  cta = { label: "Read our story", href: "/blog/welcome-to-fostbeat" },
}: WelcomeBarProps) {
  return (
    <section data-page-bar aria-label="Announcement" className="bg-welcome-gradient px-4 py-stack text-white">
      <div className="container-page flex flex-wrap items-center justify-center gap-x-stack gap-y-inline text-center">
        <p className="text-body md:text-body-lg">
          <span className="font-semibold">{lead}</span> {rest}
        </p>
        {cta && (
          <a
            href={cta.href}
            className="focus-ring group inline-flex items-center justify-center rounded-full bg-ink px-4 py-1.5 text-center text-caption font-semibold uppercase tracking-wider text-white transition-colors hover:bg-brand hover:text-on-brand"
          >
            {/* Text and arrow sit together (no gap) and the pill centres them. */}
            {cta.label}
            <FiArrowRight
              aria-hidden="true"
              className="ml-0.5 h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
            />
          </a>
        )}
      </div>
    </section>
  )
}
