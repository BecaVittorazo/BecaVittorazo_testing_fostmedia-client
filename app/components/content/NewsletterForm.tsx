"use client"
import { useState, type FormEvent } from "react"
import { Button, TextField, cn } from "../ui"

type Status = "idle" | "loading" | "success" | "error"

/** Subscribe logic shared by every newsletter form (was copied three times). */
export function useSubscribe() {
  const [status, setStatus] = useState<Status>("idle")
  const [message, setMessage] = useState("")

  async function subscribe(email: string) {
    if (status === "loading") return false
    setStatus("loading")
    setMessage("")
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data?.error || "Something went wrong.")
      setStatus("success")
      setMessage(
        data?.alreadySubscribed
          ? "You're already subscribed. Thanks for being part of FOST!"
          : "Thanks for subscribing! Check your inbox to confirm.",
      )
      return true
    } catch (err) {
      setStatus("error")
      setMessage(err instanceof Error ? err.message : "Something went wrong.")
      return false
    }
  }

  return { status, message, subscribe }
}

type NewsletterFormProps = {
  /** onBrand: orange banner; onInk: dark footer. */
  tone?: "onBrand" | "onInk"
  className?: string
}

export function NewsletterForm({ tone = "onBrand", className }: NewsletterFormProps) {
  const [email, setEmail] = useState("")
  const { status, message, subscribe } = useSubscribe()

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (await subscribe(email)) setEmail("")
  }

  return (
    <div className={cn("w-full", className)}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-stack sm:flex-row sm:items-end">
        <TextField
          label="Email address"
          hideLabel
          type="email"
          name="email"
          autoComplete="email"
          placeholder="Your email address"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={status === "loading"}
          tone={tone === "onInk" ? "dark" : "onBrand"}
        />
        <Button
          type="submit"
          variant={tone === "onInk" ? "primary" : "inverse"}
          disabled={status === "loading"}
          className="h-12 shrink-0 uppercase tracking-wide"
        >
          {status === "loading" ? "Subscribing…" : "Subscribe"}
        </Button>
      </form>
      <p
        role="status"
        aria-live="polite"
        className={cn(
          "mt-stack min-h-5 text-body-sm font-semibold",
          status === "error"
            ? tone === "onInk"
              ? "text-danger-on-dark"
              : "text-on-brand"
            : tone === "onInk"
              ? "text-on-ink"
              : "text-on-brand",
        )}
      >
        {message}
      </p>
    </div>
  )
}
