/**
 * Builds .storybook/fixtures/cms.json from the CMS snapshot (lists.json +
 * articles/*.html) in the same response shape as the Strapi API, so the
 * preview runs through the app's real mapping code.
 *
 * Run: node .storybook/fixtures/build-fixtures.ts   (Node 22.18+)
 */
import { readFileSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"
import { addHeadingIds } from "../../lib/toc.ts"

const here = dirname(fileURLToPath(import.meta.url))
const lists = JSON.parse(readFileSync(join(here, "lists.json"), "utf8"))
const img = (id: string) => `cms/${id}.jpg`

type ListPost = {
  id: number
  documentId: string
  Title?: string
  title?: string
  Slug: string
  Excerpt: string
  publishedAt: string
  categories: string[]
  author: [string, string]
  readTime: string
}

const toPost = (p: ListPost) => ({
  id: p.id,
  documentId: p.documentId,
  ...(p.Title ? { Title: p.Title } : { title: p.title }),
  Slug: p.Slug,
  Excerpt: p.Excerpt,
  publishedAt: p.publishedAt,
  Is_Featured: lists.featured.includes(p.Slug),
  Featured_Image: { url: img(`card-${p.Slug}`) },
  categories: p.categories.map((Title) => ({ Title })),
  authors: { Name: p.author[0], Lastname: p.author[1] },
  readTime: p.readTime,
})

const authorsFull: Record<string, object> = {
  "open-source-ai-reaches-a-new-urgency": {
    Name: "Mark",
    Lastname: "Boyd",
    Role: "Managing Editor",
    Company: "FOSTBeat",
    Avatar: { url: img("avatar-mark") },
  },
  "data-context-agentic-ai": {
    Name: "Kseniia",
    Lastname: "Ilchenko",
    Role: "Lead Product Manager AI",
    Company: "DataGalaxy",
    Avatar: { url: img("avatar-kseniia") },
  },
}
const heroAlt: Record<string, string> = {
  "open-source-ai-reaches-a-new-urgency":
    "Photo of Sasha Costanza-Chock at Open Technology Research Symposium Barcelona 2026",
  "data-context-agentic-ai": "Kseniia Ilchenko describing the semantic layer at FOST Munich 2026",
}

const posts = lists.posts.map(toPost)
const articles = Object.keys(authorsFull).map((slug) => {
  const base = posts.find((p: { Slug: string }) => p.Slug === slug)
  const content = readFileSync(join(here, "articles", `${slug}.html`), "utf8")
  const { html, toc } = addHeadingIds(content)
  return {
    ...base,
    Featured_Image: { url: img(`hero-${slug}`), alternativeText: heroAlt[slug] },
    authors: authorsFull[slug],
    Content: content,
    html,
    toc,
  }
})

const out = {
  _note: lists._note,
  posts,
  articles,
  industries: lists.industries.map(toPost),
  videos: lists.videos.map(([id, Title, yt]: [number, string, string]) => ({
    id,
    Title,
    Video_url: `https://youtu.be/${yt}`,
    thumbnailUrl: img(`video-${id}`),
  })),
  events: lists.events.map(([id, Title, Date, Event_url]: string[]) => ({
    id,
    Title,
    Date,
    Event_url,
    Background_image: { url: img(`event-${id}`) },
  })),
  categories: lists.categories.map(
    (c: { Title: string; Heading: string; Description: string; Ads: string[][] }) => ({
      Title: c.Title,
      Heading: c.Heading,
      Description: c.Description,
      Ads: c.Ads.map(([Title, LinkURL, logo]) => ({ Title, LinkURL, Image: { url: `cms/${logo}.png` } })),
    }),
  ),
  homeAds: lists.homeAds.map(([documentId, Title, Ad_url]: string[]) => ({
    documentId,
    Title,
    Ad_url,
    Priority: 1,
    Image: { url: img(`ad-${documentId}`) },
  })),
  postAds: lists.postAds.map(([documentId, Title, Ad_url]: string[]) => ({
    documentId,
    Title,
    Ad_url,
    Priority: 1,
    Image: { url: img(`ad-${documentId}`) },
  })),
}

writeFileSync(join(here, "cms.json"), JSON.stringify(out, null, 1))
console.warn(
  `cms.json: ${posts.length} posts, ${articles.length} full articles (toc: ${articles
    .map((a: { toc: unknown[] }) => a.toc.length)
    .join(", ")}), ${out.videos.length} videos, ${out.events.length} events`,
)
