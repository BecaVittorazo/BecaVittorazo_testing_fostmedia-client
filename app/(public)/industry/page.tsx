import React from "react"
import type { Metadata } from "next"
import { dehydrate, HydrationBoundary } from "@tanstack/react-query"
import LatestArticles from "../../components/LatestArticlesX"
import createShareMetadata from "@/lib/metadata"
import getServerQueryClient from "@/lib/getQueryClient"
import { getIndustries } from "@/utils/getPosts"

// Re-render every 5 minutes so new articles reach the server HTML (and crawlers).
export const revalidate = 300

export const metadata: Metadata = createShareMetadata({
  title: "Industry",
  description:
    "Discover industry trends, reports, and analysis curated by FOST Media.",
  url: "/industry",
})

const LIMIT = 9

export default async function page() {
  const queryClient = getServerQueryClient()

  // Same key and fetcher as LatestArticlesX (section="industry", page="blog").
  await queryClient.prefetchInfiniteQuery({
    queryKey: ["industryPosts", "blog", LIMIT, []],
    queryFn: ({ pageParam }) => getIndustries(LIMIT, pageParam as number, []),
    initialPageParam: 1,
  })

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <h1 className="sr-only">FOST Media Industry Insights</h1>
      <LatestArticles section="industry" page="blog" limit={LIMIT} />
    </HydrationBoundary>
  )
}
