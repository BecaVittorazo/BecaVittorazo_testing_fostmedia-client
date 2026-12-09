import Link from "next/link"
import type { ReactNode } from "react"
import { FiArrowRight, FiArrowUpRight } from "react-icons/fi"
import { cn } from "./cn"
import { isExternal } from "./Button"

type TextLinkProps = {
  href: string
  children: ReactNode
  /** "arrow" adds → (internal) or ↗ (external). */
  icon?: "arrow" | "none"
  tone?: "brand" | "fg" | "onDark" | "industry"
  className?: string
}

const tones = {
  brand: "text-brand-text hover:underline hover:decoration-2 hover:underline-offset-4",
  fg: "text-fg hover:text-brand",
  onDark: "text-on-ink hover:text-brand",
  industry: "text-accent-industry hover:text-on-ink",
}

/** Inline or standalone text link, e.g. "See all articles →". */
export function TextLink({
  href,
  children,
  icon = "none",
  tone = "brand",
  className,
}: TextLinkProps) {
  const external = isExternal(href)
  const Icon = external ? FiArrowUpRight : FiArrowRight
  return (
    <Link
      href={href}
      className={cn(
        "focus-ring group inline-flex items-center gap-1.5 rounded-sm font-semibold transition-colors",
        tones[tone],
        className,
      )}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
      {icon === "arrow" && (
        <Icon
          aria-hidden="true"
          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none"
        />
      )}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </Link>
  )
}
