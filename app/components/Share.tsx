"use client"
import { useState } from "react"
import { FaLinkedinIn, FaBluesky } from "react-icons/fa6"
import { FiShare2, FiCopy, FiMail, FiCheck } from "react-icons/fi"

interface ShareProps {
  url?: string
  title?: string
  section: "blog" | "industry"
}

type SectionBadgeProps = {
  icon: string
  label: string
}

export const sectionBadge = ({ icon, label }: SectionBadgeProps) => (
  <div className="flex w-fit items-center gap-3  bg-[#FC6200] px-5 py-2 rounded-full">
    <div>
      <img src={icon} alt="" aria-hidden="true" width="18" />
    </div>
    <span className="text-sm uppercase text-white tracking-wider">{label}</span>
  </div>
)

export default function ShareWidget({
  url: urlProp,
  title: titleProp,
  section,
}: ShareProps) {
  const [copied, setCopied] = useState(false)

  // Read window/document only inside click handlers: this component is
  // server-rendered, where neither exists.
  const getUrl = () => urlProp || window.location.href
  const getTitle = () => titleProp || document.title

  const shareToLinkedIn = () => {
    const url = getUrl()
    const linkedInUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
      url,
    )}`

    window.open(linkedInUrl, "_blank", "noopener,noreferrer")
  }
  const shareToBluesky = () => {
    const url = getUrl()
    const title = getTitle()
    const text = `${title} ${url}`

    window.open(
      `https://bsky.app/intent/compose?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer",
    )
  }

  const copyLink = async () => {
    const url = getUrl()
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)

      setTimeout(() => {
        setCopied(false)
      }, 2000)
    } catch (error) {
      console.error("Could not copy URL", error)
    }
  }

  const shareByEmail = () => {
    const url = getUrl()
    const title = getTitle()
    window.location.href = `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(
      `${title}\n\n${url}`,
    )}`
  }


  return (
    <div className="share my-10">
      <div className={`share__heading main-color-${section} `}>
        {sectionBadge({ icon: "/share-icon.svg", label: "SHARE THIS ARTICLE" })}
      </div>

      <div className="share__buttons">
        <button
          type="button"
          className="share__button"
          onClick={shareToLinkedIn}
          aria-label="Share on LinkedIn"
        >
          <FaLinkedinIn />
        </button>

        <button
          type="button"
          className="share__button"
          onClick={shareToBluesky}
          aria-label="Share on Bluesky"
        >
          <FaBluesky />
        </button>

        <button
          type="button"
          className="share__button"
          onClick={copyLink}
          aria-label={copied ? "Link copied" : "Copy link"}
        >
          {copied ? <FiCheck /> : <FiCopy />}
        </button>

        <button
          type="button"
          className="share__button"
          onClick={shareByEmail}
          aria-label="Share by email"
        >
          <FiMail />
        </button>
      </div>
    </div>
  )
}
