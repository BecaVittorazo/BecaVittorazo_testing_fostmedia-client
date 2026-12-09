import { FiArrowRight, FiPlay } from "react-icons/fi"
import type { Ad, EventItem, Video } from "@/lib/content"
import { Tag, cn } from "../ui"

const external = { target: "_blank", rel: "noopener noreferrer" } as const

/** Video or podcast episode linking to YouTube. */
export function VideoCard({ video }: { video: Video }) {
  return (
    <a
      href={video.url}
      {...external}
      className="group relative flex h-full flex-col overflow-hidden rounded-card bg-surface shadow-card outline-none transition-shadow duration-200 hover:shadow-card-hover focus-visible:shadow-card-hover"
    >
      <span className="relative block aspect-video overflow-hidden bg-ink">
        {video.thumbnailUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={video.thumbnailUrl}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
          />
        )}
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/40 bg-black/50 text-white backdrop-blur-sm transition-colors group-hover:border-brand group-hover:bg-brand group-hover:text-on-brand group-focus-visible:border-brand group-focus-visible:bg-brand group-focus-visible:text-on-brand">
            <FiPlay aria-hidden="true" className="ml-0.5 h-6 w-6" />
          </span>
        </span>
      </span>
      {/* Padding lives on the wrapper so the 4-line clamp never spills into it. */}
      <span className="flex flex-1 flex-col p-card">
        <span className="line-clamp-2 min-h-[2lh] text-body font-medium text-fg group-hover:text-brand group-focus-visible:text-brand">
          {video.title}
        </span>
        <span className="sr-only"> (video, opens in a new tab)</span>
      </span>
    </a>
  )
}

/** In-person FOST event. Past events are dimmed and labelled. */
export function EventCard({ event }: { event: EventItem }) {
  return (
    <a
      href={event.url}
      {...external}
      className="group relative flex h-72 flex-col justify-between overflow-hidden rounded-card bg-ink-deep text-on-ink outline-none transition-shadow duration-200 hover:shadow-card-hover focus-visible:shadow-card-hover"
    >
      {event.imageUrl && (
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-bottom bg-no-repeat transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
          style={{ backgroundImage: `url(${event.imageUrl})` }}
        />
      )}
      {/* Date | city on one row, as on the live site. Long city names wrap. */}
      <span className="relative flex items-start gap-stack p-card pb-0">
        <span className="shrink-0 text-body">{event.date ?? event.dayMonth}</span>
        <span aria-hidden="true" className="w-px self-stretch bg-on-ink-muted/40" />
        <span className="line-clamp-2 min-w-0 break-words text-body font-semibold text-brand">{event.title}</span>
      </span>
      <span className="relative flex items-center justify-between gap-inline p-card text-body-sm font-medium text-on-brand">
        Event Info
        <FiArrowRight aria-hidden="true" className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none" />
        <span className="sr-only"> (opens in a new tab)</span>
      </span>
    </a>
  )
}

/**
 * Ad slot (homepage column, article sidebar). Shows the creative exactly as
 * uploaded: no rounding, no overlay, so nothing is clipped or covered.
 */
/**
 * A partner ad exactly as uploaded (no cropping, rounding or overlay), with a
 * small "Partner" tag above it, outside the image, so readers can always
 * tell partner content apart without anything covering the ad.
 */
export function AdSlot({
  ad,
  className,
  tone = "auto",
}: {
  ad: Ad
  className?: string
  /** auto: follows the page theme; onDark: on always-dark panels (article sidebar). */
  tone?: "auto" | "onDark"
}) {
  const isExt = /^https?:\/\//.test(ad.href)
  return (
    <figure className={cn("m-0 flex flex-col gap-inline", className)}>
      <figcaption className="text-left not-italic">
        <Tag tone={tone === "onDark" ? "onDark" : "neutral"}>Partner</Tag>
      </figcaption>
      <a href={ad.href} {...(isExt ? external : {})} className="block rounded-card outline-none transition-shadow duration-200 focus-visible:shadow-card-hover">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={ad.imageUrl} alt={ad.title} loading="lazy" className="block w-full" />
        {isExt && <span className="sr-only"> (opens in a new tab)</span>}
      </a>
    </figure>
  )
}
