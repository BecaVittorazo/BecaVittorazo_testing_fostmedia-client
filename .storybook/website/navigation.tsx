/**
 * Makes the "Website" stories behave like the real site: clicking an internal
 * link (/, /blog, /blog/<slug> …) opens the matching page story.
 */
import type { Decorator } from "@storybook/nextjs-vite"
import { navigate } from "@storybook/addon-links"
import { useEffect } from "react"
import { addons } from "storybook/preview-api"

declare global {
  interface Window {
    __fbArticle?: { section: "blog" | "industry"; slug: string }
  }
}

const PAGES: Record<string, string> = {
  "/": "website-home--page",
  "/blog": "website-blog--page",
  "/industry": "website-industry--page",
  "/pulse": "website-pulse--page",
}

function storyFor(path: string): string | null {
  const clean = path.replace(/[?#].*$/, "").replace(/\/$/, "") || "/"
  if (PAGES[clean]) return PAGES[clean]
  const m = clean.match(/^\/(blog|industry)\/([^/]+)$/)
  if (m) {
    window.__fbArticle = { section: m[1] as "blog" | "industry", slug: m[2] }
    return "website-article--page"
  }
  return null
}

function SiteNavigation({ storyId, enabled, children }: { storyId: string; enabled: boolean; children: React.ReactNode }) {
  useEffect(() => {
    if (!enabled) return
    window.scrollTo(0, 0)
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey) return
      const a = (e.target as HTMLElement).closest("a")
      const href = a?.getAttribute("href")
      if (!href || !href.startsWith("/") || href.startsWith("//")) return
      e.preventDefault()
      e.stopPropagation()
      const id = storyFor(href)
      if (!id) return
      // Same story (e.g. article -> related article): re-render instead.
      if (id === storyId) addons.getChannel().emit("forceReRender")
      else navigate({ storyId: id })
    }
    document.addEventListener("click", onClick, true)
    return () => document.removeEventListener("click", onClick, true)
  }, [enabled, storyId])
  return <>{children}</>
}

export const withSiteNavigation: Decorator = (Story, ctx) => (
  <SiteNavigation storyId={ctx.id} enabled={ctx.title.startsWith("Website")}>
    <Story />
  </SiteNavigation>
)
