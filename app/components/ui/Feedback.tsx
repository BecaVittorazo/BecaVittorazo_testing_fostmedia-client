import type { ReactNode } from "react"
import { FiAlertCircle, FiInbox } from "react-icons/fi"
import { cn } from "./cn"

/** Loading spinner. Announces itself to screen readers. */
export function Spinner({
  label = "Loading",
  className,
}: {
  label?: string
  className?: string
}) {
  return (
    <span role="status" className={cn("inline-flex", className)}>
      <span
        aria-hidden="true"
        className="h-8 w-8 animate-spin rounded-full border-4 border-border border-t-brand motion-reduce:animate-none"
      />
      <span className="sr-only">{label}</span>
    </span>
  )
}

/** Grey placeholder block shown while content loads. Size it with className. */
export function Skeleton({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "block animate-pulse rounded-control bg-surface-muted motion-reduce:animate-none",
        className,
      )}
    />
  )
}

type StateMessageProps = {
  kind: "empty" | "error"
  title: string
  children?: ReactNode
  /** Optional action, e.g. a retry Button. */
  action?: ReactNode
  className?: string
}

/** Empty and error states. Always readable on the current theme's surface. */
export function StateMessage({
  kind,
  title,
  children,
  action,
  className,
}: StateMessageProps) {
  const Icon = kind === "error" ? FiAlertCircle : FiInbox
  return (
    <div
      role={kind === "error" ? "alert" : "status"}
      className={cn(
        "flex flex-col items-center gap-stack rounded-card border border-dashed border-border bg-surface px-card py-block text-center",
        className,
      )}
    >
      <Icon
        aria-hidden="true"
        className={cn(
          "h-8 w-8",
          kind === "error" ? "text-danger dark:text-danger-on-dark" : "text-fg-subtle",
        )}
      />
      <p className="text-h4 font-semibold text-fg">{title}</p>
      {children && <div className="max-w-md text-body-sm text-fg-muted">{children}</div>}
      {action}
    </div>
  )
}
