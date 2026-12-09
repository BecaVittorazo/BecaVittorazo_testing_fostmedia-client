"use client"
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react"
import { FiChevronLeft, FiChevronRight } from "react-icons/fi"
import { Button, cn } from "../ui"

type CarouselProps = {
  /** Accessible name, e.g. "Videos and podcasts". */
  label: string
  children: ReactNode[]
  /** Card width per breakpoint, as Tailwind classes. */
  itemClassName?: string
  /** "light" for canvas sections, "dark" for ink sections. */
  tone?: "light" | "dark"
}

/**
 * Horizontal scroller with native scroll-snap, swipe, arrow-key support and
 * always-visible Previous/Next buttons (they were hover-only before).
 * Replaces the four hand-rolled carousels.
 */
export function Carousel({
  label,
  children,
  itemClassName = "w-[85%] sm:w-[calc((100%-var(--spacing-grid))/2)] lg:w-[calc((100%-3*var(--spacing-grid))/4)]",
  tone = "light",
}: CarouselProps) {
  const track = useRef<HTMLDivElement>(null)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(true)

  const update = useCallback(() => {
    const el = track.current
    if (!el) return
    setCanPrev(el.scrollLeft > 4)
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4)
  }, [])

  useEffect(() => {
    update()
    const el = track.current
    if (!el) return
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [update, children.length])

  const scroll = (dir: 1 | -1) => {
    const el = track.current
    if (!el) return
    el.scrollBy({ left: dir * el.clientWidth * 0.9, behavior: "smooth" })
  }

  const buttonVariant = tone === "dark" ? "onDark" : "secondary"
  // The scroll area has 16px of room on every side (cancelled by negative margins), so the
  // card shadows are not cut off at the top, bottom or ends.

  return (
    <section aria-roledescription="carousel" aria-label={label} className="relative">
      <div
        ref={track}
        onScroll={update}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") {
            e.preventDefault()
            scroll(1)
          }
          if (e.key === "ArrowLeft") {
            e.preventDefault()
            scroll(-1)
          }
        }}
        className="focus-ring no-scrollbar -mx-4 -my-4 flex snap-x snap-mandatory gap-grid overflow-x-auto scroll-px-4 px-4 pt-4 pb-6"
      >
        {children.map((child, i) => (
          <div
            key={i}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${children.length}`}
            className={cn("relative flex min-w-0 shrink-0 snap-start [&>*]:min-w-0 [&>*]:flex-1", itemClassName)}
          >
            {child}
          </div>
        ))}
      </div>

      {children.length > 1 && (
        <div className="mt-stack flex justify-end gap-inline">
          <Button
            variant={buttonVariant}
            size="sm"
            iconOnly
            onClick={() => scroll(-1)}
            disabled={!canPrev}
            aria-label="Previous"
          >
            <FiChevronLeft aria-hidden="true" className="h-5 w-5" />
          </Button>
          <Button
            variant={buttonVariant}
            size="sm"
            iconOnly
            onClick={() => scroll(1)}
            disabled={!canNext}
            aria-label="Next"
          >
            <FiChevronRight aria-hidden="true" className="h-5 w-5" />
          </Button>
        </div>
      )}
    </section>
  )
}
