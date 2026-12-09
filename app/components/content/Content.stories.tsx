import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { toAd, toArticleSummary, toEvent, toVideo, type Ad } from "@/lib/content"
import { fixtures } from "@/.storybook/mocks/cms"
import { ArticleCard, ArticleCardSkeleton } from "./ArticleCard"
import { Carousel } from "./Carousel"
import { AdSlot, EventCard, VideoCard } from "./MediaCards"
import { NewsletterForm } from "./NewsletterForm"
import { playCardKeyboard, playCardLink, playCarousel, playNewsletter } from "@/.storybook/plays"
import { withLinkLogger } from "@/.storybook/link-logger"

const meta = {
  title: "Library/Components",
  parameters: { layout: "padded" },
  // Clicking a card or link logs its address in the Actions tab instead of leaving Storybook.
  decorators: [withLinkLogger],
} satisfies Meta
export default meta
type Story = StoryObj

const articles = fixtures.posts.map((p) => toArticleSummary(p))
const longest = [...articles].sort((a, b) => b.title.length - a.title.length)[0]

/** One card for every article list. Vertical in grids, horizontal in lists. Titles clamp at 3 lines, images are always 16:9. Interactions tab: Tab focuses the first card; it looks like hover (deeper shadow, orange title), no outline. */
export const ArticleCards: Story = {
  render: () => (
    <div className="flex flex-col gap-10">
      <div className="grid gap-6 md:grid-cols-3">
        <ArticleCard article={articles[0]} />
        <ArticleCard article={longest} />
        <ArticleCard article={{ ...articles[2], imageUrl: undefined, title: "Missing image falls back to the FOSTBeat mark" }} />
      </div>
      <div className="flex max-w-4xl flex-col gap-5">
        <ArticleCard article={articles[3]} orientation="horizontal" showMeta={false} />
        <ArticleCard article={{ ...articles[4], excerpt: "" }} orientation="horizontal" />
      </div>
    </div>
  ),
  play: async ({ canvasElement, step }) => {
    await playCardKeyboard(canvasElement, step)
    await playCardLink(canvasElement, step, { kind: "Article card", expectHref: /\/blog\/|^https?:/, newTab: false })
  },
}

export const ArticleCardLoading: Story = {
  name: "Article card: loading",
  render: () => (
    <div className="grid gap-6 md:grid-cols-3">
      <ArticleCardSkeleton />
      <ArticleCardSkeleton />
      <div className="md:col-span-3">
        <ArticleCardSkeleton orientation="horizontal" />
      </div>
    </div>
  ),
}

/** Video and podcast cards open the video on YouTube in a new tab. Interactions: hover, Tab, click (the YouTube address appears in Actions). */
export const Videos: Story = {
  play: ({ canvasElement, step }) => playCardLink(canvasElement, step, { kind: "Video card", expectHref: /youtube\.com|youtu\.be/, newTab: true }),
  render: () => (
    <div className="grid gap-4 md:grid-cols-4">
      {fixtures.videos.slice(0, 4).map((v) => (
        <VideoCard key={v.id} video={toVideo(v)} />
      ))}
    </div>
  ),
}

/** Upcoming events lead; past events are dimmed and labelled (the CMS still lists them). Each card opens its own event page, e.g. joinfost.io/events/singapore. */
export const Events: Story = {
  /** Each event card opens its own event page on joinfost.io (e.g. /events/singapore) in a new tab. */
  play: ({ canvasElement, step }) => playCardLink(canvasElement, step, { kind: "Event card", expectHref: /joinfost\.io\/events\/[a-z-]+|apidays\.global\/events\//, newTab: true }),
  render: () => {
    const today = "2026-12-04"
    return (
      <div className="grid gap-4 rounded-card bg-ink-deep p-6 md:grid-cols-4">
        {fixtures.events.slice(0, 4).map((e) => (
          <EventCard key={e.id} event={toEvent(e, today)} />
        ))}
      </div>
    )
  },
}

export const Ads: Story = {
  render: () => (
    <div className="grid max-w-3xl gap-6 md:grid-cols-3">
      {fixtures.postAds.map(toAd).filter((a): a is Ad => !!a).map((ad) => (
        <AdSlot key={ad.id} ad={ad} />
      ))}
    </div>
  ),
}

/** Always-visible controls, swipe, and left/right arrow keys when focused. */
export const CarouselLight: Story = {
  name: "Carousel",
  render: () => (
    <Carousel label="Videos and podcasts">
      {fixtures.videos.map((v) => (
        <VideoCard key={v.id} video={toVideo(v)} />
      ))}
    </Carousel>
  ),
  play: ({ canvasElement, step }) => playCarousel(canvasElement, step),
}

/** Try any email for success, or text without "@" for the error message. Interactions tab: both cases on the first form. */
export const Newsletter: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      <div className="rounded-panel bg-brand p-8">
        <NewsletterForm tone="onBrand" className="max-w-xl" />
      </div>
      <div className="rounded-card bg-ink p-8">
        <NewsletterForm tone="onInk" className="max-w-md" />
      </div>
    </div>
  ),
  play: ({ canvasElement, step }) => playNewsletter(canvasElement.querySelector("form")!.parentElement!, step),
}
