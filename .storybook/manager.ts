import { createElement } from "react"
import { addons, types } from "storybook/manager-api"
import { Button } from "storybook/internal/components"

// Open stories full-width: the addons panel (Controls, Accessibility…) stays
// one click away (press A or use the toolbar) but doesn't cover the page.
addons.setConfig({ showPanel: false, panelPosition: "right" })

/* ---------------- Live Preview toolbar link ----------------
 * Opens the running FOSTBeat website in a new tab, next to the component
 * library. The URL is set at build time in .storybook/main.ts (env), in order:
 *   STORYBOOK_LIVE_PREVIEW_URL  → dev/staging site (preferred)
 *   NEXT_PUBLIC_SITE_URL        → the project's site URL
 *   https://beat.joinfost.io    → the project's default (lib/site.ts)
 */
const isHttpUrl = (value: string | undefined): value is string => {
  try {
    return !!value && ["http:", "https:"].includes(new URL(value).protocol)
  } catch {
    return false
  }
}

const configured = process.env.STORYBOOK_LIVE_PREVIEW_URL
const LIVE_PREVIEW_URL = isHttpUrl(configured) ? configured : "https://beat.joinfost.io"

const ExternalLinkIcon = () =>
  createElement(
    "svg",
    { width: 14, height: 14, viewBox: "0 0 14 14", fill: "none", "aria-hidden": true },
    createElement("path", {
      d: "M8.5 1.5h4v4M12.5 1.5 6.5 7.5M11 8.5v3.25a.75.75 0 0 1-.75.75h-8a.75.75 0 0 1-.75-.75v-8a.75.75 0 0 1 .75-.75H5.5",
      stroke: "currentColor",
      strokeWidth: 1.3,
      strokeLinecap: "round",
      strokeLinejoin: "round",
    }),
  )

addons.register("fostbeat/live-preview", () => {
  addons.add("fostbeat/live-preview/tool", {
    type: types.TOOL,
    title: "Live Preview",
    render: () =>
      createElement(
        Button,
        {
          asChild: true,
          variant: "ghost",
          size: "small",
          padding: "small",
          ariaLabel: false,
          tooltip: `Open ${LIVE_PREVIEW_URL} in a new tab`,
        },
        createElement(
          "a",
          {
            href: LIVE_PREVIEW_URL,
            target: "_blank",
            rel: "noopener noreferrer",
            "data-testid": "live-preview-link",
          },
          createElement(ExternalLinkIcon),
          "Live Preview",
          createElement("span", { style: { position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" } }, " (opens in a new tab)"),
        ),
      ),
  })
})
