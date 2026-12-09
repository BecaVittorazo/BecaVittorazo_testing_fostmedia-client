import type { ReactNode } from "react"
import { cn } from "./cn"

export type TagTone = "category" | "brand" | "industry" | "neutral" | "onDark"

const tones: Record<TagTone, string> = {
  category: "bg-tag text-on-tag",
  brand: "bg-brand text-on-brand",
  industry: "bg-accent-industry text-ink",
  neutral: "bg-surface-muted text-fg",
  onDark: "bg-white/10 text-on-ink",
}

type TagProps = {
  children: ReactNode
  tone?: TagTone
  className?: string
}

/** Small uppercase label for categories and content types. Not interactive. */
export function Tag({ children, tone = "category", className }: TagProps) {
  return (
    <span
      className={cn(
        "inline-flex w-fit items-center rounded-full px-3 py-1 text-overline font-medium uppercase",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}

/** A row of tags that wraps. */
export function TagList({
  tags,
  tone,
  max = 2,
}: {
  tags: string[]
  tone?: TagTone
  max?: number
}) {
  if (!tags.length) return null
  return (
    <div className="flex flex-wrap gap-2">
      {tags.slice(0, max).map((t) => (
        <Tag key={t} tone={tone}>
          {t}
        </Tag>
      ))}
    </div>
  )
}
