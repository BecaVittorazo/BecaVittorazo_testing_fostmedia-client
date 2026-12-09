import { ButtonLink, TextLink } from "./ui"
import { asset } from "@/lib/asset"
import { Section } from "./layout/Section"

type Logo = { name: string; src: string }

const ROW_ONE: Logo[] = [
  { name: "Google", src: "/logos/google-logo.png" },
  { name: "Boomi", src: "/logos/boomi-logo.png" },
  { name: "Treblle", src: "/logos/treblle-logo.png" },
  { name: "Mirmi", src: "/logos/mirmi-logo.png" },
  { name: "Acquia", src: "/logos/acquia-logo.png" },
]

const ROW_TWO: Logo[] = [
  { name: "Plakar", src: "/logos/plakar-logo.png" },
  { name: "WSO2", src: "/logos/wso2-logo.png" },
  { name: "VMware", src: "/logos/vmware-logo.png" },
  { name: "Axway", src: "/logos/axway-logo.png" },
]

const COPIES = 3

function MarqueeRow({ logos, reverse = false, duration = 40 }: { logos: Logo[]; reverse?: boolean; duration?: number }) {
  return (
    <div className="mb-card">
      <div
        className={`fost-marquee__track${reverse ? " is-reverse" : ""}`}
        style={{ "--duration": `${duration}s`, "--copies": COPIES } as React.CSSProperties}
      >
        {Array.from({ length: COPIES }, (_, copy) =>
          logos.map((logo) => (
            <div className="fost-marquee__item" key={`${copy}-${logo.name}`} aria-hidden={copy > 0 || undefined}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset(logo.src)} alt={copy > 0 ? "" : logo.name} loading="lazy" draggable={false} />
            </div>
          )),
        )}
      </div>
    </div>
  )
}

type SponsorsProps = {
  title?: string
  highlight?: string
  rowOne?: Logo[]
  rowTwo?: Logo[]
  duration?: number
}

/** Sponsor logos in two scrolling rows. Pauses on hover and keyboard focus. */
export default function FostLogoMarquee({
  title = "Thanks to our sponsors who make",
  highlight = "FOST Paris",
  rowOne = ROW_ONE,
  rowTwo = ROW_TWO,
  duration = 40,
}: SponsorsProps) {
  return (
    <Section tone="surface" aria-label="Our sponsors">
      <div className="mb-block flex flex-col items-center gap-stack text-center">
        <span className="rounded-full bg-brand px-4 py-1 text-body-sm uppercase tracking-wide text-on-brand">
          Our sponsors
        </span>
        <h2 className="text-balance text-h2 font-bold text-fg md:text-h1">
          {title} <span className="text-brand">{highlight}</span> possible
        </h2>
      </div>
      <div className="fost-marquee">
        <MarqueeRow logos={rowOne} duration={duration} />
        <MarqueeRow logos={rowTwo} duration={duration * 1.15} reverse />
      </div>
      <div className="mt-card flex flex-col items-center gap-stack">
        <ButtonLink href="https://joinfost.io/events/" variant="primary">
          Event info
        </ButtonLink>
        <TextLink href="https://joinfost.io/sponsors/" icon="arrow">
          Find out more about being a sponsor
        </TextLink>
      </div>
    </Section>
  )
}
