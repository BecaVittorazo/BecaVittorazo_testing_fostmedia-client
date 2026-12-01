import type { MetadataRoute } from "next"
import { absoluteUrl } from "@/lib/site"
import { getAllSlugs } from "@/utils/getPosts"

export const revalidate = 3600

const STATIC_ROUTES: {
  path: string
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"]
  priority: number
}[] = [
  { path: "/", changeFrequency: "daily", priority: 1 },
  { path: "/blog", changeFrequency: "daily", priority: 0.9 },
  { path: "/industry", changeFrequency: "daily", priority: 0.9 },
  { path: "/webinars", changeFrequency: "monthly", priority: 0.6 },
  { path: "/pulse", changeFrequency: "monthly", priority: 0.5 },
  { path: "/apieconomy", changeFrequency: "monthly", priority: 0.5 },
  { path: "/privacy-policy", changeFrequency: "yearly", priority: 0.2 },
  { path: "/code-of-conduct", changeFrequency: "yearly", priority: 0.2 },
]

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, industries] = await Promise.all([
    getAllSlugs("posts").catch(() => []),
    getAllSlugs("industries").catch(() => []),
  ])

  const toEntries = (
    base: string,
    items: Awaited<ReturnType<typeof getAllSlugs>>,
  ): MetadataRoute.Sitemap =>
    items.map((item) => ({
      url: absoluteUrl(`${base}/${encodeURIComponent(item.Slug)}`),
      lastModified: item.updatedAt || item.publishedAt,
      changeFrequency: "weekly",
      priority: 0.8,
    }))

  return [
    ...STATIC_ROUTES.map(({ path, changeFrequency, priority }) => ({
      url: absoluteUrl(path),
      changeFrequency,
      priority,
    })),
    ...toEntries("/blog", posts),
    ...toEntries("/industry", industries),
  ]
}
