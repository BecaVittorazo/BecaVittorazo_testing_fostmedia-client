import Image from "next/image"
import MainPageFeaturedPost from "./components/MainPageFeaturedPost"
import Link from "next/link"
import LatestArticles from "./components/LatestArticles"
import IndustryTrends from "./components/IndustryTrends"
import createShareMetadata from "@/lib/metadata"
import LogoCarousel from "./components/LogoCarousel"
import TheBigStories from "./components/TheBigStories"
import Marquee from "./components/Marquee"

import { dehydrate, HydrationBoundary } from "@tanstack/react-query"
import FostLogoMarquee from "./components/FostLogoMarquee"
import NewsletterBanner from "./components/NewsletterBanner"
import getPosts, {
  getFeaturedPosts,
  getHomepageAds,
} from "@/utils/getPosts"
import getServerQueryClient from "@/lib/getQueryClient"
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE } from "@/lib/site"
//import MainPageFeaturedPost from "./components/MainPageFeaturedPost"
import Posts from "./components/Posts"
import { Metadata } from "next"
import EventCarousel from "./components/Blogcarousel"
import EventsCarousel from "./components/EventCarousel"
import NewsletterSection from "./components/NewsletterSection"
import VideoCarousel from "./components/VideoCarousel"
import Resources from "./components/Resources"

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

  // Keys and fetchers must match the client components below so the
  // prefetched articles are hydrated into the server HTML.
  await Promise.all([
    // TheBigStories section="blog" page="home" limit={3}
    queryClient.prefetchInfiniteQuery({
      queryKey: ["posts", "home", 3],
      queryFn: () => getFeaturedPosts(),
      initialPageParam: 1,
    }),
    // LatestArticles section="blog" page="home" limit={5}
    queryClient.prefetchInfiniteQuery({
      queryKey: ["posts", "home", 5],
      queryFn: ({ pageParam }) =>
        getPosts("home", 5, pageParam as number, [], true),
      initialPageParam: 1,
    }),
    queryClient.prefetchQuery({
      queryKey: ["homepageAds"],
      queryFn: getHomepageAds,
    }),
  ])

  return (
    <section className="bg-[#FEE0D0]">
      {" "}
      <HydrationBoundary state={dehydrate(queryClient)}>
        <h1 className="sr-only">{DEFAULT_TITLE}</h1>
        {/*  <MainPageFeaturedPost section="blog" page="home" /> */}
        <Marquee />
        <TheBigStories section="blog" page="home" limit={3} />
        <VideoCarousel />

        <LatestArticles section="blog" page="home" limit={5} />

        {/*    <div className="bg-[#40D2FF]">
          <IndustryTrends />
        </div> */}

        <FostLogoMarquee title="Our Partners" />
        <EventsCarousel />
        <Resources />
        <NewsletterBanner />
      </HydrationBoundary>
    </section>
  )
}
