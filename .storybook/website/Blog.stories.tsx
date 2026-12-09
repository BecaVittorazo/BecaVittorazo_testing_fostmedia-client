import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { ArticleFeed } from "@/app/components/sections/ArticleFeed"
import { Site, pageParams } from "./site"

const meta = { title: "Website/Blog" } satisfies Meta
export default meta

/** /blog with category filter and "Load more". */
export const Page: StoryObj = {
  parameters: pageParams("/blog", "Blog listing: filter by category, load more articles."),
  render: () => (
    <Site>
      <h1 className="sr-only">FOSTBeat Blog</h1>
      <ArticleFeed section="blog" limit={9} />
    </Site>
  ),
}
