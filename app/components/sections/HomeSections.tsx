"use client"
import { useQuery } from "@tanstack/react-query"
import type { Ad, ArticleSummary, EventItem, Video } from "@/lib/content"
import {
  eventsQuery,
  featuredQuery,
  homepageAdsQuery,
  latestHomeQuery,
  videosQuery,
} from "@/lib/queries"
import { ArticleCard, ArticleCardSkeleton } from "../content/ArticleCard"
import { Carousel } from "../content/Carousel"
import { AdSlot, EventCard, VideoCard } from "../content/MediaCards"
import { Section, SectionHeader } from "../layout/Section"
import { Skeleton } from "../ui"
import { QueryState } from "./QueryState"

/* ---------------- The Big Stories ---------------- */

export function BigStories({ articles }: { articles: ArticleSummary[] }) {
  return (
    <div className="grid gap-grid md:grid-cols-3">
      {articles.slice(0, 3).map((a) => (
        <ArticleCard key={a.id} article={a} />
      ))}
    </div>
  )
}

export function BigStoriesSection() {
  const q = useQuery(featuredQuery)
  return (
    <Section tone="canvas">
      <SectionHeader label="The Big Stories" icon="/big-stories-icon.svg" />
      <QueryState
        {...q}
        loading={
          <div className="grid gap-grid md:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <ArticleCardSkeleton key={i} />
            ))}
          </div>
        }
      >
        {(articles) => <BigStories articles={articles} />}
      </QueryState>
    </Section>
  )
}

/* ---------------- Latest articles + sponsored column ---------------- */

export function LatestArticles({
  articles,
  ads = [],
}: {
  articles: ArticleSummary[]
  ads?: Ad[]
}) {
  return (
    <div className="grid gap-grid lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
      <div className="flex flex-col gap-grid">
        {articles.map((a) => (
          <ArticleCard key={a.id} article={a} orientation="horizontal" showMeta={false} />
        ))}
      </div>
      {ads.length > 0 && (
        <aside aria-label="Sponsored" className="flex flex-col gap-grid">
          {ads.map((ad) => (
            <AdSlot key={ad.id} ad={ad} />
          ))}
        </aside>
      )}
    </div>
  )
}

export function LatestArticlesSection({ limit = 5 }: { limit?: number }) {
  const q = useQuery(latestHomeQuery(limit))
  const { data: ads } = useQuery(homepageAdsQuery)
  return (
    <Section tone="canvas">
      <SectionHeader
        label="Latest Articles"
        icon="/latest-articles-icon.svg"
        action={{ label: "See all articles", href: "/blog" }}
      />
      <QueryState
        {...q}
        loading={
          <div className="flex flex-col gap-grid lg:w-2/3">
            {[0, 1, 2].map((i) => (
              <ArticleCardSkeleton key={i} orientation="horizontal" />
            ))}
          </div>
        }
      >
        {(articles) => <LatestArticles articles={articles} ads={ads} />}
      </QueryState>
    </Section>
  )
}

/* ---------------- Videos & podcasts ---------------- */

export function Videos({ videos }: { videos: Video[] }) {
  return (
    <Carousel label="Videos and podcasts">
      {videos.map((v) => (
        <VideoCard key={v.id} video={v} />
      ))}
    </Carousel>
  )
}

const carouselSkeleton = (
  <div className="flex gap-grid overflow-hidden">
    {[0, 1, 2, 3].map((i) => (
      <Skeleton key={i} className="aspect-video w-[85%] shrink-0 sm:w-[calc((100%-var(--spacing-grid))/2)] lg:w-[calc((100%-3*var(--spacing-grid))/4)]" />
    ))}
  </div>
)

export function VideosSection() {
  const q = useQuery(videosQuery)
  return (
    <Section tone="muted">
      <SectionHeader
        label="Videos & Podcasts"
        icon="/podcasts-icon.svg"
        title="Expert insights and conversations on tech trends"
      />
      <QueryState {...q} loading={carouselSkeleton} emptyTitle="No videos yet">
        {(videos) => <Videos videos={videos} />}
      </QueryState>
    </Section>
  )
}

/* ---------------- Events ---------------- */

export function Events({ events }: { events: EventItem[] }) {
  return (
    <Carousel label="FOST events" tone="dark">
      {events.map((e) => (
        <EventCard key={e.id} event={e} />
      ))}
    </Carousel>
  )
}

export function EventsSection() {
  const q = useQuery(eventsQuery)
  return (
    <Section tone="ink">
      <SectionHeader
        label="In-person at FOST"
        icon="/community-icon.svg"
        title="Join us in-person at our global community events"
        onDark
      />
      <QueryState {...q} loading={carouselSkeleton} emptyTitle="No upcoming events">
        {(events) => <Events events={events} />}
      </QueryState>
    </Section>
  )
}
