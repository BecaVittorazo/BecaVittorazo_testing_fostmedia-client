import type { ReactNode } from "react"
import { cn, SectionLabel, TextLink } from "../ui"

export type SectionTone = "canvas" | "muted" | "surface" | "ink"

const tones: Record<SectionTone, string> = {
  canvas: "bg-canvas text-fg",
  muted: "bg-canvas-muted text-fg",
  // Full-width bands stay dark in dark mode; only cards use the lighter surface.
  surface: "bg-surface text-fg dark:bg-canvas-muted",
  ink: "bg-ink-deep text-on-ink",
}

type SectionProps = {
  children: ReactNode
  tone?: SectionTone
  /** Vertical rhythm: md (default) for content sections, sm for bars. */
  spacing?: "sm" | "md"
  className?: string
  id?: string
  "aria-label"?: string
}

const spacings = { sm: "py-card", md: "py-section-sm md:py-section" }

/** Full-width band with the standard page container inside. */
export function Section({
  children,
  tone = "canvas",
  spacing = "md",
  className,
  ...rest
}: SectionProps) {
  return (
    <section data-tone={tone} className={cn(tones[tone], spacings[spacing], className)} {...rest}>
      <div className="container-page">{children}</div>
    </section>
  )
}

type SectionHeaderProps = {
  label: string
  icon?: string
  title?: string
  action?: { label: string; href: string }
  /** Use on ink sections. */
  onDark?: boolean
}

/** Label pill, optional title and optional "see all" link, aligned on one row. */
export function SectionHeader({ label, icon, title, action, onDark }: SectionHeaderProps) {
  return (
    <header className="mb-block flex flex-col gap-stack">
      <div className="flex flex-wrap items-center justify-between gap-stack">
        <SectionLabel label={label} icon={icon} tone={onDark ? "onDark" : "auto"} />
        {action && (
          <TextLink
            href={action.href}
            icon="arrow"
            tone={onDark ? "onDark" : "brand"}
            className="text-body-sm uppercase tracking-wide"
          >
            {action.label}
          </TextLink>
        )}
      </div>
      {title && (
        <h2
          className={cn(
            "max-w-3xl text-h2 font-semibold md:text-h1",
            onDark ? "text-on-ink" : "text-fg",
          )}
        >
          {title}
        </h2>
      )}
    </header>
  )
}
