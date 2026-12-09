import type { ComponentProps } from "react"
import { cn } from "./cn"

type TextFieldProps = ComponentProps<"input"> & {
  /** Visible label. Use `hideLabel` only when the context makes the purpose obvious. */
  label: string
  hideLabel?: boolean
  /** light: on canvas/surface; dark: on ink sections; onBrand: on the orange
   *  newsletter panel (always white with ink text and an ink focus ring, in both
   *  themes, because the panel stays orange in dark mode). */
  tone?: "light" | "dark" | "onBrand"
  /** pulse: Pulse pages, purple border and focus ring (always visible, both themes). */
  accent?: "brand" | "pulse"
}

export function TextField({
  label,
  hideLabel,
  tone = "light",
  accent = "brand",
  className,
  id,
  ...props
}: TextFieldProps) {
  const fieldId = id ?? `field-${label.toLowerCase().replace(/\W+/g, "-")}`
  return (
    <div className={cn("flex w-full flex-col gap-1.5", className)}>
      <label
        htmlFor={fieldId}
        className={cn(
          "text-body-sm font-medium",
          hideLabel && "sr-only",
          tone === "dark" ? "text-on-ink" : tone === "onBrand" ? "text-on-brand" : "text-fg",
        )}
      >
        {label}
      </label>
      <input
        id={fieldId}
        className={cn(
          "h-12 w-full rounded-control border px-4 text-body transition-colors duration-200 focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:opacity-50",
          accent === "pulse" ? "focus:ring-accent-pulse" : tone === "onBrand" ? "focus:ring-ink" : "focus:ring-brand",
          tone === "dark"
            ? "border-brand bg-ink-deep text-on-ink placeholder:text-on-ink-muted hover:border-brand-hover"
            : tone === "onBrand"
              ? "border-white bg-white text-ink placeholder:text-[#4b5263] hover:border-ink"
              : "border-border bg-surface text-fg placeholder:text-fg-subtle",
          // Hover: the border takes the accent colour (orange, or purple on Pulse), never black.
          tone === "light" && (accent === "pulse" ? "hover:border-pulse-from" : "hover:border-brand"),
          accent === "pulse" && "border-accent-pulse",
        )}
        {...props}
      />
    </div>
  )
}
