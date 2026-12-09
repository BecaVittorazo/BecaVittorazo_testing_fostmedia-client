import type { Metadata } from "next"
import { dehydrate, HydrationBoundary } from "@tanstack/react-query"
import createShareMetadata from "@/lib/metadata"
import getServerQueryClient from "@/lib/getQueryClient"
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE } from "@/lib/site"
import {
  eventsQuery,
  featuredQuery,
  homepageAdsQuery,
  latestHomeQuery,
  videosQuery,
} from "@/lib/queries"
import HomePage from "./components/pages/HomePage"

// Re-render every 5 minutes so new articles reach the server HTML (and crawlers).
export const revalidate = 300

export async function generateMetadata(): Promise<Metadata> {
  return createShareMetadata({
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    url: "/",
  })
}

export default async function Home() {
  const queryClient = getServerQueryClient()

  // Every section is in the server HTML: no pop-in after hydration.
  await Promise.allSettled([
    queryClient.prefetchQuery(featuredQuery),
    queryClient.prefetchQuery(latestHomeQuery(5)),
    queryClient.prefetchQuery(homepageAdsQuery),
    queryClient.prefetchQuery(videosQuery),
    queryClient.prefetchQuery(eventsQuery),
  ])

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <h1 className="sr-only">{DEFAULT_TITLE}</h1>
      <HomePage />
    </HydrationBoundary>
  )
}
