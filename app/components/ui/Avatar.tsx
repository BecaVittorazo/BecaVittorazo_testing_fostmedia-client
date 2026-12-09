import { cn } from "./cn"

type AvatarProps = {
  src?: string | null
  name?: string | null
  size?: "sm" | "md" | "lg"
  className?: string
}

const sizes = {
  sm: "h-9 w-9 text-body-sm",
  md: "h-14 w-14 text-h4",
  lg: "h-24 w-24 text-h2",
}

/** Author photo with an initials fallback. Decorative: the name is always shown next to it. */
export function Avatar({ src, name, size = "md", className }: AvatarProps) {
  const initials =
    (name ?? "")
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((p) => p[0])
      .join("") || "F"
  const shared = cn(
    "shrink-0 rounded-full object-cover ring-2 ring-brand",
    sizes[size],
    className,
  )
  if (src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt="" aria-hidden="true" className={shared} />
  }
  return (
    <span
      aria-hidden="true"
      className={cn(
        shared,
        "inline-flex items-center justify-center bg-brand font-semibold uppercase text-on-brand",
      )}
    >
      {initials}
    </span>
  )
}
