import type { Metadata } from "next"
import { dehydrate, HydrationBoundary } from "@tanstack/react-query"
import createShareMetadata from "@/lib/metadata"
import getServerQueryClient from "@/lib/getQueryClient"
import { feedQuery } from "@/lib/queries"
import { ArticleFeed } from "../../components/sections/ArticleFeed"

// Re-render every 5 minutes so new articles reach the server HTML (and crawlers).
export const revalidate = 300

export const metadata: Metadata = createShareMetadata({
  title: "Blog",
  description:
    "Explore the latest articles, insights, and analysis on conference intelligence and industry trends from FOST Media.",
  url: "/blog",
})

const LIMIT = 9

export default async function BlogPage() {
  const queryClient = getServerQueryClient()
  await queryClient.prefetchInfiniteQuery(feedQuery("blog", LIMIT, null))

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <h1 className="sr-only">FOSTBeat Blog</h1>
      <ArticleFeed section="blog" limit={LIMIT} />
    </HydrationBoundary>
  )
}
