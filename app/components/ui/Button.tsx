import Link from "next/link"
import type { ComponentProps, ReactNode } from "react"
import { cn } from "./cn"

export type ButtonVariant =
  | "primary" // brand orange: the main call to action
  | "secondary" // ink fill with brand border: secondary CTA on light backgrounds
  | "outline" // brand outline: tertiary actions
  | "ghost" // text-only, for toolbars and icon buttons
  | "inverse" // ink fill on brand/coloured panels
  | "onDark" // white outline on dark sections
  | "social" // share/social icons: ink in light mode, white in dark mode, orange on hover
  | "pulse" // Pulse pages only: purple gradient instead of orange

export type ButtonSize = "sm" | "md" | "lg"

type StyleProps = {
  variant?: ButtonVariant
  size?: ButtonSize
  /** pill (default) for CTAs; rounded for compact UI such as the navbar. */
  shape?: "pill" | "rounded"
  fullWidth?: boolean
  iconOnly?: boolean
}

const base =
  "focus-ring inline-flex items-center justify-center gap-2 font-semibold whitespace-nowrap transition-[background,box-shadow,transform,color,border-color,filter] duration-200 active:scale-[0.97] motion-reduce:transition-none motion-reduce:active:scale-100 disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none disabled:active:scale-100 cursor-pointer select-none"

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-brand text-on-brand hover:bg-brand-hover hover:shadow-brand",
  secondary:
    "bg-ink text-on-ink border border-brand hover:shadow-brand dark:bg-ink-raised",
  outline:
    "border border-brand text-brand-text bg-transparent hover:bg-brand hover:text-on-brand",
  ghost: "text-fg hover:bg-surface-muted",
  inverse: "bg-ink text-on-ink hover:bg-black",
  onDark: "border border-white/40 text-on-ink hover:border-brand",
  social: "bg-ink text-white dark:bg-white dark:text-ink hover:bg-brand hover:text-on-brand dark:hover:bg-brand dark:hover:text-on-brand",
  pulse: "bg-pulse-gradient text-white hover:brightness-105",
}

const sizes: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-body-sm",
  md: "h-11 px-6 text-body",
  lg: "h-14 px-8 text-body-lg",
}

const iconSizes: Record<ButtonSize, string> = {
  sm: "h-9 w-9",
  md: "h-11 w-11",
  lg: "h-14 w-14",
}

export function buttonClasses({
  variant = "primary",
  size = "md",
  shape = "pill",
  fullWidth,
  iconOnly,
}: StyleProps = {}) {
  return cn(
    base,
    variants[variant],
    iconOnly ? iconSizes[size] : sizes[size],
    shape === "pill" ? "rounded-full" : "rounded-control",
    fullWidth && "w-full",
  )
}

type ButtonProps = StyleProps & ComponentProps<"button">

/** Use for actions on the page (submit, open, toggle). For navigation use ButtonLink. */
export function Button({
  variant,
  size,
  shape,
  fullWidth,
  iconOnly,
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        buttonClasses({ variant, size, shape, fullWidth, iconOnly }),
        className,
      )}
      {...props}
    />
  )
}

type ButtonLinkProps = StyleProps &
  Omit<ComponentProps<typeof Link>, "href"> & {
    href: string
    children: ReactNode
  }

export const isExternal = (href: string) => /^(https?:)?\/\//.test(href)

/** A link styled as a button. External links open in a new tab and say so to screen readers. */
export function ButtonLink({
  variant,
  size,
  shape,
  fullWidth,
  iconOnly,
  className,
  href,
  children,
  ...props
}: ButtonLinkProps) {
  const external = isExternal(href)
  return (
    <Link
      href={href}
      className={cn(
        buttonClasses({ variant, size, shape, fullWidth, iconOnly }),
        className,
      )}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
    >
      {children}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </Link>
  )
}
