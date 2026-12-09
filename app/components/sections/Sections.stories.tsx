import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { useState } from "react"
import categories from "@/utils/categories"
import { toArticleSummary, toAuthor } from "@/lib/content"
import { fixtures, mockState } from "@/.storybook/mocks/cms"
import Navbar from "../Navbar"
import Footer from "../Footer"
import ShareBar from "../Share"
import TableOfContents from "../TableOfContents"
import WelcomeBar from "../Marquee"
import NewsletterBanner from "../NewsletterBanner"
import FostLogoMarquee from "../FostLogoMarquee"
import { Section, SectionHeader } from "../layout/Section"
import { BigStoriesSection, LatestArticles } from "./HomeSections"
import { ArticleGrid, CategoryFilter, CategoryIntro } from "./ArticleFeed"
import { AuthorByline } from "./ArticleLayout"
import {
  playCategoryFilter,
  playCopyLink,
  playMobileMenu,
  playNewsletter,
  playTableOfContents,
  playThemeToggle,
} from "@/.storybook/plays"

const meta = { title: "Library/Sections", parameters: { layout: "fullscreen" } } satisfies Meta
export default meta
type Story = StoryObj

const articles = fixtures.posts.map((p) => toArticleSummary(p))

/** Sticky. The current section is orange. Interactions tab: the theme toggle switches dark mode and back. */
export const NavigationBar: Story = {
  name: "Navbar",
  parameters: { nextjs: { appDirectory: true, navigation: { pathname: "/blog" } } },
  render: () => <Navbar />,
  play: ({ canvasElement, step }) => playThemeToggle(canvasElement, step),
}

/** Phones and tablets (below 1024 px). Interactions tab: open the menu, close it with Escape. It also closes on navigation. */
export const NavigationBarMobile: Story = {
  name: "Navbar: mobile menu",
  globals: { viewport: { value: "mobile1", isRotated: false } },
  parameters: { nextjs: { appDirectory: true, navigation: { pathname: "/blog" } } },
  render: () => <Navbar />,
  play: ({ canvasElement, step }) => playMobileMenu(canvasElement, step),
}

/** Two columns of links on phones (it was four 60px columns). */
export const SiteFooter: Story = { name: "Footer", render: () => <Footer /> }

export const Welcome: Story = { name: "Welcome bar", render: () => <WelcomeBar /> }

export const Headers: Story = {
  name: "Section header",
  render: () => (
    <>
      <Section>
        <SectionHeader label="Latest Articles" icon="/latest-articles-icon.svg" action={{ label: "See all articles", href: "/blog" }} />
      </Section>
      <Section tone="muted">
        <SectionHeader label="Videos & Podcasts" icon="/podcasts-icon.svg" title="Expert insights and conversations on tech trends" />
      </Section>
      <Section tone="ink">
        <SectionHeader label="In-person at FOST" icon="/community-icon.svg" title="Join us in person at our global community events" onDark />
      </Section>
    </>
  ),
}

export const BigStories: Story = { name: "Big stories (live data)", render: () => <BigStoriesSection /> }

/** Shows what readers see when the CMS is down. */
export const BigStoriesError: Story = {
  name: "Big stories: CMS error",
  loaders: [async () => ((mockState.fail = true), {})],
  render: () => <BigStoriesSection />,
  beforeEach: () => () => {
    mockState.fail = false
  },
}

export const Latest: Story = {
  name: "Latest articles + sponsored",
  render: () => (
    <Section>
      <LatestArticles
        articles={articles.slice(3, 8)}
        ads={[{ id: "a", title: "Design & Build API Systems", href: "https://digitalswag.joinfost.io", imageUrl: "cms/ad-kkdmvp0whglh79851bknbksj.jpg" }]}
      />
    </Section>
  ),
}

export const Filter: Story = {
  name: "Category filter",
  render: function Render() {
    const [value, setValue] = useState<string | null>("MCP & Context")
    return (
      <Section tone="surface" spacing="sm">
        <CategoryFilter options={categories} value={value} onChange={setValue} />
      </Section>
    )
  },
  play: ({ canvasElement, step }) =>
    playCategoryFilter(canvasElement, step, "Generative AI & LLM", "API Strategy & Practice"),
}

export const Grid: Story = {
  name: "Article grid",
  render: () => (
    <Section>
      <ArticleGrid articles={articles.slice(0, 6)} />
    </Section>
  ),
}

export const ArticleHeaderParts: Story = {
  name: "Article: byline, share, contents",
  render: () => {
    const full = fixtures.articles[0]
    return (
      <div className="container-page grid gap-10 py-10 lg:grid-cols-[2fr_1fr]">
        <div>
          <AuthorByline author={toAuthor(full.authors)} readTime="10 min read" />
          <AuthorByline author={undefined} readTime="3 min read" />
          <ShareBar url="https://beat.joinfost.io/blog/open-source-ai-reaches-a-new-urgency" title={full.Title} />
        </div>
        <div className="rounded-card bg-ink p-6">
          <TableOfContents items={full.toc} title={full.Title} />
        </div>
      </div>
    )
  },
  play: async ({ canvasElement, step }) => {
    await playCopyLink(canvasElement, step)
    await playTableOfContents(canvasElement, step)
  },
}

/** Interactions tab: a wrong email is blocked, a real one shows the thank-you message. */
export const Newsletter: Story = {
  name: "Newsletter banner",
  render: () => <NewsletterBanner />,
  play: ({ canvasElement, step }) => playNewsletter(canvasElement, step),
}

export const Sponsors: Story = { name: "Sponsor logos", render: () => <FostLogoMarquee /> }

/** Category intro with event partner and section sponsor (real CMS content). Only 3 of 11 categories have one today. */
export const CategoryIntros: Story = {
  name: "Category intro",
  render: () => (
    <>
      {fixtures.categories.map((c) => (
        <Section key={c.Title} tone="muted" spacing="sm">
          <CategoryIntro category={c} />
        </Section>
      ))}
    </>
  ),
}
