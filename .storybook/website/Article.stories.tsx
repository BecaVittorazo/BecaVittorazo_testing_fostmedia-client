import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { ArticleLayout } from "@/app/components/sections/ArticleLayout"
import { Site, articleFromFixtures, pageParams } from "./site"

const meta = { title: "Website/Article" } satisfies Meta
export default meta

/** The article you clicked on in another Website page (defaults to the lead story). */
export const Page: StoryObj = {
  name: "Article you clicked",
  parameters: pageParams("/blog/open-source-ai-reaches-a-new-urgency", "Article page: opens whichever article you clicked."),
  render: () => {
    const target = window.__fbArticle ?? { section: "blog" as const, slug: "open-source-ai-reaches-a-new-urgency" }
    const article = articleFromFixtures(target.section, target.slug)
    return (
      <Site>
        <ArticleLayout key={article.slug} article={article} />
      </Site>
    )
  },
}

export const OpenSourceAI: StoryObj = {
  name: "Open source AI (full article)",
  parameters: pageParams("/blog/open-source-ai-reaches-a-new-urgency", "Long article with table of contents, figures and an Into Action block."),
  render: () => (
    <Site>
      <ArticleLayout article={articleFromFixtures("blog", "open-source-ai-reaches-a-new-urgency")} />
    </Site>
  ),
}

export const DataContext: StoryObj = {
  name: "Data context (full article)",
  parameters: pageParams("/blog/data-context-agentic-ai", "Article with a pull quote and an Into Action block from the CMS block generator."),
  render: () => (
    <Site>
      <ArticleLayout article={articleFromFixtures("blog", "data-context-agentic-ai")} />
    </Site>
  ),
}
