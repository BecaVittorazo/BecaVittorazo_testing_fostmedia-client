import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { getIndustryBySlug } from "@/utils/getPosts"
import createShareMetadata from "@/lib/metadata"
import { addHeadingIds } from "@/lib/toc"
import { articleJsonLd, authorName } from "@/lib/structuredData"
import JsonLd from "@/app/components/JsonLd"
import IndustryPost from "./IndustryPosts"

interface PageProps {
  params: Promise<{
    slug: string
  }>
}

async function loadPost(slug: string) {
  const posts = await getIndustryBySlug(slug)
  return Array.isArray(posts) ? posts[0] : null
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params
  const post = await loadPost(slug)

  if (!post) notFound()

  const author = authorName(post.authors)

  return createShareMetadata({
    title: post.Title || post.title,
    description: post.Excerpt || "",
    url: `/industry/${slug}`,
    image: post.Featured_Image?.url,
    type: "article",
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt,
    authors: author ? [author] : undefined,
    tags: post.categories?.map((c: { Title: string }) => c.Title),
  })
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params
  const post = await loadPost(slug)

  if (!post) notFound()

  const { html, toc } = addHeadingIds(post.Content || "")

  return (
    <>
      <JsonLd
        data={articleJsonLd({
          title: post.Title || post.title,
          description: post.Excerpt,
          path: `/industry/${slug}`,
          image: post.Featured_Image?.url,
          datePublished: post.publishedAt,
          dateModified: post.updatedAt,
          author: post.authors,
          section: post.categories?.[0]?.Title,
          breadcrumb: { name: "Industry", path: "/industry" },
        })}
      />
      <IndustryPost post={post} html={html} toc={toc} />
    </>
  )
}
