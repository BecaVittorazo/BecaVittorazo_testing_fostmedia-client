import Link from "next/link"
import { asset } from "@/lib/asset"
import { NewsletterForm } from "./content/NewsletterForm"
import { isExternal } from "./ui"
import { footerNav } from "./layout/navigation"

export default function Footer() {
  return (
    <footer className="border-t border-ink-border bg-ink text-on-ink">
      <div className="container-page grid gap-block py-section-sm lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-section">
        <div className="max-w-md">
          {/* Rule: the logo has one size everywhere (44px high, like the header),
              so its tagline stays legible. Width always follows the logo's ratio. */}
          <Link href="/" className="focus-ring inline-flex rounded-sm">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset("/fostBeatLogo-dark.svg")} alt="FOSTBeat home" className="h-11 w-auto max-w-none" />
          </Link>
          <p className="mt-stack text-body text-on-ink">
            Get a weekly roundup of FOST articles, talks and events in your inbox.
          </p>
          <NewsletterForm tone="onInk" className="mt-card" />
          <p className="text-caption text-on-ink-muted">
            FOST does not sell your information or share it with unaffiliated third parties.
          </p>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-grid sm:grid-cols-4">
          {footerNav.map((group) => (
            <div key={group.title}>
              <h2 className="text-body-sm font-semibold uppercase tracking-wide text-brand">
                {group.title}
              </h2>
              <ul className="mt-stack flex flex-col gap-stack">
                {group.links.map((link) => {
                  const external = isExternal(link.href)
                  return (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="focus-ring rounded-sm text-body-sm font-medium text-on-ink-muted transition-colors hover:text-on-ink"
                      >
                        {link.label}
                        {external && <span className="sr-only"> (opens in a new tab)</span>}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className="border-t border-ink-border py-card text-center text-body-sm text-on-ink-muted">
        © {new Date().getFullYear()} FOST – Future of Software Technologies Conference. All rights reserved.
      </div>
    </footer>
  )
}
