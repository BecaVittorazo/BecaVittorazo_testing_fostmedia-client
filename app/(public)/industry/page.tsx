import type { Metadata } from "next"
import { dehydrate, HydrationBoundary } from "@tanstack/react-query"
import createShareMetadata from "@/lib/metadata"
import getServerQueryClient from "@/lib/getQueryClient"
import { feedQuery } from "@/lib/queries"
import { ArticleFeed } from "../../components/sections/ArticleFeed"

// Re-render every 5 minutes so new articles reach the server HTML (and crawlers).
export const revalidate = 300

export const metadata: Metadata = createShareMetadata({
  title: "Industry",
  description: "Discover industry trends, reports, and analysis curated by FOST Media.",
  url: "/industry",
})

const LIMIT = 9

export default async function IndustryPage() {
  const queryClient = getServerQueryClient()
  await queryClient.prefetchInfiniteQuery(feedQuery("industry", LIMIT, null))

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <h1 className="sr-only">FOSTBeat Industry Insights</h1>
      <ArticleFeed section="industry" limit={LIMIT} />
    </HydrationBoundary>
  )
}
