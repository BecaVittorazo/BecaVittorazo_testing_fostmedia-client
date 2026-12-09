import { asset } from "@/lib/asset"

/** One file in the gallery, shown on the background it is used on. */
type Variant = { file: string; on: "light" | "dark" | "brand" | "pulse-light" | "pulse-dark"; note: string }
export type IconEntry = { name: string; usedIn: string; variants: Variant[]; size?: "icon" | "logo" }

const backgrounds: Record<Variant["on"], { bg: string; label: string }> = {
  light: { bg: "#ffffff", label: "On white" },
  dark: { bg: "#111525", label: "On ink" },
  brand: { bg: "#fc6200", label: "On orange" },
  "pulse-light": { bg: "#f3f0ff", label: "Pulse, light page" },
  "pulse-dark": { bg: "#0b0f1c", label: "Pulse, dark page" },
}

const link = "rounded-control border border-border px-2 py-1 text-caption font-medium text-fg hover:border-brand"

function Tile({ v, size }: { v: Variant; size: "icon" | "logo" }) {
  const src = asset(`/${v.file}`)
  return (
    <figure className="m-0 flex flex-col gap-inline">
      <div
        className="flex h-24 items-center justify-center rounded-control border border-border"
        style={{ background: backgrounds[v.on].bg }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt="" className={size === "logo" ? "h-11 w-auto" : "h-8 w-auto"} />
      </div>
      <figcaption className="flex flex-col gap-1 text-caption text-fg-muted not-italic text-left">
        <code className="text-fg">{v.file}</code>
        <span>
          {backgrounds[v.on].label} · {v.note}
        </span>
        <span className="flex gap-inline">
          <a className={link} href={src} download={v.file}>
            Download
          </a>
          <a className={link} href={src} target="_blank" rel="noopener noreferrer">
            Open
          </a>
        </span>
      </figcaption>
    </figure>
  )
}

export function IconGallery({ items }: { items: IconEntry[] }) {
  return (
    <div className="not-prose flex flex-col gap-block">
      {items.map((item) => (
        <section key={item.name} className="flex flex-col gap-stack border-t border-border pt-card">
          <div>
            <h3 className="m-0 text-h4 font-semibold text-fg">{item.name}</h3>
            <p className="m-0 text-body-sm text-fg-muted">Used in: {item.usedIn}</p>
          </div>
          <div className="grid grid-cols-2 gap-grid sm:grid-cols-3 lg:grid-cols-4">
            {item.variants.map((v) => (
              <Tile key={v.file} v={v} size={item.size ?? "icon"} />
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}

const labelIcon = (name: string, file: string, usedIn: string): IconEntry => ({
  name,
  usedIn,
  variants: [
    { file: `${file}.svg`, on: "dark", note: "in use: both themes (dark pill)" },
    { file: `${file}-dark.svg`, on: "light", note: "spare, for a white pill" },
  ],
})

export const SECTION_LABEL_ICONS: IconEntry[] = [
  labelIcon("The Big Stories", "big-stories-icon", "Home › The Big Stories"),
  labelIcon("Latest Articles", "latest-articles-icon", "Home, Blog › Latest Articles"),
  labelIcon("Videos / Podcasts", "podcasts-icon", "Home › Videos"),
  labelIcon("In-person at FOST", "community-icon", "Home › Events, category intro event card"),
  labelIcon("Resources", "resources-icon", "Home › Resources (Related articles icon without the orange circle)"),
  labelIcon("Industry Trends", "industry-trends-icon", "Industry › Industry Trends"),
  labelIcon("Related articles", "related-icon", "Article › Related articles"),
]

export const ARTICLE_ICONS: IconEntry[] = [
  {
    name: "Explore this article",
    usedIn: "Article sidebar label (orange pill)",
    variants: [
      { file: "explore-article-icon.svg", on: "brand", note: "orange pill" },
      { file: "explore-article-icon-dark.svg", on: "light", note: "spare, for a white pill" },
    ],
  },
  {
    name: "Share this article",
    usedIn: "Article share bar label (orange pill)",
    variants: [
      { file: "share-icon.svg", on: "brand", note: "orange pill" },
      { file: "share-icon-dark.svg", on: "light", note: "spare, for a white pill" },
    ],
  },
]

export const PULSE_ICONS: IconEntry[] = [
  {
    name: "Quotes",
    usedIn: "Pulse › Quotes label (from the Tech Pulse mockup)",
    variants: [
      { file: "quote-icon.svg", on: "pulse-dark", note: "dark mode" },
      { file: "quote-icon-light.svg", on: "pulse-light", note: "light mode" },
    ],
  },
]

export const LOGOS: IconEntry[] = [
  {
    name: "FOSTBeat",
    usedIn: "Header and footer (44px high everywhere)",
    size: "logo",
    variants: [
      { file: "fostBeatLogo.svg", on: "light", note: "light pages" },
      { file: "fostBeatLogo-dark.svg", on: "dark", note: "dark pages, footer" },
    ],
  },
  {
    name: "FOST Pulse",
    usedIn: "Header on Pulse pages",
    size: "logo",
    variants: [
      { file: "pulse-logo.svg", on: "light", note: "light pages" },
      { file: "pulse-logo-dark.svg", on: "dark", note: "dark pages" },
    ],
  },
]

export const UNUSED = [
  "community.svg (replaced by community-icon.svg)",
  "share_icon.svg (replaced by share-icon.svg)",
  "videos.svg",
  "file.svg, globe.svg, window.svg, next.svg, vercel.svg (Next.js starter files)",
]
