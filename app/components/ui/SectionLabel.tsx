import { cn } from "./cn"
import { resolveSrc } from "@/lib/asset"

type SectionLabelProps = {
  label: string
  /** Path to a decorative icon in /public. */
  icon?: string
  /**
   * auto (default): dark pill in light mode; card colour (#1C2338) in dark mode.
   * onDark: card colour, for sections that are dark in both themes.
   * brand: orange pill (article sidebar).
   */
  tone?: "auto" | "onDark" | "brand"
  /** Heading level when the label is the section's only heading. */
  as?: "span" | "h2" | "h3"
  className?: string
}

/** The pill that introduces every section ("THE BIG STORIES", "LATEST ARTICLES" …). */
export function SectionLabel({
  label,
  icon,
  tone = "auto",
  as: Tag = "span",
  className,
}: SectionLabelProps) {
  return (
    <Tag
      className={cn(
        "inline-flex w-fit items-center gap-inline rounded-full border px-3 py-1 text-caption font-medium uppercase tracking-wider",
        tone === "auto" && "border-label-border bg-label text-on-label",
        tone === "onDark" && "border-ink-raised bg-ink-raised text-on-ink",
        tone === "brand" && "border-brand bg-brand text-on-brand",
        className,
      )}
    >
      {icon && <LabelIcon icon={icon} />}
      {label}
    </Tag>
  )
}

/**
 * Label icons have white parts; every label is a dark or orange pill with white
 * text, so the original icon works everywhere. The "-dark.svg" twins stay in
 * /public for a future white pill.
 */

function LabelIcon({ icon }: { icon: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={resolveSrc(icon)} alt="" aria-hidden="true" width={16} height={16} />
}
