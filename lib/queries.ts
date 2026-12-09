/**
 * Query definitions shared by server prefetch (pages) and client components.
 * Keeping key + fetcher together means the server HTML and the client cache
 * can never drift apart (previously the keys were duplicated by hand).
 */
import {
  getEvents,
  getFeaturedPosts,
  getHomepageAds,
  getIndustries,
  getRelatedPosts,
  getVideos,
} from "@/utils/getPosts"
import getPosts from "@/utils/getPosts"
import {
  toAd,
  toArticleSummary,
  toEvent,
  toVideo,
  type Ad,
  type ArticleSummary,
  type EventItem,
  type Video,
  type Section,
} from "./content"

type Page = { items: ArticleSummary[]; page: number; pageCount: number; total: number }

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const toPage = (res: any, section: Section): Page => ({
  items: (res?.posts ?? []).map((p: unknown) => toArticleSummary(p, section)),
  page: res?.meta?.pagination?.page ?? 1,
  pageCount: res?.meta?.pagination?.pageCount ?? 1,
  total: res?.meta?.pagination?.total ?? (res?.posts ?? []).length,
})

export const featuredQuery = {
  queryKey: ["articles", "featured"] as const,
  queryFn: async () => toPage(await getFeaturedPosts(), "blog").items,
}

export const latestHomeQuery = (limit = 5) => ({
  queryKey: ["articles", "home", limit] as const,
  queryFn: async () => toPage(await getPosts("home", limit, 1, [], true), "blog").items,
})

/** Paged feed for /blog and /industry, filtered by category. */
export const feedQuery = (section: Section, limit: number, category: string | null) => ({
  queryKey: ["articles", "feed", section, limit, category] as const,
  queryFn: async ({ pageParam }: { pageParam: number }) => {
    const cats = category ? [category] : []
    return section === "industry"
      ? toPage(await getIndustries(limit, pageParam, cats), "industry")
      : toPage(await getPosts("blog", limit, pageParam, cats, false), "blog")
  },
  initialPageParam: 1,
  getNextPageParam: (last: Page) => (last.page < last.pageCount ? last.page + 1 : undefined),
})

export const relatedQuery = (slug: string, category?: string) => ({
  queryKey: ["articles", "related", slug, category ?? null] as const,
  queryFn: async () => {
    const same = toPage(await getRelatedPosts(slug, category), "blog").items
    if (same.length >= 2 || !category) return same.slice(0, 2)
    // Not enough in the same category: top up with the latest other articles.
    const latest = toPage(await getRelatedPosts(slug), "blog").items
    const ids = new Set(same.map((a) => a.id))
    return [...same, ...latest.filter((a) => !ids.has(a.id))].slice(0, 2)
  },
})

export const homepageAdsQuery = {
  queryKey: ["ads", "homepage"] as const,
  queryFn: async () => (await getHomepageAds()).map(toAd).filter((a): a is Ad => !!a),
}

export const videosQuery = {
  queryKey: ["videos"] as const,
  queryFn: async (): Promise<Video[]> => ((await getVideos()) ?? []).map(toVideo),
}

export const eventsQuery = {
  queryKey: ["events"] as const,
  // Only upcoming events are shown anywhere on the site (past ones are dropped).
  queryFn: async (): Promise<EventItem[]> =>
    ((await getEvents()) ?? []).map((e: unknown) => toEvent(e)).filter((e: EventItem) => !e.isPast),
}
