"use client"
import { useState } from "react"
import { FaBluesky, FaLinkedinIn } from "react-icons/fa6"
import { FiCheck, FiCopy, FiMail } from "react-icons/fi"
import { SectionLabel, buttonClasses, cn } from "./ui"

type ShareBarProps = {
  /** Defaults to the current page URL. */
  url?: string
  /** Defaults to document.title. */
  title?: string
  className?: string
}

// Same colour pair as section labels: ink on light pages, white on dark pages.
const btn = buttonClasses({ variant: "social", size: "md", shape: "rounded", iconOnly: true })

/** Share the current article on LinkedIn, Bluesky, by email or by copying the link. */
export default function ShareBar({ url, title, className }: ShareBarProps) {
  const [copied, setCopied] = useState(false)
  // window/document only inside handlers: this component is server-rendered.
  const getUrl = () => url || window.location.href
  const getTitle = () => title || document.title

  const open = (href: string) => window.open(href, "_blank", "noopener,noreferrer")

  const actions = [
    {
      label: "Share on LinkedIn",
      icon: <FaLinkedinIn />,
      onClick: () =>
        open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(getUrl())}`),
    },
    {
      label: "Share on Bluesky",
      icon: <FaBluesky />,
      onClick: () =>
        open(`https://bsky.app/intent/compose?text=${encodeURIComponent(`${getTitle()} ${getUrl()}`)}`),
    },
    {
      label: "Share by email",
      icon: <FiMail />,
      onClick: () => {
        window.location.href = `mailto:?subject=${encodeURIComponent(getTitle())}&body=${encodeURIComponent(`${getTitle()}\n\n${getUrl()}`)}`
      },
    },
    {
      label: copied ? "Link copied" : "Copy link",
      icon: copied ? <FiCheck /> : <FiCopy />,
      onClick: async () => {
        try {
          await navigator.clipboard.writeText(getUrl())
          setCopied(true)
          setTimeout(() => setCopied(false), 2000)
        } catch (error) {
          console.error("Could not copy URL", error)
        }
      },
    },
  ]

  return (
    <div className={cn("mt-block flex flex-col gap-stack", className)}>
      <SectionLabel label="Share this article" icon="/share-icon.svg" tone="brand" />
      <ul className="flex gap-inline">
        {actions.map((a) => (
          <li key={a.label}>
            <button type="button" className={btn} onClick={a.onClick} aria-label={a.label} title={a.label}>
              <span aria-hidden="true" className="text-[1.25rem]">
                {a.icon}
              </span>
            </button>
          </li>
        ))}
      </ul>
      <span role="status" className="sr-only">
        {copied ? "Link copied to clipboard" : ""}
      </span>
    </div>
  )
}
