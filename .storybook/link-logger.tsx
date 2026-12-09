/**
 * Storybook-only decorator: clicking a link inside the story does not leave
 * Storybook. The click is logged in the Actions tab with the address it would
 * open and whether it opens in a new tab.
 */
import type { Decorator } from "@storybook/nextjs-vite"
import { action } from "storybook/actions"

const log = action("link click")

export const withLinkLogger: Decorator = (Story) => (
  <div
    className="contents"
    onClickCapture={(e) => {
      const a = (e.target as HTMLElement).closest("a[href]") as HTMLAnchorElement | null
      if (!a) return
      e.preventDefault()
      log({ text: a.innerText.replace(/\s+/g, " ").trim().slice(0, 80), href: a.href, opens: a.target === "_blank" ? "new tab" : "same tab" })
    }}
  >
    <Story />
  </div>
)
