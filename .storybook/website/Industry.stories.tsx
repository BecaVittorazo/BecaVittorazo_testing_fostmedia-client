import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { ArticleFeed } from "@/app/components/sections/ArticleFeed"
import { Site, pageParams } from "./site"

const meta = { title: "Website/Industry" } satisfies Meta
export default meta

export const Page: StoryObj = {
  parameters: pageParams("/industry", "Industry listing (one article in the CMS today)."),
  render: () => (
    <Site>
      <h1 className="sr-only">FOSTBeat Industry Insights</h1>
      <ArticleFeed section="industry" limit={9} />
    </Site>
  ),
}
