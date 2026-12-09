import type { ReactNode } from "react"
import LayoutShell from "@/app/components/LayoutShell"
import type { ArticleData } from "@/app/components/sections/ArticleLayout"
import { toAd, toAuthor, type Ad } from "@/lib/content"
import calculateReadTime from "@/utils/calculateReadTime"
import { fixtures } from "../mocks/cms"

/** Navbar + page + footer, exactly as the app's root layout renders them. */
export const Site = ({ children }: { children: ReactNode }) => (
  <div className="flex min-h-screen flex-col bg-canvas">
    <LayoutShell>{children}</LayoutShell>
  </div>
)

export const pageParams = (pathname: string, description: string) => ({
  layout: "fullscreen" as const,
  nextjs: { appDirectory: true, navigation: { pathname } },
  docs: { description: { story: description } },
})

/** Builds the article page data the same way app/(public)/blog/[slug]/page.tsx does. */
export function articleFromFixtures(section: "blog" | "industry", slug: string): ArticleData {
  const full = fixtures.articles.find((a) => a.Slug === slug)
  const list: Array<(typeof fixtures.posts)[number]> =
    section === "industry" ? (fixtures.industries as never) : fixtures.posts
  const base = list.find((p) => p.Slug === slug) ?? fixtures.posts[0]
  const raw = (full ?? base) as { Title?: string; title?: string; categories: { Title: string }[] }
  return {
    section,
    slug: base.Slug,
    title: raw.Title || raw.title || "",
    html:
      full?.html ??
      `<p class="lead">${base.Excerpt}</p><p><em>Preview copy: the full text of this article isn't included. The first two Big Stories on the homepage have their full text.</em></p>`,
    toc: full?.toc ?? [],
    categories: raw.categories.map((c) => c.Title),
    author: toAuthor(full?.authors ?? base.authors),
    readTime: full ? calculateReadTime(full.Content) : base.readTime,
    publishedAt: (full as { publishedAt?: string } | undefined)?.publishedAt ?? (base as { publishedAt?: string }).publishedAt,
    imageUrl: full?.Featured_Image.url ?? base.Featured_Image.url,
    imageAlt: full?.Featured_Image.alternativeText,
    ads: section === "blog" ? fixtures.postAds.map(toAd).filter((a): a is Ad => !!a) : [],
  }
}
